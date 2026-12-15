import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter9() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="9" number={1}>
                    <p>フローがみたすべき2つの条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>各弧で <InlineMath math="0 \leq f(e) \leq c(e)" />（容量制約）、<InlineMath math="s, t" /> 以外の各頂点で入る流量の和と出る流量の和が等しい（流量保存）ことである（Definition 9.1-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={2}>
                    <p>最大流最小カット定理の主張を述べよ。</p>
                    <ExerciseSolution>
                        <p>最大フローの値は、<InlineMath math="s" />-<InlineMath math="t" /> カットの容量の最小値に等しい（Corollary 9.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={3}>
                    <p>残余グラフで、順向きと逆向きの弧の残余容量を述べよ。</p>
                    <ExerciseSolution>
                        <p>弧 <InlineMath math="e" /> に対し、順向きは <InlineMath math="c(e) - f(e)" />、逆向きは <InlineMath math="f(e)" /> である（Definition 9.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="9" number={4}>
                    <p>弧 <InlineMath math="s \to a" />（容量 <InlineMath math="4" />）、<InlineMath math="s \to b" />（<InlineMath math="2" />）、<InlineMath math="a \to b" />（<InlineMath math="3" />）、<InlineMath math="a \to t" />（<InlineMath math="1" />）、<InlineMath math="b \to t" />（<InlineMath math="5" />）のネットワークの最大フローの値を求め、最小カットを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="s a t" /> に <InlineMath math="1" />、<InlineMath math="s b t" /> に <InlineMath math="2" />、<InlineMath math="s a b t" /> に <InlineMath math="3" /> 流すと値は <InlineMath math="6" /> である。カット <InlineMath math="S = \{s\}" /> の容量は <InlineMath math="4 + 2 = 6" /> なので、値 <InlineMath math="6" /> は最大で、このカットは最小である（Proposition 9.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={5}>
                    <p>前問で、<InlineMath math="S = \{s, a\}" /> のカットの容量を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="S" /> から出る弧は <InlineMath math="s \to b" />、<InlineMath math="a \to b" />、<InlineMath math="a \to t" /> で、容量は <InlineMath math="2 + 3 + 1 = 6" /> である。これも最小カットである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={6}>
                    <p><InlineMath math="K_4" /> の2頂点 <InlineMath math="s, t" /> の間の内素な道の本数の最大値を求めよ。</p>
                    <ExerciseSolution>
                        <p>直接の辺 <InlineMath math="st" /> と、残りの2頂点をそれぞれ通る2本で、<InlineMath math="3" /> 本ある。<InlineMath math="s" /> の次数は <InlineMath math="3" /> なので、これが最大である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={7}>
                    <p><InlineMath math="X = \{a, b\}" />、<InlineMath math="Y = \{c, d\}" />、辺 <InlineMath math="ac, ad, bc" /> の二部グラフで、最大マッチングを求めるネットワークを述べ、その最大フローの値を求めよ。</p>
                    <ExerciseSolution>
                        <p>弧 <InlineMath math="s \to a, s \to b, a \to c, a \to d, b \to c, c \to t, d \to t" /> を作り、容量をすべて <InlineMath math="1" /> とする（Proposition 9.6-1）。<InlineMath math="s a d t" /> と <InlineMath math="s b c t" /> に流せるので、値は <InlineMath math="2" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="9" number={8}>
                    <p>2つの最小カット <InlineMath math="(S_1, T_1)" />、<InlineMath math="(S_2, T_2)" /> に対し、<InlineMath math="S_1 \cap S_2" /> と <InlineMath math="S_1 \cup S_2" /> もそれぞれ最小カットのソース側になることを示せ。</p>
                    <ExerciseSolution>
                        <p>最大フロー <InlineMath math="f" /> をとる。最小カット <InlineMath math="(S, T)" /> では <InlineMath math="|f| = c(S,T)" /> なので、<InlineMath math="S" /> から <InlineMath math="T" /> への弧はすべて流量が容量に等しく、<InlineMath math="T" /> から <InlineMath math="S" /> への弧の流量は <InlineMath math="0" /> である（Proposition 9.3-1 の証明の式）。<InlineMath math="S = S_1 \cap S_2" /> を出る弧 <InlineMath math="u \to v" /> では、<InlineMath math="v" /> は <InlineMath math="S_1" /> か <InlineMath math="S_2" /> の外なので、流量は容量に等しい。<InlineMath math="S" /> に入る弧 <InlineMath math="v \to u" /> でも、<InlineMath math="v" /> はどちらかの外にあるので流量は <InlineMath math="0" /> である。よって <InlineMath math="|f| = c(S, V - S)" /> である。<InlineMath math="S_1 \cup S_2" /> についても同様である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={9}>
                    <p>最大流最小カット定理を使って、<InlineMath math="k" /> 正則な二部グラフ（<InlineMath math="k \geq 1" />）が完全マッチングを持つことを示せ。</p>
                    <ExerciseSolution>
                        <p>二部マッチングのネットワークを作る（Proposition 9.6-1）。<InlineMath math="n = |X| = |Y|" /> である。<InlineMath math="X" /> から <InlineMath math="Y" /> への弧に流量 <InlineMath math="1/k" />、<InlineMath math="s" /> と <InlineMath math="t" /> に接続する弧に流量 <InlineMath math="1" /> を与えると、次数が <InlineMath math="k" /> なので流量保存が成り立ち、値 <InlineMath math="n" /> のフローになる。<InlineMath math="s" /> から出る容量の和は <InlineMath math="n" /> なので、最大値は <InlineMath math="n" /> である。容量は整数なので、値 <InlineMath math="n" /> の整数フローがあり（Corollary 9.3-1）、それは <InlineMath math="n" /> 本のマッチングに対応する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="9" number={10}>
                    <p><InlineMath math="k" /> 連結グラフの頂点 <InlineMath math="x" /> と、<InlineMath math="x" /> を含まない <InlineMath math="k" /> 個の頂点の集合 <InlineMath math="Y" /> に対し、<InlineMath math="x" /> から <InlineMath math="Y" /> の各頂点への道 <InlineMath math="k" /> 本で、<InlineMath math="x" /> 以外の頂点を共有しないものがあることを示せ。</p>
                    <ExerciseSolution>
                        <p>新しい頂点 <InlineMath math="z" /> を加え、<InlineMath math="Y" /> のすべての頂点と結んだグラフ <InlineMath math="G'" /> を考える。<InlineMath math="G'" /> は <InlineMath math="k" /> 連結である。実際、<InlineMath math="k - 1" /> 個の頂点を除いても <InlineMath math="G" /> の残りは連結で、<InlineMath math="z" /> が残れば <InlineMath math="Y" /> の頂点が少なくとも1つ残るので <InlineMath math="z" /> もつながる。<InlineMath math="x" /> と <InlineMath math="z" /> は隣接しないので、内素な道が <InlineMath math="k" /> 本ある（Corollary 9.5-1）。各道は <InlineMath math="z" /> の直前に <InlineMath math="Y" /> の異なる頂点を通る。各道を <InlineMath math="x" /> から最初の <InlineMath math="Y" /> の頂点で打ち切ると、<InlineMath math="k" /> 本の道は <InlineMath math="x" /> 以外を共有せず、終点は異なる <InlineMath math="k" /> 個の頂点なので <InlineMath math="Y" /> の全体である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
