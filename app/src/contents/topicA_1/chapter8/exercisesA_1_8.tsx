import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter8() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="8" number={1}>
                    <p>最大マッチングと極大マッチングの違いを述べよ。</p>
                    <ExerciseSolution>
                        <p>最大マッチングは辺の本数が最大のもの、極大マッチングはどの辺を加えてもマッチングでなくなるものである（Definition 8.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={2}>
                    <p>ホールの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>二部グラフ <InlineMath math="(X, Y, E)" /> に <InlineMath math="X" /> を覆うマッチングがあることは、すべての <InlineMath math="S \subset X" /> で <InlineMath math="|N(S)| \geq |S|" /> となることと同値である（Theorem 8.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={3}>
                    <p>増加路の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>マッチングの辺とそうでない辺を交互に通り、両端がマッチングに覆われていない道である（Definition 8.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="8" number={4}>
                    <p><InlineMath math="C_7" /> の最大マッチングの本数と最小頂点被覆の大きさを求めよ。</p>
                    <ExerciseSolution>
                        <p>マッチングは端点を共有しないので高々 <InlineMath math="3" /> 本で、<InlineMath math="3" /> 本は作れる。被覆は、各頂点が <InlineMath math="2" /> 本の辺を覆うので、<InlineMath math="7" /> 本には <InlineMath math="4" /> 頂点が必要で、<InlineMath math="4" /> 頂点で覆える。よって <InlineMath math="\nu = 3" />、<InlineMath math="\tau = 4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={5}>
                    <p><InlineMath math="X = \{a,b,c\}" />、<InlineMath math="Y = \{d,e,f\}" />、辺 <InlineMath math="ad, bd, cd, ce, cf" /> の二部グラフの最大マッチングの本数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S = \{a, b\}" /> の近傍は <InlineMath math="\{d\}" /> だけなので、<InlineMath math="X" /> を覆うマッチングはない（Theorem 8.2-1）。<InlineMath math="\{ad, ce\}" /> は2本のマッチングで、<InlineMath math="\{d, c\}" /> は大きさ <InlineMath math="2" /> の頂点被覆なので、最大の本数は <InlineMath math="2" /> である（Proposition 8.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={6}>
                    <p>道 <InlineMath math="1\,2\,3\,4" /> でマッチング <InlineMath math="\{23\}" /> に関する増加路を示し、より大きいマッチングを作れ。</p>
                    <ExerciseSolution>
                        <p>道 <InlineMath math="1\,2\,3\,4" /> 全体が増加路である。辺を入れ替えると <InlineMath math="\{12, 34\}" /> になり、本数は <InlineMath math="2" /> である（Theorem 8.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={7}>
                    <p>ペテルセングラフの最大マッチングの本数を求めよ。</p>
                    <ExerciseSolution>
                        <p>外側と内側を結ぶ <InlineMath math="5" /> 本の辺は端点を共有せず、<InlineMath math="10" /> 頂点すべてを覆う。よって完全マッチングがあり、本数は <InlineMath math="5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="8" number={8}>
                    <p>木は、完全マッチングを高々1つしか持たないことを示せ。</p>
                    <ExerciseSolution>
                        <p>異なる完全マッチング <InlineMath math="M_1, M_2" /> があるとする。対称差 <InlineMath math="M_1 \triangle M_2" /> は空でない。各頂点は <InlineMath math="M_1" /> と <InlineMath math="M_2" /> の辺をちょうど1本ずつ持つので、対称差の各頂点の次数は <InlineMath math="0" /> か <InlineMath math="2" /> である。次数が <InlineMath math="2" /> の頂点からなる部分には閉路があり、木に閉路がないことに反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={9}>
                    <p>橋を持たない <InlineMath math="3" /> 正則なグラフは、完全マッチングを持つことを示せ。（ピーターセンの定理）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S \subset V" /> をとり、<InlineMath math="G - S" /> の奇成分 <InlineMath math="C" /> を考える。<InlineMath math="C" /> の頂点の次数の和は <InlineMath math="3 |C|" /> で奇数である。これは <InlineMath math="C" /> の内部の辺の2倍と、<InlineMath math="C" /> と <InlineMath math="S" /> の間の辺の本数の和なので、後者は奇数である。橋がないので <InlineMath math="1" /> ではなく、<InlineMath math="3" /> 以上である。<InlineMath math="S" /> に接続する辺は <InlineMath math="3 |S|" /> 本以下なので <InlineMath math="3 \, o(G - S) \leq 3 |S|" /> となる。よってチュッテの条件が成り立ち、完全マッチングがある（Theorem 8.5-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="8" number={10}>
                    <p>二部グラフ <InlineMath math="(X, Y, E)" /> の最大マッチングの本数は、<InlineMath math="d = \displaystyle \max_{S \subset X} (|S| - |N(S)|)" /> とおくと <InlineMath math="|X| - d" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>任意のマッチングは、<InlineMath math="S" /> の頂点を高々 <InlineMath math="|N(S)|" /> 個しか覆えないので、本数は <InlineMath math="|X| - (|S| - |N(S)|)" /> 以下である。<InlineMath math="S = \emptyset" /> から <InlineMath math="d \geq 0" /> である。</p>
                        <p className="mt-2">逆向きを示す。<InlineMath math="Y" /> に <InlineMath math="d" /> 個の新しい頂点を加え、それぞれを <InlineMath math="X" /> のすべての頂点と結ぶ。新しいグラフでは <InlineMath math="|N'(S)| = |N(S)| + d \geq |S|" />（<InlineMath math="S \neq \emptyset" />）なのでホール条件が成り立ち、<InlineMath math="X" /> を覆うマッチングがある（Theorem 8.2-1）。新しい頂点を使う辺を除くと、<InlineMath math="|X| - d" /> 本以上が残る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
