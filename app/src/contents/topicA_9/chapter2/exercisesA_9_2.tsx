import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_9_Chapter2() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="2" number={1}>
                    <p>標準形の線形計画問題で、基底 <InlineMath math="B" /> に関する縮小費用係数 <InlineMath math="\bar{c}_j" /> の定義を述べよ。また、すべての非基底変数の縮小費用係数が <InlineMath math="0" /> 以上のとき、基底実行可能解について何が言えるかを述べよ。（Definition 2.1-1、Proposition 2.3-1）</p>
                    <ExerciseSolution>
                        <p>非基底変数の添字 <InlineMath math="j \in N" /> に対して、次の値を縮小費用係数という。</p>
                        <BlockMath math="\bar{c}_j = c_j - c_B^{\top} A_B^{-1} a_j" />
                        <p className="mt-2">ここで <InlineMath math="a_j" /> は <InlineMath math="A" /> の第 <InlineMath math="j" /> 列である。非基底変数 <InlineMath math="x_j" /> を 1 だけ増やし、基底変数を制約を保つように動かしたときの、目的関数の変化率を表す。</p>
                        <p className="mt-2">すべての <InlineMath math="j \in N" /> で <InlineMath math="\bar{c}_j \ge 0" /> ならば、基底 <InlineMath math="B" /> の基底実行可能解は、最適解である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={2}>
                    <p>単体法の 1 反復で、縮小費用係数が負の非基底変数 <InlineMath math="x_j" /> を選び、<InlineMath math="u = A_B^{-1} a_j" /> とおく。<InlineMath math="u \le 0" /> のとき、および <InlineMath math="u" /> に正の成分があるとき、それぞれ何が起こるかを述べよ。（Proposition 2.1-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x_j = t \ge 0" /> とし、ほかの非基底変数を <InlineMath math="0" /> に保つと、基底変数は <InlineMath math="x_B(t) = x_B - t u" /> となる。目的関数の値は、<InlineMath math="c^{\top} x + t \bar{c}_j" /> である。</p>
                        <p className="mt-2"><InlineMath math="u \le 0" /> のとき、<InlineMath math="x_B(t) \ge x_B \ge 0" /> なので、すべての <InlineMath math="t \ge 0" /> で実行可能である。<InlineMath math="\bar{c}_j < 0" /> なので、<InlineMath math="t \to \infty" /> で目的関数はいくらでも小さくなり、問題は非有界である。</p>
                        <p className="mt-2"><InlineMath math="u" /> に正の成分があるとき、基底変数のどれかが <InlineMath math="0" /> になるまで <InlineMath math="t" /> を増やせる。最大の <InlineMath math="t" /> は、次の最小値である（比率テスト）。</p>
                        <BlockMath math="t^{*} = \min \Bigl\{ \frac{x_i}{u_i} \ \Bigm|\ u_i > 0 \Bigr\}" />
                        <p>最小値を与える基底変数が出て、<InlineMath math="x_j" /> が入ることで、新しい基底実行可能解に移る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={3}>
                    <p>ブランドの規則を述べよ。また、この規則を用いる理由を述べよ。（Definition 2.3-1、Theorem 2.3-1）</p>
                    <ExerciseSolution>
                        <p>単体法の各反復で、次のように選ぶ規則である。</p>
                        <p className="mt-2">(1) 入る変数は、縮小費用係数が負の非基底変数のうち、添字が最小のものとする。</p>
                        <p className="mt-2">(2) 出る変数は、比率テストの最小値を与える基底変数のうち、添字が最小のものとする。</p>
                        <p className="mt-2">退化した基底実行可能解では、目的関数が減らないまま基底だけが変わり、同じ基底に戻る巡回が起こりうる。ブランドの規則に従えば巡回は起こらず、有限回で停止する（Theorem 2.3-1）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="2" number={4}>
                    <p>次の線形計画問題を、スラック変数の基底から始めて単体法で解け。入る変数は、縮小費用係数が最も小さい変数とせよ。各反復で、基底、基底実行可能解、縮小費用係数を示せ。</p>
                    <BlockMath math="\begin{aligned} \text{maximize} \quad & 3 x_1 + 4 x_2 \\ \text{subject to} \quad & x_1 + 2 x_2 \le 8 \\ & 3 x_1 + 2 x_2 \le 12 \\ & x_1, x_2 \ge 0 \end{aligned}" />
                    <ExerciseSolution>
                        <p>スラック変数 <InlineMath math="x_3, x_4" /> を加え、目的関数に <InlineMath math="-1" /> をかけた標準形は、<InlineMath math="c = (-3, -4, 0, 0)^{\top}" />、次の <InlineMath math="A" /> と <InlineMath math="b" /> である。</p>
                        <BlockMath math="A = \begin{pmatrix} 1 & 2 & 1 & 0 \\ 3 & 2 & 0 & 1 \end{pmatrix}, \qquad b = \begin{pmatrix} 8 \\ 12 \end{pmatrix}" />
                        <p className="mt-2"><b>反復 1.</b> <InlineMath math="B = \{3, 4\}" /> で、<InlineMath math="x = (0, 0, 8, 12)" />、<InlineMath math="\bar{c}_1 = -3" />、<InlineMath math="\bar{c}_2 = -4" /> である。最小の <InlineMath math="\bar{c}_2" /> から、<InlineMath math="x_2" /> が入る。<InlineMath math="u = a_2 = (2, 2)^{\top}" /> で、比率は <InlineMath math="8/2 = 4" />、<InlineMath math="12/2 = 6" /> なので、<InlineMath math="x_3" /> が出る。</p>
                        <p className="mt-2"><b>反復 2.</b> <InlineMath math="B = \{2, 4\}" /> で、<InlineMath math="x = (0, 4, 0, 4)" /> である（目的関数の値は <InlineMath math="-16" />）。<InlineMath math="A_B^{-1} = \begin{pmatrix} 1/2 & 0 \\ -1 & 1 \end{pmatrix}" /> を用いて、<InlineMath math="\bar{c}_1 = -1" />、<InlineMath math="\bar{c}_3 = 2" /> を得る。<InlineMath math="x_1" /> が入り、<InlineMath math="u = A_B^{-1} a_1 = (1/2, 2)^{\top}" /> である。比率は <InlineMath math="4 / (1/2) = 8" />、<InlineMath math="4 / 2 = 2" /> なので、<InlineMath math="x_4" /> が出る。</p>
                        <p className="mt-2"><b>反復 3.</b> <InlineMath math="B = \{1, 2\}" /> で、<InlineMath math="x = (2, 3, 0, 0)" /> である（目的関数の値は <InlineMath math="-18" />）。縮小費用係数は、<InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" /> で、どちらも <InlineMath math="0" /> 以上である。</p>
                        <p className="mt-2">Proposition 2.3-1 により、最適解は <InlineMath math="(x_1, x_2) = (2, 3)" /> で、もとの問題の最大値は <InlineMath math="18" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={5}>
                    <p>ある線形計画問題の基底 <InlineMath math="B = \{2, 4\}" /> の単体表は、次のとおりである。縮小費用係数の行は <InlineMath math="(\bar{c}_1, \bar{c}_2, \bar{c}_3, \bar{c}_4) = (-1, 0, 2, 0)" /> である。</p>
                    <BlockMath math="\begin{pmatrix} 1/2 & 1 & 1/2 & 0 & 4 \\ 2 & 0 & -1 & 1 & 4 \end{pmatrix}" />
                    <p>第 1 列（<InlineMath math="x_1" />）、第 2 行（<InlineMath math="x_4" /> の行）でピボット演算を行い、新しい単体表と縮小費用係数の行を求めよ。（Proposition 2.2-1）</p>
                    <ExerciseSolution>
                        <p>ピボット要素は <InlineMath math="2" /> である。第 2 行を <InlineMath math="2" /> で割ると、次の行を得る。</p>
                        <BlockMath math="\begin{pmatrix} 1 & 0 & -1/2 & 1/2 & 2 \end{pmatrix}" />
                        <p className="mt-2">第 1 行から、この新しい第 2 行の <InlineMath math="1/2" /> 倍を引く。</p>
                        <BlockMath math="\begin{pmatrix} 0 & 1 & 3/4 & -1/4 & 3 \end{pmatrix}" />
                        <p className="mt-2">縮小費用係数の行には、新しい第 2 行の <InlineMath math="1" /> 倍を足す。</p>
                        <BlockMath math="(\bar{c}_1, \bar{c}_2, \bar{c}_3, \bar{c}_4) = (0, 0, 3/2, 1/2)" />
                        <p className="mt-2">新しい基底は <InlineMath math="B = \{1, 2\}" /> で、基底解は <InlineMath math="(x_1, x_2) = (2, 3)" /> である。縮小費用係数は問題 2.4 の反復 3 と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={6}>
                    <p>次の線形計画問題を、2 段階単体法で解け。</p>
                    <BlockMath math="\begin{aligned} \text{minimize} \quad & x_1 + x_2 \\ \text{subject to} \quad & x_1 + 2 x_2 - x_3 = 4 \\ & x_1 - x_2 = 1 \\ & x_1, x_2, x_3 \ge 0 \end{aligned}" />
                    <ExerciseSolution>
                        <p><b>第 1 段階.</b> 人工変数 <InlineMath math="w_1, w_2 \ge 0" /> を加え、<InlineMath math="w_1 + w_2" /> を最小化する補助問題をつくる。初期の基底は <InlineMath math="\{w_1, w_2\}" /> で、<InlineMath math="w = (4, 1)" /> である。</p>
                        <p className="mt-2">目的関数 <InlineMath math="w_1 + w_2 = 5 - 2 x_1 - x_2 + x_3" /> から、縮小費用係数は <InlineMath math="x_1" /> が <InlineMath math="-2" />、<InlineMath math="x_2" /> が <InlineMath math="-1" />、<InlineMath math="x_3" /> が <InlineMath math="1" /> である。<InlineMath math="x_1" /> が入る。<InlineMath math="u = (1, 1)^{\top}" /> で、比率は <InlineMath math="4" /> と <InlineMath math="1" /> なので、<InlineMath math="w_2" /> が出る。</p>
                        <p className="mt-2">基底 <InlineMath math="\{w_1, x_1\}" /> で、<InlineMath math="x_1 = 1 + x_2 - w_2" />、<InlineMath math="w_1 = 3 - 3 x_2 + x_3 + w_2" /> である。目的関数は <InlineMath math="3 - 3 x_2 + x_3 + 2 w_2" /> なので、<InlineMath math="x_2" /> が入る。<InlineMath math="w_1" /> の行の係数 <InlineMath math="3" /> で比率は <InlineMath math="3/3 = 1" /> となり、<InlineMath math="w_1" /> が出る（<InlineMath math="x_1" /> の行は <InlineMath math="x_2" /> が増えると増える）。</p>
                        <p className="mt-2">基底 <InlineMath math="\{x_1, x_2\}" /> で、<InlineMath math="x_2 = 1" />、<InlineMath math="x_1 = 2" />、補助問題の最適値は <InlineMath math="0" /> である。したがって、もとの問題は実行可能で、<InlineMath math="(x_1, x_2, x_3) = (2, 1, 0)" /> が基底実行可能解である（Theorem 2.4-1）。</p>
                        <p className="mt-2"><b>第 2 段階.</b> 基底 <InlineMath math="B = \{1, 2\}" />、<InlineMath math="c_B = (1, 1)^{\top}" /> から始める。<InlineMath math="A_B^{\top} y = c_B" /> を解く。</p>
                        <BlockMath math="\begin{pmatrix} 1 & 1 \\ 2 & -1 \end{pmatrix} y = \begin{pmatrix} 1 \\ 1 \end{pmatrix} \ \Longrightarrow \ y = \Bigl( \frac{2}{3}, \frac{1}{3} \Bigr)^{\top}" />
                        <p>非基底変数 <InlineMath math="x_3" /> の列は <InlineMath math="a_3 = (-1, 0)^{\top}" /> なので、<InlineMath math="\bar{c}_3 = 0 - y^{\top} a_3 = 2/3 \ge 0" /> である。したがって最適で、最適解は <InlineMath math="(x_1, x_2) = (2, 1)" />、最小値は <InlineMath math="3" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={7}>
                    <p><InlineMath math="n = 3" />、<InlineMath math="\varepsilon = 1/4" /> のクリー・ミンティの立方体 <InlineMath math="P_3" /> について、頂点をすべて求め、<InlineMath math="x_3" /> が真に増える順に並べよ。（Definition 2.5-1、Theorem 2.5-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="P_3" /> は、次の不等式で定まる。</p>
                        <BlockMath math="\begin{aligned} 0 &\le x_1 \le 1 \\ \frac{x_1}{4} &\le x_2 \le 1 - \frac{x_1}{4} \\ \frac{x_2}{4} &\le x_3 \le 1 - \frac{x_2}{4} \end{aligned}" />
                        <p className="mt-2">頂点は、各変数が下限または上限に等しい点なので、<InlineMath math="2^3 = 8" /> 個である。<InlineMath math="x_1 = 0" /> または <InlineMath math="1" /> を選び、<InlineMath math="x_2" /> を <InlineMath math="x_1/4" /> または <InlineMath math="1 - x_1/4" /> に、<InlineMath math="x_3" /> を <InlineMath math="x_2/4" /> または <InlineMath math="1 - x_2/4" /> にする。<InlineMath math="x_3" /> の小さい順に並べると、次のようになる。</p>
                        <BlockMath math="\begin{aligned} & (0, 0, 0) \to \Bigl( 1, \frac{1}{4}, \frac{1}{16} \Bigr) \to \Bigl( 1, \frac{3}{4}, \frac{3}{16} \Bigr) \to \Bigl( 0, 1, \frac{1}{4} \Bigr) \\ & \to \Bigl( 0, 1, \frac{3}{4} \Bigr) \to \Bigl( 1, \frac{3}{4}, \frac{13}{16} \Bigr) \to \Bigl( 1, \frac{1}{4}, \frac{15}{16} \Bigr) \to (0, 0, 1) \end{aligned}" />
                        <p className="mt-2"><InlineMath math="x_3" /> の値は <InlineMath math="0,\ 1/16,\ 3/16,\ 1/4,\ 3/4,\ 13/16,\ 15/16,\ 1" /> と真に増えている。隣り合う頂点は、辺で結ばれる（Theorem 2.5-1 (2)）。目的関数 <InlineMath math="x_3" /> の最大化で、単体法がこの順にたどると、<InlineMath math="2^3 = 8" /> 個の頂点をすべて通る。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="2" number={8}>
                    <p>標準形の線形計画問題で、基底 <InlineMath math="B" /> の基底実行可能解を <InlineMath math="x^{B}" /> とする。すべての非基底変数について <InlineMath math="\bar{c}_j \ge 0" /> ならば、<InlineMath math="x^{B}" /> が最適解であることを証明せよ。（Proposition 2.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="x" /> を任意の実行可能解とする。Lemma 2.1-1 により、<InlineMath math="x_B = A_B^{-1} b - A_B^{-1} A_N x_N" /> で、目的関数の値は次のように表される。</p>
                        <BlockMath math="c^{\top} x = c_B^{\top} A_B^{-1} b + \sum_{j \in N} \bar{c}_j x_j" />
                        <p className="mt-2">基底実行可能解 <InlineMath math="x^{B}" /> では、<InlineMath math="x_N = 0" /> なので、右辺の第 2 項が消え、<InlineMath math="c^{\top} x^{B} = c_B^{\top} A_B^{-1} b" /> である。</p>
                        <p className="mt-2"><InlineMath math="x" /> が実行可能なら <InlineMath math="x_j \ge 0" /> で、仮定から <InlineMath math="\bar{c}_j \ge 0" /> なので、<InlineMath math="\displaystyle \sum_{j \in N} \bar{c}_j x_j \ge 0" /> である。したがって、次が成り立つ。</p>
                        <BlockMath math="c^{\top} x \ge c_B^{\top} A_B^{-1} b = c^{\top} x^{B}" />
                        <p>したがって、<InlineMath math="x^{B}" /> は最適解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={9}>
                    <p>標準形の線形計画問題 <InlineMath math="A x = b,\ x \ge 0" />（<InlineMath math="b \ge 0" />）の補助問題を、<InlineMath math="\min \{ \mathbf{1}^{\top} w \mid A x + w = b,\ x, w \ge 0 \}" /> とする。もとの問題が実行可能であることと、補助問題の最適値が <InlineMath math="0" /> であることは同値であることを証明せよ。（Theorem 2.4-1）</p>
                    <ExerciseSolution>
                        <p>補助問題は、<InlineMath math="(x, w) = (0, b)" /> が実行可能解である（<InlineMath math="b \ge 0" /> による）。また、<InlineMath math="w \ge 0" /> なので、目的関数 <InlineMath math="\mathbf{1}^{\top} w" /> は <InlineMath math="0" /> 以上である。したがって、補助問題は実行可能で下に有界であり、最適解をもつ（Theorem 2.3-2）。</p>
                        <p className="mt-2">もとの問題が実行可能であるとし、<InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> を満たす <InlineMath math="x" /> をとる。このとき <InlineMath math="(x, 0)" /> は補助問題の実行可能解で、目的関数の値は <InlineMath math="0" /> である。目的関数は <InlineMath math="0" /> 以上なので、これが最適解で、最適値は <InlineMath math="0" /> である。</p>
                        <p className="mt-2">逆に、補助問題の最適値が <InlineMath math="0" /> であるとし、最適解を <InlineMath math="(x, w)" /> とする。<InlineMath math="\mathbf{1}^{\top} w = 0" /> と <InlineMath math="w \ge 0" /> から <InlineMath math="w = 0" /> である。すると <InlineMath math="A x = b" />、<InlineMath math="x \ge 0" /> が成り立ち、<InlineMath math="x" /> はもとの問題の実行可能解である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="2" number={10}>
                    <p>標準形の線形計画問題で、すべての基底実行可能解が非退化であるとする。単体法が、高々 <InlineMath math="\binom{n}{m}" /> 回の反復で停止することを証明せよ。（Proposition 2.3-2）</p>
                    <ExerciseSolution>
                        <p>非退化とは、基底実行可能解の基底変数がすべて正であることをいう。したがって、各基底実行可能解に対応する基底は、ただ 1 つに定まる。</p>
                        <p className="mt-2">1 回の反復を考える。入る変数 <InlineMath math="x_j" /> は <InlineMath math="\bar{c}_j < 0" /> を満たす。<InlineMath math="u" /> に正の成分があるとき、比率テストの各比 <InlineMath math="x_i / u_i" />（<InlineMath math="u_i > 0" />）は、<InlineMath math="x_i > 0" /> から正である。したがって、最小値 <InlineMath math="t^{*}" /> も正である。</p>
                        <p className="mt-2">Proposition 2.1-1 により、新しい基底実行可能解の目的関数の値は、次のようになる。</p>
                        <BlockMath math="c^{\top} x' = c^{\top} x + t^{*} \bar{c}_j < c^{\top} x" />
                        <p>したがって、反復のたびに目的関数の値は真に減少する。</p>
                        <p className="mt-2">目的関数の値が真に減少するので、同じ基底実行可能解には 2 度と戻らない。基底実行可能解と基底は 1 対 1 に対応するので、同じ基底も 2 度とは現れない。基底の個数は <InlineMath math="\binom{n}{m}" /> 以下なので、反復は高々 <InlineMath math="\binom{n}{m}" /> 回で終わる。</p>
                        <p className="mt-2">反復が終わるのは、<InlineMath math="\bar{c}_j \ge 0" /> がすべて成り立つ（最適）か、非有界と判定されたときである。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
