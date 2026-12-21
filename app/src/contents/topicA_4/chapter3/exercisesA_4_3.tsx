import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_4_Chapter3() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="3" number={1}>
                    <p>状態の個数 4、テープ記号の個数 2 の機械が、長さ <InlineMath math="n = 6" /> の入力に対して、作業テープを <InlineMath math="s = 3" /> マスまで使う。コンフィギュレーションの個数の見積もり <InlineMath math="|Q|\,(n + 2)\, s\, |\Gamma|^{s}" /> を計算せよ（Definition 3.1-3）。</p>
                    <ExerciseSolution>
                        <p>見積もりは、状態、入力ヘッド（<InlineMath math="n + 2" /> 通り）、作業ヘッド（<InlineMath math="s" /> 通り）、作業テープの内容（<InlineMath math="|\Gamma|^s" /> 通り）の組合せの個数の積である。値を代入すると、次のようになる。</p>
                        <BlockMath math="4 \times (6 + 2) \times 3 \times 2^3 = 4 \times 8 \times 3 \times 8 = 768" />
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={2}>
                    <p>有向グラフ <InlineMath math="1 \to 2 \to 3 \to 4" />（辺は <InlineMath math="1 \to 2,\ 2 \to 3,\ 3 \to 4" /> の 3 本）で、<InlineMath math="\mathrm{REACH}(a, b, k)" />（長さ <InlineMath math="2^k" /> 以下の経路があるか）の再帰的な定義にしたがって、<InlineMath math="\mathrm{REACH}(1, 3, 1)" /> と <InlineMath math="\mathrm{REACH}(1, 4, 1)" /> の真偽を求めよ（Lemma 3.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{REACH}(a, b, 0)" /> は「<InlineMath math="a = b" /> または <InlineMath math="a \to b" /> が辺」で、<InlineMath math="k \ge 1" /> では、ある頂点 <InlineMath math="m" /> について <InlineMath math="\mathrm{REACH}(a, m, k-1)" /> と <InlineMath math="\mathrm{REACH}(m, b, k-1)" /> がともに真であることである。</p>
                        <p><InlineMath math="\mathrm{REACH}(1, 3, 1)" /> は、<InlineMath math="m = 2" /> で、<InlineMath math="\mathrm{REACH}(1, 2, 0)" />（辺 <InlineMath math="1 \to 2" />）と <InlineMath math="\mathrm{REACH}(2, 3, 0)" />（辺 <InlineMath math="2 \to 3" />）がともに真なので、真である。</p>
                        <p><InlineMath math="\mathrm{REACH}(1, 4, 1)" /> は、<InlineMath math="m = 1, 2, 3, 4" /> のそれぞれで調べる。<InlineMath math="m = 1" /> では <InlineMath math="1 \to 4" /> が辺でなく、<InlineMath math="m = 2" /> では <InlineMath math="2 \to 4" /> が辺でない。<InlineMath math="m = 3" /> では <InlineMath math="1 \to 3" /> が、<InlineMath math="m = 4" /> では <InlineMath math="1 \to 4" /> が辺でない。どの <InlineMath math="m" /> でも偽なので、<InlineMath math="\mathrm{REACH}(1, 4, 1)" /> は偽である（1 から 4 への経路の長さは 3 で、2 を超える）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={3}>
                    <p>量化ブール式 <InlineMath math="\forall y\, \exists x\ \bigl((x \lor y) \land (\lnot x \lor \lnot y)\bigr)" /> と、量化記号の順序を入れ替えた <InlineMath math="\exists x\, \forall y\ \bigl((x \lor y) \land (\lnot x \lor \lnot y)\bigr)" /> の真偽を、それぞれ求めよ（Example 3.3-1）。</p>
                    <ExerciseSolution>
                        <p>論理式 <InlineMath math="(x \lor y) \land (\lnot x \lor \lnot y)" /> は、<InlineMath math="x \ne y" /> のとき真で、<InlineMath math="x = y" /> のとき偽である。</p>
                        <p>前者は、各 <InlineMath math="y" /> に対して <InlineMath math="x = 1 - y" /> と選べば真になるので、真である。</p>
                        <p>後者は、<InlineMath math="x" /> を先に決めると、<InlineMath math="y = x" /> のとき偽になるので、どの <InlineMath math="x" /> でも <InlineMath math="\forall y" /> が成り立たない。よって偽である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="3" number={4}>
                    <p>有向グラフ（頂点 <InlineMath math="1, \ldots, 5" />、辺 <InlineMath math="1 \to 2,\ 2 \to 3,\ 3 \to 1,\ 3 \to 4,\ 5 \to 4" />）で、始点 <InlineMath math="s = 1" /> から距離 <InlineMath math="i" /> 以下で到達できる頂点の個数を <InlineMath math="c_i" /> とする。<InlineMath math="c_0, c_1, \ldots, c_4" /> を求め、頂点 5 に到達できないことを、個数の列から説明せよ（Definition 3.4-2）。</p>
                    <ExerciseSolution>
                        <p>到達できる頂点の集合を <InlineMath math="R_i" /> とする。<InlineMath math="R_0 = \{1\}" />、<InlineMath math="R_1 = \{1, 2\}" />、<InlineMath math="R_2 = \{1, 2, 3\}" />、<InlineMath math="R_3 = \{1, 2, 3, 4\}" />、<InlineMath math="R_4 = R_3" /> である。個数は次のとおりである。</p>
                        <BlockMath math="c_0 = 1,\quad c_1 = 2,\quad c_2 = 3,\quad c_3 = 4,\quad c_4 = 4" />
                        <p><InlineMath math="c_3 = c_4" /> となって、個数が増えなくなった時点で、到達できる頂点の全体が決まる（これ以上の距離で到達できる頂点はない）。最後の個数 4 に、頂点 5 が含まれないことは、頂点 5 に入る辺が 1 本もないことからも分かる。1 から 5 への道はなく、5 に到達できない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={5}>
                    <p>量化ブール式 <InlineMath math="\exists x\, \forall y\, \exists z\ \bigl((x \lor y) \land (\lnot y \lor z)\bigr)" /> と、<InlineMath math="\forall x\, \exists y\, \forall z\ \bigl((x \lor y) \land (\lnot y \lor z)\bigr)" /> の真偽を、それぞれ求めよ（Proposition 3.3-1）。</p>
                    <ExerciseSolution>
                        <p>前者：<InlineMath math="x = 1" /> と選ぶと、<InlineMath math="x \lor y" /> はすべての <InlineMath math="y" /> で真になる。すると、各 <InlineMath math="y" /> に対して <InlineMath math="\lnot y \lor z" /> を真にする <InlineMath math="z" /> が存在する（<InlineMath math="z = 1" /> とすればよい）。よって真である。</p>
                        <p>後者：<InlineMath math="x = 0" /> のとき、<InlineMath math="x \lor y" /> を真にするには <InlineMath math="y = 1" /> が必要である。すると <InlineMath math="\lnot y \lor z = z" /> で、<InlineMath math="\forall z" /> は、<InlineMath math="z = 0" /> で偽になる。どの <InlineMath math="y" /> でも、<InlineMath math="x = 0" /> に対して <InlineMath math="\exists y\, \forall z" /> が成り立たないので、<InlineMath math="\forall x" /> が成り立たない。よって偽である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={6}>
                    <p>頂点数 <InlineMath math="n = 64" /> のグラフに、サヴィッチの定理の再帰（<InlineMath math="\mathrm{REACH}(a, b, k)" /> を、中間の頂点 <InlineMath math="m" /> を選んで 2 つの <InlineMath math="\mathrm{REACH}(\cdot, \cdot, k-1)" /> に分ける）を適用する。再帰の深さを <InlineMath math="\log_2 n" /> とし、各階層で 3 つの頂点番号（各 <InlineMath math="\log_2 n" /> ビット）を保持するとして、必要なビット数を見積もり、<InlineMath math="O(\log^2 n)" /> と一致することを確かめよ。隣接行列を保持する場合（<InlineMath math="n^2" /> ビット）と比べよ（Theorem 3.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n = 64" /> なので <InlineMath math="\log_2 n = 6" /> である。1 つの階層に、頂点番号 3 個（各 6 ビット）で 18 ビットを使い、深さ 6 の再帰で、次の量になる。</p>
                        <BlockMath math="6 \times (3 \times 6) = 108 \text{ ビット}" />
                        <p>一般に、深さ <InlineMath math="\log_2 n" />、各階層 <InlineMath math="3 \log_2 n" /> ビットなので、<InlineMath math="3 (\log_2 n)^2 = O(\log^2 n)" /> である。<InlineMath math="n = 64" /> で <InlineMath math="3 \times 36 = 108" /> と一致する。隣接行列を持てば <InlineMath math="64^2 = 4096" /> ビットなので、その約 <InlineMath math="1/38" /> である。入力のグラフは読み出し専用で、作業領域に写さない。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={7}>
                    <p>頂点 <InlineMath math="1, \ldots, 4" /> の有向グラフが、辺のリスト <InlineMath math="(1,2), (2,4), (3,4)" /> で与えられる。隣接行列を、1 行目から順に（行ごとに左から右へ）出力する変換を考え、その出力を求めよ。また、この変換が、対数空間で実行できる理由を述べよ（Example 3.4-1）。</p>
                    <ExerciseSolution>
                        <p>隣接行列の <InlineMath math="(i, j)" /> 成分は、辺 <InlineMath math="(i, j)" /> があれば 1、なければ 0 である。行ごとに並べると、次のとおりである。</p>
                        <BlockMath math="0100\ \ 0001\ \ 0001\ \ 0000" />
                        <p>機械は、<InlineMath math="i = 1, \ldots, 4" /> と <InlineMath math="j = 1, \ldots, 4" /> の 2 重ループで、各 <InlineMath math="(i, j)" /> について、辺のリストを先頭から走査して、<InlineMath math="(i, j)" /> が現れるかを調べ、1 または 0 を出力する。作業テープに保持するのは、カウンタ <InlineMath math="i, j" /> と、走査中の位置だけで、それぞれ <InlineMath math="O(\log n)" /> ビットである。出力は出力専用のテープに書くので、作業領域に数えない。したがって、対数空間で実行できる。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="3" number={8}>
                    <p><InlineMath math="\mathrm{NL} \subseteq P" /> であることを、コンフィギュレーショングラフを使って証明せよ（Theorem 3.1-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L \in \mathrm{NL}" /> とし、<InlineMath math="L" /> を判定する非決定性機械 <InlineMath math="N" /> が、長さ <InlineMath math="n" /> の入力で、作業領域を <InlineMath math="c \log n" /> マス以下しか使わないとする。コンフィギュレーションの個数は、次の値で抑えられる。</p>
                        <BlockMath math="|Q|\,(n + 2)\,(c \log n)\,|\Gamma|^{c \log n} = |Q|\,(n+2)\,(c \log n)\, n^{c \log |\Gamma|}" />
                        <p>これは、<InlineMath math="n" /> の多項式である。入力 <InlineMath math="x" /> に対して、コンフィギュレーショングラフ（頂点は、コンフィギュレーション、辺は、1 ステップでの遷移）を作る。頂点の個数が多項式で、各頂点から出る遷移は定数個なので、グラフは多項式時間で構成できる（遷移は、<InlineMath math="N" /> の遷移関数を見て決まる）。</p>
                        <p className="mt-2"><InlineMath math="N" /> が <InlineMath math="x" /> を受理することは、初期コンフィギュレーションから、受理のコンフィギュレーションへの道があることと同値である。この到達可能性を、幅優先探索で多項式時間で判定する。よって <InlineMath math="L \in P" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={9}>
                    <p>サヴィッチの定理「<InlineMath math="s(n) \ge \log n" /> が空間構成可能ならば、<InlineMath math="\mathrm{NSPACE}(s(n)) \subseteq \mathrm{SPACE}(s(n)^2)" />」を使って、<InlineMath math="\mathrm{PSPACE} = \mathrm{NPSPACE}" /> であることを証明せよ（Theorem 3.2-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\mathrm{PSPACE} \subseteq \mathrm{NPSPACE}" /> は、決定性機械が、非決定性機械の特別な場合であることから従う。</p>
                        <p>逆に、<InlineMath math="L \in \mathrm{NPSPACE}" /> とする。ある多項式 <InlineMath math="p" /> について、<InlineMath math="L \in \mathrm{NSPACE}(p(n))" /> である。多項式 <InlineMath math="p(n) = n^k" /> などは空間構成可能で、<InlineMath math="p(n) \ge \log n" /> としてよい（必要なら、<InlineMath math="n^k + n" /> などに取り替える）。サヴィッチの定理により、<InlineMath math="L \in \mathrm{SPACE}(p(n)^2)" /> となる。<InlineMath math="p(n)^2" /> も多項式なので、<InlineMath math="L \in \mathrm{PSPACE}" /> である。したがって <InlineMath math="\mathrm{NPSPACE} \subseteq \mathrm{PSPACE}" /> で、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="3" number={10}>
                    <p>次の 3 つの事実を認めて、<InlineMath math="\mathrm{NL} = \text{co-NL}" /> を証明せよ。(i) 有向グラフの到達可能性 PATH は NL 完全である（対数空間還元について）（Theorem 3.4-1）。(ii) PATH の補言語（到達不可能性）は NL に属する（Theorem 3.4-2）。(iii) <InlineMath math="B \in \mathrm{NL}" /> かつ <InlineMath math="A \le_L B" />（対数空間還元）ならば <InlineMath math="A \in \mathrm{NL}" /> である（Proposition 3.4-1）。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="L \in \text{co-NL}" /> とする。すなわち <InlineMath math="\overline{L} \in \mathrm{NL}" /> である。(i) により、<InlineMath math="\overline{L} \le_L \mathrm{PATH}" />、すなわち対数空間で計算できる関数 <InlineMath math="f" /> があって、<InlineMath math="x \in \overline{L} \Leftrightarrow f(x) \in \mathrm{PATH}" /> である。</p>
                        <p>この同値の否定をとると、<InlineMath math="x \in L \Leftrightarrow f(x) \in \overline{\mathrm{PATH}}" /> となり、<InlineMath math="L \le_L \overline{\mathrm{PATH}}" /> である（同じ <InlineMath math="f" /> を使う）。(ii) により <InlineMath math="\overline{\mathrm{PATH}} \in \mathrm{NL}" /> で、(iii) により <InlineMath math="L \in \mathrm{NL}" /> である。したがって <InlineMath math="\text{co-NL} \subseteq \mathrm{NL}" />。</p>
                        <p className="mt-2">逆に、<InlineMath math="L \in \mathrm{NL}" /> とする。co-NL の定義により、<InlineMath math="\overline{L} \in \text{co-NL}" /> である（<InlineMath math="\overline{\overline{L}} = L \in \mathrm{NL}" />）。上で示した包含 <InlineMath math="\text{co-NL} \subseteq \mathrm{NL}" /> から、<InlineMath math="\overline{L} \in \mathrm{NL}" /> となり、これは <InlineMath math="L \in \text{co-NL}" /> を意味する。よって <InlineMath math="\mathrm{NL} \subseteq \text{co-NL}" /> で、両者は等しい。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
