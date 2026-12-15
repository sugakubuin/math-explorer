import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_1_Chapter1() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="1" number={1}>
                    <p>グラフ <InlineMath math="G_1" /> と <InlineMath math="G_2" /> が同型であることの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>全単射 <InlineMath math="f : V(G_1) \to V(G_2)" /> で、すべての頂点 <InlineMath math="u, v" /> について <InlineMath math="uv \in E(G_1) \iff f(u) f(v) \in E(G_2)" /> が成り立つものが存在することである（Definition 1.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={2}>
                    <p>グラフの次数の総和と辺の本数の関係を述べよ。</p>
                    <ExerciseSolution>
                        <p>次の握手補題が成り立つ（Theorem 1.4-1）。</p>
                        <BlockMath math="\sum_{v \in V} \deg(v) = 2 |E|" />
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={3}>
                    <p>グラフ <InlineMath math="G" /> の補グラフの定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>頂点集合が <InlineMath math="G" /> と同じで、異なる2頂点が <InlineMath math="G" /> で隣接しないときに限り隣接するグラフである（Definition 1.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="1" number={4}>
                    <p>7頂点のグラフで、次数が <InlineMath math="3, 3, 3, 3, 4, 4, 4" /> のものがあるとする。辺の本数を求めよ。また、次数が <InlineMath math="3, 3, 3, 4, 4, 4, 4" /> のグラフがないことを説明せよ。</p>
                    <ExerciseSolution>
                        <p>前者の次数の和は <InlineMath math="24" /> なので、握手補題より辺は <InlineMath math="12" /> 本である。後者は次数の和が <InlineMath math="25" /> で奇数になり、和は <InlineMath math="2|E|" /> でなければならないので、存在しない（Theorem 1.4-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={5}>
                    <p><InlineMath math="K_{3}" /> の隣接行列 <InlineMath math="A" /> について <InlineMath math="A^3" /> の対角成分を求め、その意味を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="K_3" /> では <InlineMath math="A^2 = A + 2I" /> なので、<InlineMath math="A^3 = A^2 + 2A = 3A + 2I" /> である。対角成分は <InlineMath math="2" /> である。これは、ある頂点から長さ <InlineMath math="3" /> で戻る歩き方が、三角形を2つの向きに回る <InlineMath math="2" /> 通りあることを表す（Theorem 1.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={6}>
                    <p><InlineMath math="C_6" /> と <InlineMath math="K_3 \cup K_3" /> は、次数列が同じでも同型でないことを示せ。</p>
                    <ExerciseSolution>
                        <p>どちらも6頂点で全次数が <InlineMath math="2" /> なので次数列は一致する。<InlineMath math="C_6" /> では任意の2頂点が道で結べる。<InlineMath math="K_3 \cup K_3" /> には結べない2頂点がある。同型写像は道を道に移すので、同型ではない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={7}>
                    <p><InlineMath math="d" /> 次元の超立方体グラフ <InlineMath math="Q_d" />（長さ <InlineMath math="d" /> の <InlineMath math="0, 1" /> 列を頂点とし、1か所だけ異なる列を結ぶ）の辺の本数を求めよ。</p>
                    <ExerciseSolution>
                        <p>各頂点の次数は、変える位置の選び方 <InlineMath math="d" /> 通りなので <InlineMath math="d" /> である。頂点は <InlineMath math="2^d" /> 個なので、握手補題より辺は次の本数である（Theorem 1.4-1）。</p>
                        <BlockMath math="|E| = \frac{d \cdot 2^d}{2} = d \cdot 2^{d-1}" />
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="1" number={8}>
                    <p>頂点が2個以上の単純グラフには、次数の等しい2頂点があることを示せ。</p>
                    <ExerciseSolution>
                        <p>頂点を <InlineMath math="n" /> 個とする。次数は <InlineMath math="0" /> 以上 <InlineMath math="n - 1" /> 以下である。すべての次数が異なると仮定すると、<InlineMath math="0, 1, \dots, n-1" /> がちょうど1回ずつ現れる。次数 <InlineMath math="n-1" /> の頂点は他のすべての頂点と隣接するので、次数 <InlineMath math="0" /> の頂点とも隣接することになり、矛盾する。よって次数の等しい2頂点がある。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={9}>
                    <p><InlineMath math="n" /> 頂点の自己補グラフ（補グラフと同型なグラフ）があるならば、<InlineMath math="n" /> を <InlineMath math="4" /> で割った余りは <InlineMath math="0" /> か <InlineMath math="1" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="G \cong \overline{G}" /> ならば辺の本数が等しい（Proposition 1.2-1）。<InlineMath math="G" /> と <InlineMath math="\overline{G}" /> の辺の本数の和は <InlineMath math="n(n-1)/2" /> なので、次が成り立つ。</p>
                        <BlockMath math="|E(G)| = \frac{n(n-1)}{4}" />
                        <p className="mt-2">これは整数なので <InlineMath math="n(n-1)" /> は <InlineMath math="4" /> の倍数である。<InlineMath math="n" /> と <InlineMath math="n-1" /> の一方だけが偶数なので、その偶数が <InlineMath math="4" /> の倍数である。よって <InlineMath math="n" /> か <InlineMath math="n - 1" /> が <InlineMath math="4" /> の倍数である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
                <ExerciseProblem chapterId="1" number={10}>
                    <p>単純グラフ <InlineMath math="G" /> が非連結ならば、補グラフ <InlineMath math="\overline{G}" /> は連結であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u, v" /> を任意の異なる2頂点とする。<InlineMath math="u" /> と <InlineMath math="v" /> が <InlineMath math="G" /> の異なる成分にあれば、<InlineMath math="G" /> で隣接しないので <InlineMath math="\overline{G}" /> で隣接する。同じ成分にあれば、<InlineMath math="G" /> は非連結なので別の成分の頂点 <InlineMath math="w" /> がある。<InlineMath math="w" /> は <InlineMath math="G" /> で <InlineMath math="u" /> とも <InlineMath math="v" /> とも隣接しないので、<InlineMath math="\overline{G}" /> では <InlineMath math="u w v" /> が道になる。よって <InlineMath math="\overline{G}" /> は連結である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
