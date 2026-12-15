import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter4() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="4" number={1}>
                    <p>木の定義を述べ、<InlineMath math="n" /> 頂点の木の辺の本数を答えよ。</p>
                    <ExerciseSolution>
                        <p>閉路を含まない連結グラフである（Definition 4.1-1）。辺は <InlineMath math="n - 1" /> 本である（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={2}>
                    <p><InlineMath math="n" /> 頂点のラベル付き木の個数を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \geq 2" /> のとき <InlineMath math="n^{n-2}" /> 個である（Theorem 4.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={3}>
                    <p>クラスカル法の手順を述べよ。</p>
                    <ExerciseSolution>
                        <p>辺を重みの小さい順に調べ、すでに選んだ辺と合わせて閉路ができないものを選んでいく（Theorem 4.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="4" number={4}>
                    <p>プリューファー符号が <InlineMath math="(4, 4, 4)" /> である5頂点の木を求めよ。</p>
                    <ExerciseSolution>
                        <p>符号に現れない番号 <InlineMath math="1, 2, 3, 5" /> が葉である。頂点 <InlineMath math="4" /> は3回現れるので次数は <InlineMath math="4" /> である（Lemma 4.3-1）。よって <InlineMath math="4" /> を中心とし、辺が <InlineMath math="14, 24, 34, 54" /> の星である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={5}>
                    <p>辺の重みが <InlineMath math="ab = 2" />、<InlineMath math="ac = 3" />、<InlineMath math="bc = 1" />、<InlineMath math="bd = 4" />、<InlineMath math="cd = 5" /> のグラフの最小全域木とその重みを求めよ。</p>
                    <ExerciseSolution>
                        <p>軽い順に <InlineMath math="bc = 1" />、<InlineMath math="ab = 2" /> を選ぶ。<InlineMath math="ac = 3" /> は閉路 <InlineMath math="abc" /> を作るので棄て、<InlineMath math="bd = 4" /> を選ぶと3本になる。最小全域木は <InlineMath math="\{bc, ab, bd\}" /> で、重みは <InlineMath math="7" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={6}>
                    <p>10頂点の森で、連結成分が3個のものの辺の本数を求めよ。</p>
                    <ExerciseSolution>
                        <p>各成分は木なので、成分の頂点数を <InlineMath math="n_i" /> とすると辺は <InlineMath math="n_i - 1" /> 本である。合計は <InlineMath math="10 - 3 = 7" /> 本である（Theorem 4.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={7}>
                    <p><InlineMath math="K_4" /> の頂点 <InlineMath math="1" /> から幅優先探索をして得られる全域木の、各頂点の深さを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1" /> は深さ <InlineMath math="0" /> で、<InlineMath math="2, 3, 4" /> はすべて <InlineMath math="1" /> に隣接するので深さ <InlineMath math="1" /> である（Definition 4.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="4" number={8}>
                    <p>木の最大次数が <InlineMath math="d" /> ならば、葉が <InlineMath math="d" /> 枚以上あることを示せ。</p>
                    <ExerciseSolution>
                        <p>頂点を <InlineMath math="n \geq 2" /> 個とし、次数 <InlineMath math="d" /> の頂点を <InlineMath math="v" />、葉の枚数を <InlineMath math="l" /> とする。辺は <InlineMath math="n-1" /> 本なので、握手補題より次の式が成り立つ。</p>
                        <BlockMath math="\sum_{u} (\deg(u) - 2) = 2(n-1) - 2n = -2" />
                        <p className="mt-2">左辺で、葉は <InlineMath math="-1" /> を、次数 <InlineMath math="2" /> 以上の頂点は <InlineMath math="0" /> 以上を寄与し、<InlineMath math="v" /> は <InlineMath math="d - 2" /> を寄与する。<InlineMath math="d \geq 2" /> なら <InlineMath math="-2 \geq -l + (d - 2)" /> なので <InlineMath math="l \geq d" /> である。<InlineMath math="d = 1" /> なら明らかである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={9}>
                    <p>辺の重みがすべて異なる連結グラフの最小全域木は、ただ1つであることを示せ。</p>
                    <ExerciseSolution>
                        <p>異なる最小全域木 <InlineMath math="T_1, T_2" /> があるとする。一方だけに含まれる辺の中で最も軽いものを <InlineMath math="e" /> とし、<InlineMath math="e \in T_1" /> としてよい。<InlineMath math="T_2 " /> に <InlineMath math="e" /> を加えると閉路ができる。閉路の辺がすべて <InlineMath math="T_1" /> にあることはないので、<InlineMath math="T_1" /> にない辺 <InlineMath math="f" /> がある。<InlineMath math="f" /> は一方だけに含まれるので <InlineMath math="w(f) \gt w(e)" /> である。<InlineMath math="T_2" /> から <InlineMath math="f" /> を除き <InlineMath math="e" /> を加えると全域木で、重みは <InlineMath math="w(T_2) - w(f) + w(e) \lt w(T_2)" /> となり、最小性に反する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="4" number={10}>
                    <p><InlineMath math="K_n" />（<InlineMath math="n \geq 2" />）の全域木のうち、指定した辺 <InlineMath math="e" /> を含むものの個数は <InlineMath math="2 n^{n-3}" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K_n" /> では、どの辺も頂点の並べ替えで他の辺に移るので、各辺を含む全域木の個数 <InlineMath math="N" /> は辺によらない。全域木と、その辺の組の個数を2通りに数える。全域木は <InlineMath math="n^{n-2}" /> 個で各々 <InlineMath math="n - 1" /> 本の辺を持つ（Theorem 4.3-1）から、次が成り立つ。</p>
                        <BlockMath math="\frac{n(n-1)}{2} N = (n - 1) n^{n-2}" />
                        <p className="mt-2">これより <InlineMath math="N = 2 n^{n-3}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
