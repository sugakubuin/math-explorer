import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_6_Chapter7() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="7" number={1}>
                    <p>符号長 <InlineMath math="n = 12" /> の正則 <InlineMath math="(3, 6)" /> LDPC 符号について、検査行列の行数、1 の総数、符号化率の下界を求めよ。</p>
                    <ExerciseSolution>
                        <p>各列に 1 が 3 個なので、1 の総数は <InlineMath math="12 \times 3 = 36" /> である。各行に 1 が 6 個なので、行数は <InlineMath math="36/6 = 6" /> である。符号化率は、<InlineMath math="1 - d_v/d_c = 1 - 3/6 = 1/2" /> 以上である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={2}>
                    <p>完全二部グラフ <InlineMath math="K_{3,3}" />（頂点 6 個、辺 9 本）の、頂点と辺の接続行列を検査行列とする 2 元符号（閉路符号）の、長さ、次元、最小距離を求めよ。ただし、連結なグラフで、接続行列の <InlineMath math="\mathbb{F}_2" /> 上の階数は、頂点の個数 <InlineMath math="- 1" /> である。</p>
                    <ExerciseSolution>
                        <p>長さは辺の個数 <InlineMath math="n = 9" /> である。階数は <InlineMath math="6 - 1 = 5" /> で、次元は <InlineMath math="9 - 5 = 4" /> である。</p>
                        <p>最小距離は、グラフの最短閉路の長さ（ガース）に等しい。<InlineMath math="K_{3,3}" /> は二部グラフなので、奇数長の閉路がなく、三角形を含まない。長さ 4 の閉路（2 頂点ずつを結ぶ）があるので、ガースは 4 である。したがって、<InlineMath math="[9, 4, 4]" /> 符号である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={3}>
                    <p>畳み込み符号 <InlineMath math="(7, 5)" />（時刻 <InlineMath math="n" /> の出力は <InlineMath math="(u_n + u_{n-1} + u_{n-2},\ u_n + u_{n-2})" />、<InlineMath math="u_0 = u_{-1} = 0" />）で、入力 <InlineMath math="1, 1, 0, 1, 0, 0" /> を符号化せよ。</p>
                    <ExerciseSolution>
                        <p>各時刻の出力は、次のとおりである。</p>
                        <BlockMath math="\begin{aligned} n = 1:\ & (1, 1), \\ n = 2:\ & (1 + 1,\ 1 + 0) = (0, 1), \\ n = 3:\ & (0 + 1 + 1,\ 0 + 1) = (0, 1), \\ n = 4:\ & (1 + 0 + 1,\ 1 + 1) = (0, 0), \\ n = 5:\ & (0 + 1 + 0,\ 0 + 0) = (1, 0), \\ n = 6:\ & (0 + 0 + 1,\ 0 + 1) = (1, 1) \end{aligned}" />
                        <p>したがって、出力は <InlineMath math="11, 01, 01, 00, 10, 11" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="7" number={4}>
                    <p><InlineMath math="K_4" /> の接続行列を検査行列とする <InlineMath math="[6, 3, 3]" /> 符号で、零語を送信して、辺 <InlineMath math="03, 13, 23" />（頂点 3 に接続する 3 辺）が消失した。ピーリング復号が成功することを示せ。また、この 3 辺の集合が停止集合でないことを確かめよ。</p>
                    <ExerciseSolution>
                        <p>頂点 0 の検査式（辺 01, 02, 03）は、未知が <InlineMath math="03" /> だけなので、<InlineMath math="x_{03} = x_{01} + x_{02} = 0" /> と決まる。同様に、頂点 1 の検査式（辺 01, 12, 13）から <InlineMath math="x_{13} = 0" />、頂点 2 の検査式（辺 02, 12, 23）から <InlineMath math="x_{23} = 0" /> と決まる。3 辺とも回復され、復号は成功する。</p>
                        <p>頂点 0 の検査式は、3 辺のうち、辺 03 だけと結ばれている。停止集合の条件（隣接する検査式が、すべて集合の 2 個以上と結ばれる）が成り立たないので、この 3 辺の集合は停止集合でない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={5}>
                    <p>再帰的組織畳み込み符号（<InlineMath math="w_n = u_n + w_{n-1} + w_{n-2}" />、パリティ <InlineMath math="p_n = w_n + w_{n-2}" />、<InlineMath math="w_0 = w_{-1} = 0" />）を 2 つ使ったターボ符号で、情報列 <InlineMath math="u = (0, 1, 1, 0)" />、インターリーバ <InlineMath math="\pi(u) = (u_3, u_1, u_4, u_2)" /> の符号語を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u = (0, 1, 1, 0)" /> では、<InlineMath math="w = (0, 1, 0, 1)" /> で、パリティは <InlineMath math="p^{(1)} = (0,\ 1,\ 0 + 0,\ 1 + 1) = (0, 1, 0, 0)" /> である。</p>
                        <p><InlineMath math="\pi(u) = (1, 0, 0, 1)" /> では、<InlineMath math="w = (1, 1, 0, 0)" /> で、パリティは <InlineMath math="p^{(2)} = (1,\ 1,\ 0 + 1,\ 0 + 1) = (1, 1, 1, 1)" /> である。</p>
                        <p>したがって、符号語は <InlineMath math="(0110 \mid 0100 \mid 1111)" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={6}>
                    <p><InlineMath math="\mathbb{F}_4 = \{0, 1, \omega, \omega^2\}" />（<InlineMath math="\omega^2 + \omega + 1 = 0" />）で、点 <InlineMath math="(\omega^2, \omega)" /> がエルミート曲線 <InlineMath math="y^2 + y = x^3" /> 上にあることを確かめよ。また、極の位数が 6 以下の関数の空間 <InlineMath math="L(6)" /> の次元を求めよ。ただし、<InlineMath math="x^i y^j" />（<InlineMath math="j \le 1" />）の極の位数は <InlineMath math="2i + 3j" /> である。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="y^2 + y = \omega^2 + \omega = 1" /> で、<InlineMath math="x^3 = (\omega^2)^3 = \omega^6 = 1" /> なので、等式が成り立つ。</p>
                        <p><InlineMath math="2i + 3j \le 6" />、<InlineMath math="j \le 1" /> を満たす単項式は、<InlineMath math="(i, j) = (0, 0), (1, 0), (2, 0), (3, 0), (0, 1), (1, 1)" /> の 6 個で、<InlineMath math="\dim L(6) = 6" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={7}>
                    <p>パウリ行列の積 <InlineMath math="XY" /> を計算し、<InlineMath math="XY = iZ" /> であることを示せ。また、3 量子ビットの位相反転符号（スタビライザー生成元 <InlineMath math="X_1 X_2,\ X_2 X_3" />）で、2 番目の量子ビットに <InlineMath math="Z_2" /> 誤りが入ったときの、シンドロームを求めよ。</p>
                    <ExerciseSolution>
                        <p>行列の積は、次のとおりである。</p>
                        <BlockMath math="XY = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix} = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix} = iZ" />
                        <p><InlineMath math="Z_2" /> は、<InlineMath math="X_2" /> を含む生成元 <InlineMath math="X_1 X_2" /> と <InlineMath math="X_2 X_3" /> の両方と反可換（<InlineMath math="XZ = -ZX" />）である。したがって、シンドロームは <InlineMath math="(-1, -1)" /> で、これは <InlineMath math="Z_2" /> 誤りに対応する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="7" number={8}>
                    <p>タナーグラフの変数ノードの集合 <InlineMath math="S_1, S_2" /> が、どちらも停止集合ならば、和集合 <InlineMath math="S_1 \cup S_2" /> も停止集合であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>停止集合の定義は、集合が空でなく、集合に隣接するどの検査ノードも、集合の中の変数ノードと 2 個以上つながっていることである。<InlineMath math="S = S_1 \cup S_2" /> は空でない。</p>
                        <p><InlineMath math="S" /> に隣接する検査ノード <InlineMath math="c" /> をとる。<InlineMath math="c" /> は <InlineMath math="S_1" /> か <InlineMath math="S_2" /> のどちらかに隣接する。<InlineMath math="S_1" /> に隣接するなら、<InlineMath math="c" /> は <InlineMath math="S_1" /> の変数ノードと 2 個以上つながり、それらは <InlineMath math="S" /> にも含まれる。<InlineMath math="S_2" /> に隣接する場合も同様である。したがって、<InlineMath math="c" /> は <InlineMath math="S" /> の変数ノードと 2 個以上つながっている。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={9}>
                    <p>連結なグラフ <InlineMath math="G" />（頂点 <InlineMath math="V" /> 個、辺 <InlineMath math="E" /> 本）の接続行列を検査行列とする 2 元符号の次元が、<InlineMath math="E - V + 1" /> であることを証明せよ。</p>
                    <ExerciseSolution>
                        <p>接続行列 <InlineMath math="H" /> の行は <InlineMath math="V" /> 本で、その階数が <InlineMath math="V - 1" /> であることを示せば、次元は <InlineMath math="E - (V - 1)" /> である。</p>
                        <p>すべての行の和は、各辺がちょうど 2 つの頂点に接するので、0 である。したがって、階数は <InlineMath math="V - 1" /> 以下である。</p>
                        <p>逆に、行の空でない真部分集合 <InlineMath math="T" />（頂点の集合）の和が 0 であるとする。<InlineMath math="G" /> は連結なので、<InlineMath math="T" /> の頂点と、<InlineMath math="T" /> でない頂点を結ぶ辺 <InlineMath math="e" /> がある。辺 <InlineMath math="e" /> の列では、<InlineMath math="T" /> の行のうち、<InlineMath math="e" /> の端点の 1 つだけが 1 なので、和は 1 になり、0 に反する。したがって、真部分集合の和は 0 でなく、行の関係式は、全部の和だけで、階数は <InlineMath math="V - 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="7" number={10}>
                    <p><InlineMath math="n" /> 量子ビットのパウリ積 <InlineMath math="P = P_1 \otimes \cdots \otimes P_n" /> と <InlineMath math="Q = Q_1 \otimes \cdots \otimes Q_n" />（各 <InlineMath math="P_i, Q_i \in \{I, X, Y, Z\}" />）は、<InlineMath math="PQ = QP" /> か <InlineMath math="PQ = -QP" /> のどちらかを満たすことを証明せよ。</p>
                    <ExerciseSolution>
                        <p>1 量子ビットで、<InlineMath math="P_i, Q_i \in \{I, X, Y, Z\}" /> について調べる。一方が <InlineMath math="I" /> か、2 つが等しいなら、<InlineMath math="P_i Q_i = Q_i P_i" /> である。異なる 2 つの非自明なパウリ行列（<InlineMath math="X, Y, Z" /> のうち 2 つ）では、<InlineMath math="XY = iZ,\ YX = -iZ" /> のように、<InlineMath math="P_i Q_i = -Q_i P_i" /> である（<InlineMath math="YZ = iX,\ ZX = iY" /> も同様）。</p>
                        <p>したがって、各 <InlineMath math="i" /> について、<InlineMath math="P_i Q_i = \varepsilon_i Q_i P_i" />（<InlineMath math="\varepsilon_i = \pm 1" />）である。テンソル積では、<InlineMath math="\displaystyle PQ = \bigotimes_i P_i Q_i = \prod_i \varepsilon_i \cdot \bigotimes_i Q_i P_i = \left( \prod_i \varepsilon_i \right) QP" /> で、符号 <InlineMath math="\displaystyle \prod_i \varepsilon_i" /> は <InlineMath math="\pm 1" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
