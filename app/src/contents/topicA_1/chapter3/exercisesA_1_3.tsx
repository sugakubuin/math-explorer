import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>有向グラフの強連結性の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>任意の2頂点 <InlineMath math="u, v" /> について、<InlineMath math="u" /> から <InlineMath math="v" /> への有向道と <InlineMath math="v" /> から <InlineMath math="u" /> への有向道がともにあることである（Definition 3.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={2}>
                    <p>位相ソートの定義と、位相ソートが存在するための条件を述べよ。</p>
                    <ExerciseSolution>
                        <p>すべての弧 <InlineMath math="(v_i, v_j)" /> で <InlineMath math="i \lt j" /> となる頂点の並べ方である（Definition 3.3-2）。存在するのは、有向閉路がないとき、すなわち DAG のときに限る（Theorem 3.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={3}>
                    <p>根付き木の葉と高さの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>子のない頂点を葉という。根からの道の長さを深さといい、深さの最大値を高さという（Definition 3.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>頂点 <InlineMath math="1, \dots, 6" />、弧 <InlineMath math="(1,2), (2,3), (3,1), (3,4), (4,5), (5,4), (5,6)" /> の有向グラフの強連結成分を求め、凝縮グラフを述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="1, 2, 3" /> は循環し、<InlineMath math="4, 5" /> は互いに到達できる。<InlineMath math="6" /> から出る弧はない。よって成分は <InlineMath math="\{1,2,3\}" />、<InlineMath math="\{4,5\}" />、<InlineMath math="\{6\}" /> である。凝縮グラフは3頂点の一直線 <InlineMath math="\{1,2,3\} \to \{4,5\} \to \{6\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={5}>
                    <p>弧 <InlineMath math="(a,b), (a,c), (b,d), (c,d)" /> の有向グラフの位相ソートをすべて求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="a" /> は入次数 <InlineMath math="0" /> なので最初で、<InlineMath math="d" /> は <InlineMath math="b, c" /> より後なので最後である。<InlineMath math="b" /> と <InlineMath math="c" /> の間に弧はないので、<InlineMath math="a\,b\,c\,d" /> と <InlineMath math="a\,c\,b\,d" /> の2つである。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={6}>
                    <p>内部頂点がすべてちょうど2個の子を持つ根付き木で、内部頂点が <InlineMath math="i" /> 個のとき、葉の枚数を求めよ。</p>
                    <ExerciseSolution>
                        <p>根以外の頂点はどれかの内部頂点の子なので、頂点の総数は <InlineMath math="2i + 1" /> である。葉の枚数は総数から内部頂点を引いて <InlineMath math="i + 1" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={7}>
                    <p>無向の閉路 <InlineMath math="C_4" /> の辺に向きを付けて、強連結になる向き付けと DAG になる向き付けを1つずつ挙げよ。</p>
                    <ExerciseSolution>
                        <p>頂点を <InlineMath math="1, 2, 3, 4" /> とする。<InlineMath math="(1,2), (2,3), (3,4), (4,1)" /> は一周できるので強連結である。<InlineMath math="(1,2), (2,3), (3,4), (1,4)" /> は番号の小さい方から大きい方へ向くので有向閉路がなく、DAG である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p>どの2頂点の間にもちょうど1本の弧がある有向グラフ（トーナメント）には、すべての頂点を通る有向道があることを示せ。</p>
                    <ExerciseSolution>
                        <p>頂点数の帰納法で示す。1頂点なら明らかである。<InlineMath math="n-1" /> 頂点の部分には有向道 <InlineMath math="v_1 \cdots v_{n-1}" /> がある。残りの頂点を <InlineMath math="w" /> とする。<InlineMath math="(w, v_1)" /> が弧なら先頭に <InlineMath math="w" /> を置く。そうでなければ <InlineMath math="(v_1, w)" /> が弧である。<InlineMath math="(w, v_i)" /> が弧となる最小の <InlineMath math="i" /> があれば、<InlineMath math="(v_{i-1}, w)" /> も弧なので、<InlineMath math="v_{i-1}" /> と <InlineMath math="v_i" /> の間に <InlineMath math="w" /> を入れる。そのような <InlineMath math="i" /> がなければ <InlineMath math="(v_{n-1}, w)" /> が弧なので、末尾に置く。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={9}>
                    <p>有向グラフが強連結であることは、頂点を空でない2組 <InlineMath math="S, T" /> にどのように分けても、<InlineMath math="S" /> から <InlineMath math="T" /> への弧があることと同値であることを示せ。</p>
                    <ExerciseSolution>
                        <p>強連結とする。<InlineMath math="u \in S" />、<InlineMath math="v \in T" /> をとると <InlineMath math="u" /> から <InlineMath math="v" /> への有向道があり、その道で初めて <InlineMath math="T" /> に入る弧は <InlineMath math="S" /> から <InlineMath math="T" /> への弧である。</p>
                        <p className="mt-2">逆に条件が成り立つとする。任意の <InlineMath math="u" /> について、<InlineMath math="u" /> から到達できる頂点の全体を <InlineMath math="S" /> とする。<InlineMath math="T = V - S" /> が空でなければ、<InlineMath math="S" /> から <InlineMath math="T" /> への弧があり、その終点も到達できるので矛盾する。よって <InlineMath math="S = V" /> である。<InlineMath math="u" /> は任意なので強連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="3" number={10}>
                    <p>DAG の最長の有向道の頂点が <InlineMath math="k" /> 個ならば、頂点を <InlineMath math="k" /> 組に分けて、同じ組の頂点の間には弧がないようにできることを示せ。</p>
                    <ExerciseSolution>
                        <p>頂点 <InlineMath math="v" /> に対し、<InlineMath math="v" /> で終わる有向道の頂点数の最大値を <InlineMath math="h(v)" /> とする。DAG なので有向道は有限で、<InlineMath math="1 \leq h(v) \leq k" /> である。弧 <InlineMath math="(u, v)" /> があれば、<InlineMath math="u" /> で終わる最長の道は <InlineMath math="v" /> を含まない（含めば有向閉路ができる）ので、<InlineMath math="v" /> を付け足せて <InlineMath math="h(v) \geq h(u) + 1" /> である。よって同じ値の頂点の間には弧がなく、値ごとに分ければ <InlineMath math="k" /> 組になる。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
