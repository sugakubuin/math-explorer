import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter5() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="5" number={1}>
                    <p>ラムゼー数 <InlineMath math="R(s, t)" /> の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p>正の整数 <InlineMath math="s, t" /> に対して、完全グラフ <InlineMath math="K_N" /> の辺をどのように赤と青の2色で塗り分けても、赤い <InlineMath math="K_s" />（どの2頂点を結ぶ辺も赤である <InlineMath math="s" /> 頂点）か青い <InlineMath math="K_t" /> が存在するような、最小の正の整数 <InlineMath math="N" /> である（Definition 5.2-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={2}>
                    <p>鳩の巣原理を、<InlineMath math="n" /> 個のものを <InlineMath math="k" /> 個の箱に入れる場合について述べよ。</p>
                    <ExerciseSolution>
                        <p>整数 <InlineMath math="m \ge 0" /> について <InlineMath math="n > km" /> ならば、<InlineMath math="m + 1" /> 個以上のものが入った箱がある。特に <InlineMath math="n > k" /> ならば、2個以上のものが入った箱がある（Proposition 5.1-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={3}>
                    <p>ヴァン・デル・ワールデンの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p>正の整数 <InlineMath math="k, r" /> に対して、次の性質をもつ正の整数 <InlineMath math="N" /> が存在する：<InlineMath math="[N] = \{1, \ldots, N\}" /> をどのように <InlineMath math="r" /> 色で塗っても、長さ <InlineMath math="k" /> の単色の等差数列（すべての項が同じ色の <InlineMath math="a, a + d, \ldots, a + (k-1)d" />、<InlineMath math="d \ge 1" />）がある（Theorem 5.5-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="5" number={4}>
                    <p><InlineMath math="s, t \ge 2" /> で <InlineMath math="R(s, t) \le R(s-1, t) + R(s, t-1)" /> が成り立つこと、<InlineMath math="R(s, t) = R(t, s)" /> であること、<InlineMath math="R(2, t) = t" /> であること、<InlineMath math="R(3, 4) = 9" /> であることを用いて、<InlineMath math="R(3, 5)" /> と <InlineMath math="R(4, 4)" /> の上界を求めよ。（Theorem 5.2-1）</p>
                    <ExerciseSolution>
                        <p>漸化的上界（Theorem 5.2-1）と対称性（Proposition 5.2-1）より、次を得る。</p>
                        <BlockMath math="\begin{aligned} R(3, 5) &\le R(2, 5) + R(3, 4) \\ &= 5 + 9 = 14, \\ R(4, 4) &\le R(3, 4) + R(4, 3) \\ &= 9 + 9 = 18 \end{aligned}" />
                        <p>なお、実際には <InlineMath math="R(3, 5) = 14" />、<InlineMath math="R(4, 4) = 18" /> であることが知られており、どちらの上界も等号が成り立つ。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={5}>
                    <p><InlineMath math="[8]" /> の各整数を、<InlineMath math="1, 2, 5, 6" /> は赤、<InlineMath math="3, 4, 7, 8" /> は青で塗る。この塗り分けに単色の3項等差数列がないことを確かめ、長さ3、2色のヴァン・デル・ワールデン数について <InlineMath math="W(3; 2) \ge 9" /> であることを説明せよ。</p>
                    <ExerciseSolution>
                        <p>単色の3項等差数列 <InlineMath math="a < a + d < a + 2d" /> があれば、最初の2項 <InlineMath math="x = a" />、<InlineMath math="y = a + d" /> は同じ色で、3項目は <InlineMath math="2y - x" /> である。そこで、同じ色の2数 <InlineMath math="x < y" /> のすべての組について <InlineMath math="2y - x" /> を調べる。</p>
                        <p className="mt-4">赤の組 <InlineMath math="(1,2), (1,5), (1,6), (2,5), (2,6), (5,6)" /> では、<InlineMath math="2y - x" /> は順に <InlineMath math="3, 9, 11, 8, 10, 7" /> である。<InlineMath math="3, 8, 7" /> は青で、残りは <InlineMath math="[8]" /> の外にある。</p>
                        <p className="mt-4">青の組 <InlineMath math="(3,4), (3,7), (3,8), (4,7), (4,8), (7,8)" /> では、<InlineMath math="2y - x" /> は順に <InlineMath math="5, 11, 13, 10, 12, 9" /> である。<InlineMath math="5" /> は赤で、残りは <InlineMath math="[8]" /> の外にある。</p>
                        <p className="mt-4">よって単色の3項等差数列はない。<InlineMath math="W(3; 2)" /> は、<InlineMath math="[N]" /> のどの2色の塗り分けにも単色の3項等差数列があるような最小の <InlineMath math="N" /> である（Definition 5.5-2）。<InlineMath math="N = 8" /> ではこの性質が成り立たないので、<InlineMath math="W(3; 2) \ge 9" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={6}>
                    <p>列 <InlineMath math="6, 2, 8, 4, 1, 7, 3, 9, 5, 10" /> について、各項 <InlineMath math="x_i" /> で終わる最長の増加部分列の長さ <InlineMath math="u_i" /> と、最長の減少部分列の長さ <InlineMath math="v_i" /> を求めよ。また、この列の最長の増加部分列と減少部分列の長さを求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u_i" /> は、<InlineMath math="j < i" /> かつ <InlineMath math="x_j < x_i" /> となる <InlineMath math="j" /> についての <InlineMath math="u_j" /> の最大値に <InlineMath math="1" /> を足したもの（そのような <InlineMath math="j" /> がなければ <InlineMath math="1" />）である。<InlineMath math="v_i" /> は <InlineMath math="x_j > x_i" /> について同様である。前から順に計算すると、<InlineMath math="(u_i, v_i)" /> は次のとおりである。</p>
                        <BlockMath math="\begin{aligned} &6{:}\,(1,1), \ 2{:}\,(1,2), \ 8{:}\,(2,1), \\ &4{:}\,(2,2), \ 1{:}\,(1,3), \ 7{:}\,(3,2), \\ &3{:}\,(2,3), \ 9{:}\,(4,1), \ 5{:}\,(3,3), \\ &10{:}\,(5,1) \end{aligned}" />
                        <p>最長の増加部分列の長さは <InlineMath math="5" />（たとえば <InlineMath math="2, 4, 7, 9, 10" />）、最長の減少部分列の長さは <InlineMath math="3" />（たとえば <InlineMath math="6, 2, 1" />）である。列の長さは <InlineMath math="10 = 3 \cdot 3 + 1" /> で、エルデシュ＝セケレシュの定理（Theorem 5.6-1）が保証する長さ <InlineMath math="4" /> の増加部分列か減少部分列が、確かに存在する。また、組 <InlineMath math="(u_i, v_i)" /> はすべて異なる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={7}>
                    <p>正の整数 <InlineMath math="n, k" />（<InlineMath math="k \ge 2" />）が <InlineMath math="\binom{n}{k}2^{1 - \binom{k}{2}} < 1" /> をみたすならば <InlineMath math="R(k, k) > n" /> である、という事実を用いる。<InlineMath math="k = 4" /> でこの条件をみたす最大の <InlineMath math="n" /> を求め、得られる下界を答えよ。（Theorem 5.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="k = 4" /> では <InlineMath math="\binom{4}{2} = 6" /> なので、条件は <InlineMath math="\binom{n}{4} \cdot 2^{-5} < 1" />、すなわち <InlineMath math="\binom{n}{4} < 32" /> である。<InlineMath math="\binom{n}{4}" /> は <InlineMath math="n \ge 4" /> で増加し、<InlineMath math="\binom{6}{4} = 15 < 32" />、<InlineMath math="\binom{7}{4} = 35 \ge 32" /> である。よって最大の <InlineMath math="n" /> は <InlineMath math="6" /> で、下界 <InlineMath math="R(4, 4) > 6" /> を得る。実際の値 <InlineMath math="R(4,4) = 18" /> と比べるとかなり弱いが、<InlineMath math="k" /> が大きいときには指数関数的な下界を与える。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={8}>
                    <p>各項が <InlineMath math="1, 2, 3" /> のいずれかである無限列 <InlineMath math="a_1, a_2, a_3, \ldots" /> には、すべての項が等しい無限部分列があることを示せ。ただし、無限集合を有限個の部分集合の和集合に分けると少なくとも1つは無限集合であること（無限の鳩の巣原理）を用いてよい。（Lemma 5.4-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="j = 1, 2, 3" /> に対して <InlineMath math="I_j = \{i \ge 1 : a_i = j\}" /> とおく。正の整数全体は <InlineMath math="I_1 \cup I_2 \cup I_3" /> に等しく、無限集合なので、無限の鳩の巣原理（Lemma 5.4-1）より、ある <InlineMath math="I_j" /> は無限集合である。<InlineMath math="I_j" /> の元を小さい順に <InlineMath math="i_1 < i_2 < \cdots" /> と並べると、部分列 <InlineMath math="a_{i_1}, a_{i_2}, \ldots" /> のすべての項は <InlineMath math="j" /> に等しい。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="5" number={9}>
                    <p><InlineMath math="n" /> を正の整数とする。<InlineMath math="1" /> 以上 <InlineMath math="2n" /> 以下の相異なる <InlineMath math="n + 1" /> 個の整数を選ぶと、その中に、一方が他方を割り切る2数があることを示せ。</p>
                    <ExerciseSolution>
                        <p>正の整数 <InlineMath math="m" /> は、<InlineMath math="m = 2^a o" />（<InlineMath math="a \ge 0" />、<InlineMath math="o" /> は奇数）の形にただ1通りに書ける。<InlineMath math="m" /> を2で割れるだけ割ったものが <InlineMath math="o" /> である。この <InlineMath math="o" /> を <InlineMath math="m" /> の奇数部分と呼ぶ。</p>
                        <p className="mt-4"><InlineMath math="1 \le m \le 2n" /> なら <InlineMath math="1 \le o \le 2n" /> なので、奇数部分は <InlineMath math="1, 3, \ldots, 2n - 1" /> の <InlineMath math="n" /> 通りである。選んだ <InlineMath math="n + 1" /> 個の整数を奇数部分ごとの箱に入れると、鳩の巣原理（Proposition 5.1-1）より、同じ箱に2個の整数 <InlineMath math="2^a o" /> と <InlineMath math="2^b o" /> が入る。</p>
                        <p className="mt-4">2数は異なるので <InlineMath math="a \ne b" /> で、<InlineMath math="a < b" /> としてよい。このとき <InlineMath math="2^b o = 2^{b-a} \cdot 2^a o" /> なので、<InlineMath math="2^a o" /> は <InlineMath math="2^b o" /> を割り切る。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={10}>
                    <p>完全グラフ <InlineMath math="K_{17}" /> の辺をどのように3色で塗り分けても、単色の三角形が存在することを示せ。ただし、<InlineMath math="K_6" /> の辺をどのように2色で塗り分けても単色の三角形が存在することは用いてよい。（Theorem 5.1-1）</p>
                    <ExerciseSolution>
                        <p>色を <InlineMath math="1, 2, 3" /> とし、頂点 <InlineMath math="v" /> を1つ固定する。<InlineMath math="v" /> から出る辺は <InlineMath math="16" /> 本で、<InlineMath math="16 > 3 \cdot 5" /> なので、鳩の巣原理（Proposition 5.1-1）より、ある色の辺が <InlineMath math="6" /> 本以上ある。その色を <InlineMath math="1" /> とし、<InlineMath math="v" /> と色 <InlineMath math="1" /> の辺で結ばれた頂点を6個選んで、その集合を <InlineMath math="S" /> とする。</p>
                        <p className="mt-4">(a) <InlineMath math="S" /> の2頂点 <InlineMath math="x, y" /> を結ぶ辺に色 <InlineMath math="1" /> のものがあれば、<InlineMath math="v, x, y" /> は色 <InlineMath math="1" /> の三角形である。</p>
                        <p className="mt-4">(b) そのような辺がなければ、<InlineMath math="S" /> の2頂点を結ぶ辺はすべて色 <InlineMath math="2" /> か <InlineMath math="3" /> である。<InlineMath math="S" /> の6頂点とその間の辺は <InlineMath math="K_6" /> をなし、その2色の塗り分けには単色の三角形がある（Theorem 5.1-1）。</p>
                        <p className="mt-4">どちらの場合も単色の三角形が存在する。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="5" number={11}>
                    <p>相異なる実数の列 <InlineMath math="x_1, \ldots, x_n" /> の最長の増加部分列の長さを <InlineMath math="a" />、最長の減少部分列の長さを <InlineMath math="b" /> とする。このとき <InlineMath math="n \le ab" /> であることを示せ。</p>
                    <ExerciseSolution>
                        <p>各 <InlineMath math="i" /> について、<InlineMath math="x_i" /> で終わる最長の増加部分列の長さを <InlineMath math="u_i" />、<InlineMath math="x_i" /> で終わる最長の減少部分列の長さを <InlineMath math="v_i" /> とする。<InlineMath math="1 \le u_i \le a" />、<InlineMath math="1 \le v_i \le b" /> である。</p>
                        <p className="mt-4"><InlineMath math="i < j" /> とする。<InlineMath math="x_i < x_j" /> なら、<InlineMath math="x_i" /> で終わる長さ <InlineMath math="u_i" /> の増加部分列の後ろに <InlineMath math="x_j" /> をつなげると、<InlineMath math="x_j" /> で終わる長さ <InlineMath math="u_i + 1" /> の増加部分列ができるので、<InlineMath math="u_j \ge u_i + 1" /> である。<InlineMath math="x_i > x_j" /> なら、同様に <InlineMath math="v_j \ge v_i + 1" /> である。項は相異なるので、どちらかが起こり、<InlineMath math="(u_i, v_i) \ne (u_j, v_j)" /> である。</p>
                        <p className="mt-4">よって <InlineMath math="i \mapsto (u_i, v_i)" /> は、<InlineMath math="[n]" /> から <InlineMath math="[a] \times [b]" /> への単射である。単射では元の個数は増えないので、<InlineMath math="n \le |[a] \times [b]| = ab" /> である（Proposition 1.1-2）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
