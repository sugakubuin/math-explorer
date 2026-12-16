import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { ExerciseCategory, ExerciseProblem, ExerciseSolution } from '../../../components/content/ExerciseComponents';

export default function ExercisesA_2_Chapter6() {
    return (
        <div>
            <ExerciseCategory type="confirmation">
                <ExerciseProblem chapterId="6" number={1}>
                    <p>トゥラーングラフ <InlineMath math="T(n, r)" /> の定義を述べよ。また、<InlineMath math="T(6, 3)" /> の辺の本数を求めよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n" /> 個の頂点を空でない <InlineMath math="r" /> 個の組に分け、各組の頂点の個数を <InlineMath math="\lfloor n/r \rfloor" /> か <InlineMath math="\lceil n/r \rceil" /> にして、異なる組の2頂点をすべて辺で結び、同じ組の2頂点は結ばないグラフである（Definition 6.1-2）。</p>
                        <p className="mt-4"><InlineMath math="T(6, 3)" /> は、2頂点ずつの3組からなる。辺は、6頂点のすべての2頂点の組 <InlineMath math="\binom{6}{2} = 15" /> 本から、同じ組の中の組 <InlineMath math="3" /> 本を除いた <InlineMath math="12" /> 本である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={2}>
                    <p>形 <InlineMath math="\lambda \vdash n" /> の標準ヤング盤の定義を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lambda" /> のヤング図形の各箱に <InlineMath math="1, \ldots, n" /> を1回ずつ書き込んだもので、各行で左から右へ、各列で上から下へ数が増加するものである（Definition 6.2-2）。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={3}>
                    <p>ボルスク＝ウラムの定理を述べよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="n \ge 1" /> とする。連続写像 <InlineMath math="f \colon S^n \to \mathbb{R}^n" /> に対して、<InlineMath math="f(x) = f(-x)" /> をみたす <InlineMath math="x \in S^n" /> が存在する（Theorem 6.3-1）。ここで <InlineMath math="S^n = \{x \in \mathbb{R}^{n+1} : |x| = 1\}" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="basic">
                <ExerciseProblem chapterId="6" number={4}>
                    <p><InlineMath math="T(7, 3)" /> の辺の本数 <InlineMath math="t(7, 3)" /> を求めよ。また、<InlineMath math="K_4" /> を含まない7頂点のグラフの辺の本数の最大値を答えよ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="\lfloor 7/3 \rfloor = 2" />、<InlineMath math="\lceil 7/3 \rceil = 3" /> で、組の大きさは <InlineMath math="3, 2, 2" /> である。辺は異なる組の間の2頂点の組なので、本数は次のとおりである。</p>
                        <BlockMath math="t(7, 3) = 3 \cdot 2 + 3 \cdot 2 + 2 \cdot 2 = 16" />
                        <p>トゥラーンの定理（Theorem 6.1-1）より、<InlineMath math="K_4 = K_{3+1}" /> を含まない7頂点のグラフの辺は <InlineMath math="16" /> 本以下で、<InlineMath math="T(7, 3)" /> で等号が成り立つ。よって最大値は <InlineMath math="\mathrm{ex}(7, K_4) = 16" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={5}>
                    <p>形 <InlineMath math="(3, 2)" /> の標準ヤング盤をすべて書き出し、<InlineMath math="f^{(3,2)}" /> を求めよ。</p>
                    <ExerciseSolution>
                        <p>行を縦線で区切って上から書く。<InlineMath math="1" /> は左上に決まる。<InlineMath math="2" /> は第1行の2番目か、第2行の1番目にある。</p>
                        <p className="mt-4">(a) <InlineMath math="2" /> が第1行の2番目のとき、第1行の3番目に <InlineMath math="3, 4, 5" /> のどれを置いても、残り2数を第2行に小さい順に置けば条件をみたす。第2行の2番目は第1行の2番目の <InlineMath math="2" /> より大きいからである。次の3個を得る。</p>
                        <BlockMath math="123|45, \quad 124|35, \quad 125|34" />
                        <p className="mt-4">(b) <InlineMath math="2" /> が第2行の1番目のとき、第1行の2番目を <InlineMath math="x" /> とすると、第2行の2番目は <InlineMath math="x" /> より大きい必要がある。<InlineMath math="x = 3" /> なら残り <InlineMath math="4, 5" /> をどちらに置いてもよく、<InlineMath math="x = 4" /> なら第1行の3番目が <InlineMath math="5" /> となり第2行の2番目が <InlineMath math="3 < 4" /> になって条件に反する。<InlineMath math="x = 5" /> なら第1行の3番目に置ける <InlineMath math="5" /> より大きい数がない。次の2個を得る。</p>
                        <BlockMath math="134|25, \quad 135|24" />
                        <p>よって <InlineMath math="f^{(3,2)} = 5" /> である。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={6}>
                    <p>置換 <InlineMath math="w = 2, 4, 1, 3" /> にロビンソン＝シェンステッド対応を適用し、挿入でできる盤 <InlineMath math="P(w)" /> と、各段階で新しくできた箱に段階の番号を書いた盤 <InlineMath math="Q(w)" /> を求めよ。また、<InlineMath math="P(w)" /> の第1行の長さが、<InlineMath math="w" /> の最長の増加部分列の長さと一致することを確かめよ。</p>
                    <ExerciseSolution>
                        <p>行挿入（Definition 6.2-4）を順に行う。行を縦線で区切って書く。</p>
                        <p className="mt-4">(1) <InlineMath math="2" /> を挿入：<InlineMath math="2" />。新しい箱は第1行の1番目。</p>
                        <p>(2) <InlineMath math="4" /> を挿入：<InlineMath math="4" /> は <InlineMath math="2" /> より大きいので右端に置き、<InlineMath math="24" />。新しい箱は第1行の2番目。</p>
                        <p>(3) <InlineMath math="1" /> を挿入：第1行で <InlineMath math="1" /> より大きい最小の数 <InlineMath math="2" /> を押し出し、<InlineMath math="2" /> を第2行に置く。<InlineMath math="14|2" />。新しい箱は第2行の1番目。</p>
                        <p>(4) <InlineMath math="3" /> を挿入：第1行で <InlineMath math="3" /> より大きい最小の数 <InlineMath math="4" /> を押し出し、<InlineMath math="4" /> は第2行の <InlineMath math="2" /> より大きいので右端に置く。<InlineMath math="13|24" />。新しい箱は第2行の2番目。</p>
                        <p className="mt-4">よって <InlineMath math="P(w) = 13|24" />、<InlineMath math="Q(w) = 12|34" /> である（Theorem 6.2-1）。<InlineMath math="P(w)" /> の第1行の長さは <InlineMath math="2" /> である。<InlineMath math="w" /> の長さ3の部分列は <InlineMath math="2,4,1" />、<InlineMath math="2,4,3" />、<InlineMath math="2,1,3" />、<InlineMath math="4,1,3" /> の4つで、どれも増加していない。一方 <InlineMath math="2, 4" /> は長さ2の増加部分列である。よって最長は <InlineMath math="2" /> で、シェンステッドの定理（Theorem 6.2-2）と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={7}>
                    <p>クネーザーグラフ <InlineMath math="KG(5, 2)" />（<InlineMath math="[5]" /> の2元部分集合を頂点とし、共通部分が空な2つを辺で結ぶグラフ）の3彩色を1つ与えよ。また、2彩色が存在しないことを示し、彩色数を求めよ。</p>
                    <ExerciseSolution>
                        <p>2元部分集合 <InlineMath math="S" /> に、<InlineMath math="1 \in S" /> なら色1、<InlineMath math="S" /> の最小の元が <InlineMath math="2" /> なら色2、<InlineMath math="S \subset \{3, 4, 5\}" /> なら色3を塗る。色1の2頂点はともに <InlineMath math="1" /> を含み、色2の2頂点はともに <InlineMath math="2" /> を含むので、共通部分が空でなく隣接しない。<InlineMath math="\{3, 4, 5\}" /> の2元部分集合どうしは、3元集合の中の2元集合なので必ず共通の元をもち、隣接しない。よって3彩色である（Proposition 6.3-1 の構成で <InlineMath math="n = 5" />、<InlineMath math="k = 2" /> とした場合）。</p>
                        <p className="mt-4">次の5頂点は、順に隣り合うものどうしの共通部分が空なので、長さ5の閉路をなす。</p>
                        <BlockMath math="\begin{aligned} &\{1,2\},\ \{3,4\},\ \{5,1\}, \\ &\{2,3\},\ \{4,5\} \end{aligned}" />
                        <p>2色で塗ると、閉路に沿って色が交互に入れ替わるので、5個目の頂点は1個目と同じ色になる。ところが5個目 <InlineMath math="\{4,5\}" /> と1個目 <InlineMath math="\{1,2\}" /> は隣接するので、2彩色は存在しない。よって <InlineMath math="\chi(KG(5, 2)) = 3" /> である。これはロヴァースの定理（Theorem 6.3-2）の値 <InlineMath math="5 - 4 + 2 = 3" /> と一致する。</p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>

            <ExerciseCategory type="advanced">
                <ExerciseProblem chapterId="6" number={8}>
                    <p><InlineMath math="G" /> を三角形を含まない <InlineMath math="n" /> 頂点のグラフとする。隣接する2頂点 <InlineMath math="u, v" /> について、次数の和は <InlineMath math="n" /> 以下であることを示せ。</p>
                    <ExerciseSolution>
                        <p><InlineMath math="u" /> に隣接する頂点の集合を <InlineMath math="N(u)" />、<InlineMath math="v" /> に隣接する頂点の集合を <InlineMath math="N(v)" /> とする。<InlineMath math="|N(u)|" /> と <InlineMath math="|N(v)|" /> は、それぞれ <InlineMath math="u" /> と <InlineMath math="v" /> の次数である。</p>
                        <p className="mt-4"><InlineMath math="w \in N(u) \cap N(v)" /> があるとすると、<InlineMath math="uv" />、<InlineMath math="uw" />、<InlineMath math="vw" /> がすべて辺なので、<InlineMath math="u, v, w" /> は三角形をなし、仮定に反する。よって <InlineMath math="N(u) \cap N(v) = \emptyset" /> である。</p>
                        <p className="mt-4"><InlineMath math="N(u)" /> と <InlineMath math="N(v)" /> は共通部分をもたない頂点集合の部分集合なので、和の法則（Proposition 1.1-1）より次を得る。</p>
                        <BlockMath math="\begin{aligned} \deg u + \deg v &= |N(u) \cup N(v)| \\ &\le n \end{aligned}" />
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={9}>
                    <p>変数 <InlineMath math="x_1, \ldots, x_m" />（<InlineMath math="m \ge 2" />）の基本対称多項式を <InlineMath math="e_1 = x_1 + \cdots + x_m" />、<InlineMath math="\displaystyle e_2 = \sum_{i<j}x_ix_j" />、冪和を <InlineMath math="p_2 = x_1^2 + \cdots + x_m^2" /> とする。次を示せ。</p>
                    <BlockMath math="p_2 = e_1^2 - 2e_2" />
                    <ExerciseSolution>
                        <p><InlineMath math="e_1^2" /> を展開すると、<InlineMath math="\displaystyle \sum_{i=1}^{m}\sum_{j=1}^{m}x_ix_j" /> である。項を <InlineMath math="i = j" />、<InlineMath math="i < j" />、<InlineMath math="i > j" /> に分ける。<InlineMath math="i = j" /> の項の和は <InlineMath math="p_2" />、<InlineMath math="i < j" /> の項の和は <InlineMath math="e_2" /> である。<InlineMath math="i > j" /> の項 <InlineMath math="x_ix_j" /> は、添字を入れ替えた <InlineMath math="i < j" /> の項 <InlineMath math="x_jx_i" /> と同じ値で、この対応は1対1なので、<InlineMath math="i > j" /> の項の和も <InlineMath math="e_2" /> に等しい。よって次を得る。</p>
                        <BlockMath math="e_1^2 = p_2 + 2e_2" />
                        <p>移項すれば主張を得る（記号は Definition 6.2-1）。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={10}>
                    <p>分割 <InlineMath math="\lambda" /> とその共役 <InlineMath math="\lambda'" />（ヤング図形を対角線で折り返した形）について、形 <InlineMath math="\lambda" /> の標準ヤング盤の個数 <InlineMath math="f^\lambda" /> と形 <InlineMath math="\lambda'" /> の標準ヤング盤の個数 <InlineMath math="f^{\lambda'}" /> は等しいことを示せ。</p>
                    <ExerciseSolution>
                        <p>ヤング図形の第 <InlineMath math="i" /> 行、第 <InlineMath math="j" /> 列の箱を <InlineMath math="(i, j)" /> と書く。<InlineMath math="(i, j)" /> が <InlineMath math="\lambda" /> の箱であるのは <InlineMath math="j \le \lambda_i" /> のときである。<InlineMath math="\lambda'_j" /> は <InlineMath math="\lambda_i \ge j" /> となる <InlineMath math="i" /> の個数なので（Definition 1.5-2）、<InlineMath math="(j, i)" /> が <InlineMath math="\lambda'" /> の箱であることと、<InlineMath math="(i, j)" /> が <InlineMath math="\lambda" /> の箱であることは同値である。</p>
                        <p className="mt-4">形 <InlineMath math="\lambda" /> の標準ヤング盤 <InlineMath math="T" /> に対して、<InlineMath math="T" /> の箱 <InlineMath math="(i, j)" /> の数を箱 <InlineMath math="(j, i)" /> に書いた盤を <InlineMath math="T^t" /> とする。<InlineMath math="T^t" /> は形 <InlineMath math="\lambda'" /> で、<InlineMath math="1, \ldots, n" /> を1回ずつ含む。<InlineMath math="T^t" /> の各行は <InlineMath math="T" /> の列、各列は <InlineMath math="T" /> の行なので、どちらも増加する。よって <InlineMath math="T^t" /> は形 <InlineMath math="\lambda'" /> の標準ヤング盤である。</p>
                        <p className="mt-4">同じ操作を形 <InlineMath math="\lambda'" /> の盤に行うと形 <InlineMath math="\lambda'' = \lambda" /> の盤ができ、<InlineMath math="(T^t)^t = T" /> である。よって <InlineMath math="T \mapsto T^t" /> は2つの集合の間の全単射で、<InlineMath math="f^\lambda = f^{\lambda'}" /> である。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>

                <ExerciseProblem chapterId="6" number={11}>
                    <p>球面 <InlineMath math="S^2" /> から平面 <InlineMath math="\mathbb{R}^2" /> への連続写像で、単射であるものは存在しないことを示せ。ただし、連続写像 <InlineMath math="f \colon S^n \to \mathbb{R}^n" /> に対して <InlineMath math="f(x) = f(-x)" /> をみたす <InlineMath math="x \in S^n" /> が存在することは用いてよい。（Theorem 6.3-1）</p>
                    <ExerciseSolution>
                        <p><InlineMath math="f \colon S^2 \to \mathbb{R}^2" /> を連続写像とする。ボルスク＝ウラムの定理（Theorem 6.3-1）で <InlineMath math="n = 2" /> とすると、<InlineMath math="f(x) = f(-x)" /> となる <InlineMath math="x \in S^2" /> がある。<InlineMath math="|x| = 1" /> なので <InlineMath math="x \ne 0" /> で、<InlineMath math="x \ne -x" /> である。よって異なる2点 <InlineMath math="x, -x" /> の像が等しく、<InlineMath math="f" /> は単射でない。</p>
                        <p className="text-right"><InlineMath math="\square" /></p>
                    </ExerciseSolution>
                </ExerciseProblem>
            </ExerciseCategory>
        </div>
    );
}
