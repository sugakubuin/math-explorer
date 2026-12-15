import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>連結グラフがオイラー閉路を持つための必要十分条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての頂点の次数が偶数であることである（Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={2}>
                    <p>ハミルトン閉路の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての頂点をちょうど1回ずつ通る閉路である（Definition 5.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={3}>
                    <p>ディラックの定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 3" /> 頂点の単純グラフで最小次数が <InlineMath math="n/2" /> 以上ならば、ハミルトン閉路がある（Corollary 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="K_6" /> がオイラー路を持つかどうか判定せよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K_6" /> の各頂点の次数は <InlineMath math="5" /> で、奇数次の頂点が <InlineMath math="6" /> 個ある。<InlineMath math="0" /> 個でも <InlineMath math="2" /> 個でもないので、オイラー路を持たない（Theorem 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={5}>
                    <p>弧 <InlineMath math="(1,2), (2,3), (3,1), (1,3), (3,4)" /> の有向グラフが有向オイラー路を持つことを確かめ、1つ示せ。</p>
                    <ExerciseSolution>
                        <p>出次数と入次数の差は、<InlineMath math="1" /> で <InlineMath math="2 - 1 = 1" />、<InlineMath math="4" /> で <InlineMath math="0 - 1 = -1" />、他は <InlineMath math="0" /> である。よって <InlineMath math="1" /> を始点、<InlineMath math="4" /> を終点とするオイラー路がある（Corollary 5.3-1）。たとえば <InlineMath math="1\,2\,3\,1\,3\,4" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={6}>
                    <p><InlineMath math="K_4" /> のハミルトン閉路の個数を求め、すべて挙げよ。</p>
                    <ExerciseSolution>
                        <p>個数は <InlineMath math="(4-1)!/2 = 3" /> である。<InlineMath math="1\,2\,3\,4\,1" />、<InlineMath math="1\,2\,4\,3\,1" />、<InlineMath math="1\,3\,2\,4\,1" /> の3つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={7}>
                    <p><InlineMath math="\{0, 1\}" /> の長さ <InlineMath math="2" /> の列をすべて含む、長さ <InlineMath math="4" /> の環状の列を1つ作れ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="0\,0\,1\,1" /> を環状に読むと、<InlineMath math="00, 01, 11, 10" /> がちょうど1回ずつ現れる。これは頂点 <InlineMath math="0, 1" /> の有向グラフの有向オイラー閉路に対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={8}>
                    <p>連結グラフの次数が奇数の頂点が <InlineMath math="2k" /> 個（<InlineMath math="k \geq 1" />）ならば、辺の集合を <InlineMath math="k" /> 本の小道に分けられることを示せ。</p>
                    <ExerciseSolution>
                        <p>奇数次の頂点を <InlineMath math="k" /> 組に分け、各組を新しい辺で結ぶ（多重辺を許す）。すべての次数が偶数になるので、オイラー閉路 <InlineMath math="W" /> がある（Theorem 5.1-1）。<InlineMath math="W" /> から新しい <InlineMath math="k" /> 本の辺を除くと、<InlineMath math="W" /> は <InlineMath math="k" /> 個の区間に分かれ、各区間はもとのグラフの小道である。新しい辺は端点を共有しないので、区間は空にならず、もとの辺をちょうど1回ずつ含む。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={9}>
                    <p>完全二部グラフ <InlineMath math="K_{m,n}" /> がハミルトン閉路を持つことは、<InlineMath math="m = n \geq 2" /> と同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>閉路は2つの部の頂点を交互に通るので、ハミルトン閉路があれば2つの部の大きさは等しい。また閉路の長さは <InlineMath math="3" /> 以上なので <InlineMath math="m = n \geq 2" /> である。</p>
                        <p className="mt-2">逆に <InlineMath math="m = n \geq 2" /> とし、部を <InlineMath math="\{x_1, \dots, x_n\}" />、<InlineMath math="\{y_1, \dots, y_n\}" /> とする。<InlineMath math="x_1 y_1 x_2 y_2 \cdots x_n y_n x_1" /> はすべての頂点を通る閉路である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="5" number={10}>
                    <p><InlineMath math="d \geq 2" /> のとき、超立方体グラフ <InlineMath math="Q_d" />（長さ <InlineMath math="d" /> の <InlineMath math="0,1" /> 列を頂点とし、1か所だけ異なる列を結ぶ）はハミルトン閉路を持つことを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="d" /> の帰納法で示す。<InlineMath math="Q_2" /> は <InlineMath math="00, 01, 11, 10" /> の閉路である。<InlineMath math="Q_d" /> にハミルトン閉路 <InlineMath math="v_1, v_2, \dots, v_N" />（<InlineMath math="N = 2^d" />）があるとする。<InlineMath math="Q_{d+1}" /> で次の順にたどる。先頭に <InlineMath math="0" /> を付けた <InlineMath math="0v_1, \dots, 0v_N" /> の後、<InlineMath math="1v_N, 1v_{N-1}, \dots, 1v_1" /> と逆順に進み、<InlineMath math="0v_1" /> に戻る。隣り合う列はどれも1か所だけ違うので、<InlineMath math="Q_{d+1}" /> のハミルトン閉路である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
