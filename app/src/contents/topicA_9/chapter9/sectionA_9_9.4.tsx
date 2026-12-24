import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PolynomialComplexity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、短ステップ法が、中心路の近くにとどまりながら、双対ギャップを、反復のたびに <InlineMath math="1 - 0.4/\sqrt{n}" /> 倍にすることを示しました。この節では、これを、算法の計算量の保証にまとめます。必要なことは、3 つです。1 回の反復の費用、必要な反復の回数、そして、近似解から、厳密な最適解（頂点）を取り出す方法です。</p>

            <p className="leading-relaxed">この 3 つを合わせると、線形計画問題を、入力の大きさ <InlineMath math="L" /> の多項式の演算回数で解けることが、証明できます。Definition 2.5-2 で導入した多項式時間の算法で、単体法では、最悪の場合に、Theorem 2.5-1 のように指数関数的な時間がかかり得たのとは、対照的です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1 回の反復の費用</h2>

            <p className="leading-relaxed">主双対ニュートン方向は、<InlineMath math="3n + m" /> 個ほどの未知数をもつ連立 1 次方程式ですが、構造を使うと、<InlineMath math="m" /> 次の連立 1 次方程式に、帰着できます。この方程式の係数行列は、対称な正定値行列で、必ずただ 1 つの解をもちます。</p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (正規方程式)">
                <p><InlineMath math="A" /> の行が線形独立で、<InlineMath math="x, s > 0" /> ならば、主双対ニュートン方程式（右辺が一般の <InlineMath math="r_c" /> でもよい）は、ただ 1 つの解をもち、<InlineMath math="\Delta y" /> は、次の方程式の解である。</p>
                <BlockMath math="A X S^{-1} A^{\top} \Delta y = -A S^{-1} r_c" />
                <p>ここで、<InlineMath math="r_c" /> は第 3 式の右辺である。係数行列 <InlineMath math="A X S^{-1} A^{\top}" /> は、対称な正定値行列で、<InlineMath math="\Delta s = -A^{\top} \Delta y" />、<InlineMath math="\Delta x = S^{-1} (r_c - X \Delta s)" /> で、残りが求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D^2 = X S^{-1}" /> は、対角成分が正の対角行列である。<InlineMath math="A^{\top} v = 0" /> ならば、<InlineMath math="v = 0" /> なので、<InlineMath math="v \ne 0" /> のとき、<InlineMath math="v^{\top} A D^2 A^{\top} v = \|D A^{\top} v\|^2 > 0" /> である。よって、係数行列は正定値で、可逆である。</p>
                <p className="mt-2">第 2 式から <InlineMath math="\Delta s = -A^{\top} \Delta y" /> で、第 3 式から <InlineMath math="\Delta x = S^{-1} (r_c - X \Delta s) = S^{-1} r_c + D^2 A^{\top} \Delta y" /> である。これを第 1 式 <InlineMath math="A \Delta x = 0" /> に代入すると、正規方程式を得る。逆に、この方程式の解から、3 つ組を作ると、元の方程式を満たす。解の一意性は、<InlineMath math="\Delta y" /> の一意性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方程式を、具体的な数値で確かめます。</p>

            <ContentBox type="example" title="Example 9.4-1 (正規方程式の計算)">
                <p>Example 9.3-1 の点では、<InlineMath math="A = (1, 1)" /> で、<InlineMath math="A X S^{-1} A^{\top} = x_1/s_1 + x_2/s_2 \approx 0.1459 + 0.3820 = 0.5279" /> である。<InlineMath math="r_c = (-0.2828, -0.2828)" /> から、<InlineMath math="A S^{-1} r_c = -0.2828 \, (1/2.618 + 1/1.618) = -0.2828" /> で、<InlineMath math="\Delta y = 0.2828 / 0.5279 \approx 0.5358" /> である。これは、Example 9.3-1 の解に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">正規方程式の係数行列 <InlineMath math="A X S^{-1} A^{\top}" /> を作る費用は <InlineMath math="O(m^2 n)" />、コレスキー分解で解く費用は <InlineMath math="O(m^3)" /> です。<InlineMath math="m \le n" /> なので、1 回の反復の費用は、<InlineMath math="O(n^3)" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反復回数と計算量</h2>

            <p className="leading-relaxed">短ステップ法の反復回数は、Theorem 9.3-1 の割合 <InlineMath math="\sigma = 1 - 0.4/\sqrt{n}" /> から、計算できます。双対ギャップ <InlineMath math="x^{\top} s = n \bar{\mu}" /> が、目標の精度以下になるまでの回数です。</p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (短ステップ法の反復回数)">
                <p><InlineMath math="(x_0, y_0, s_0) \in \mathcal{N}(0.4)" /> から始めた短ステップ法は、<InlineMath math="\varepsilon > 0" /> に対し、次の <InlineMath math="k" /> で、<InlineMath math="c^{\top} x_k - p^{*} \le x_k^{\top} s_k \le \varepsilon" /> を満たす。</p>
                <BlockMath math="k \ge \frac{\sqrt{n}}{0.4} \ln \frac{n \bar{\mu}_0}{\varepsilon}" />
                <p>したがって、全体の演算回数は、<InlineMath math="O(\sqrt{n} \ln (n \bar{\mu}_0 / \varepsilon)) \times O(n^3) = O(n^{3.5} \ln (n \bar{\mu}_0 / \varepsilon))" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.3-1 を繰り返すと、<InlineMath math="\bar{\mu}_k = \sigma^k \bar{\mu}_0 \le e^{-0.4 k/\sqrt{n}} \bar{\mu}_0" /> である。<InlineMath math="k" /> が条件を満たすとき、<InlineMath math="x_k^{\top} s_k = n \bar{\mu}_k \le n \bar{\mu}_0 e^{-0.4 k/\sqrt{n}} \le \varepsilon" /> である。Theorem 9.2-2 の証明と同じく、実行可能な点では <InlineMath math="c^{\top} x - b^{\top} y = x^{\top} s" /> で、弱双対定理 <InlineMath math="b^{\top} y \le p^{*}" /> から、<InlineMath math="c^{\top} x_k - p^{*} \le x_k^{\top} s_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の反復回数が、変数の数 <InlineMath math="n" /> について、<InlineMath math="\sqrt{n}" /> でしか増えないことが、重要です。具体的な数値で、見積もります。</p>

            <ContentBox type="example" title="Example 9.4-2 (反復回数の見積り)">
                <p><InlineMath math="\bar{\mu}_0 = 1" />、<InlineMath math="\varepsilon = 10^{-8}" /> とする。<InlineMath math="n = 100" /> では、<InlineMath math="k \ge (10/0.4) \ln (10^{10}) \approx 25 \times 23.03 = 575.6" /> で、576 回である。<InlineMath math="n = 10^4" /> でも、<InlineMath math="k \ge (100/0.4) \ln (10^{12}) \approx 250 \times 27.63 \approx 6908" /> 回で、変数が 100 倍になっても、反復回数は約 12 倍にしかならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">厳密な最適解の取り出し</h2>

            <p className="leading-relaxed">内点法が出力するのは、最適値に近い、内部の点です。単体法のような、厳密な最適頂点を得るには、2 つのことが必要です。まず、整数データのとき、異なる頂点の目的関数の値は、一定の幅以上離れていること。次に、近い値をもつ内部の点から、値を悪くせずに、頂点へ移れることです。以下では、<InlineMath math="A, b, c" /> の成分は整数で、<InlineMath math="L" /> は、成分の絶対値に 1 を足した数の、2 を底とする対数の総和以上の整数とします。</p>

            <ContentBox type="proposition" title="Proposition 9.4-2 (頂点の目的関数の値の間隔)">
                <p>(P) の異なる 2 つの頂点の、目的関数の値が異なるならば、その差は <InlineMath math="2^{-2L}" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-1 により、頂点は基底実行可能解で、基底を <InlineMath math="B" /> とすると、<InlineMath math="x_B = A_B^{-1} b" /> である。クラメルの公式により、目的関数の値 <InlineMath math="c_B^{\top} A_B^{-1} b" /> は、整数 <InlineMath math="N" /> と <InlineMath math="D = \det A_B" /> を使って、<InlineMath math="N / D" /> と書ける。行列式の展開から、<InlineMath math="\displaystyle |D| \le \prod_{i, j} (1 + |a_{ij}|) \le 2^L" /> である。2 つの値 <InlineMath math="N_1 / D_1 \ne N_2 / D_2" /> について、<InlineMath math="|N_1 D_2 - N_2 D_1| \ge 1" /> なので、差は <InlineMath math="1 / |D_1 D_2| \ge 2^{-2L}" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、実行可能な点から、目的関数の値を悪くせずに、頂点に移る方法を示します。この操作を、純化といいます。</p>

            <ContentBox type="proposition" title="Proposition 9.4-3 (純化)">
                <p>(P) の実行可能領域が有界ならば、実行可能な任意の点 <InlineMath math="x" /> から、高々 <InlineMath math="n" /> 回の操作で、<InlineMath math="c^{\top} x' \le c^{\top} x" /> を満たす頂点 <InlineMath math="x'" /> に到達できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J = \{ j \mid x_j > 0 \}" /> とする。列 <InlineMath math="\{ a_j \}_{j \in J}" /> が線形独立ならば、Lemma 1.2-1 と Theorem 1.3-1 により、<InlineMath math="x" /> は頂点である。線形従属ならば、<InlineMath math="d \ne 0" />、<InlineMath math="d_j = 0 \ (j \notin J)" />、<InlineMath math="A d = 0" /> がある。<InlineMath math="d" /> を <InlineMath math="-d" /> に取り替えて、<InlineMath math="c^{\top} d \le 0" /> としてよい。</p>
                <p className="mt-2"><InlineMath math="d" /> に負の成分があるとき、<InlineMath math="\displaystyle t^{*} = \min_{d_j < 0} (-x_j / d_j)" /> として、<InlineMath math="x + t^{*} d" /> に進む。この点は実行可能で、目的関数の値は増えず、台が少なくとも 1 つ小さくなる。負の成分がないとき、<InlineMath math="d \ge 0" /> で、<InlineMath math="c^{\top} d < 0" /> ならば、<InlineMath math="x + t d" /> は、すべての <InlineMath math="t > 0" /> で実行可能で、実行可能領域が有界であることに反する。したがって、<InlineMath math="c^{\top} d = 0" /> で、<InlineMath math="-d" /> には負の成分があるので、<InlineMath math="-d" /> について同じ操作ができる。台は毎回小さくなるので、高々 <InlineMath math="n" /> 回で終わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">純化の操作を、1 つの例で確かめます。</p>

            <ContentBox type="example" title="Example 9.4-3 (純化の例)">
                <p>Example 9.1-2 の問題で、内部の点 <InlineMath math="x = (0.0901, 0.9099)" />（<InlineMath math="c^{\top} x = 0.0901" />）から始める。台は <InlineMath math="\{1, 2\}" /> で、列 <InlineMath math="(1), (1)" /> は線形従属である。<InlineMath math="d = (1, -1)" /> は <InlineMath math="A d = 0" /> を満たし、<InlineMath math="c^{\top} d = 1 > 0" /> なので、<InlineMath math="-d = (-1, 1)" /> を使う。<InlineMath math="t^{*} = 0.0901" /> で、<InlineMath math="x' = (0, 1)" /> となり、これは頂点で、目的関数の値は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上を合わせると、線形計画問題が、多項式時間で解けることを、証明できます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-2 (線形計画問題の多項式時間性)">
                <p>(P) の実行可能領域が有界で、成分が整数であるとする。<InlineMath math="\bar{\mu}_0 \le 2^{L}" /> を満たす <InlineMath math="\mathcal{N}(0.4)" /> の点から始めた短ステップ法を、<InlineMath math="k \ge (\sqrt{n}/0.4) \ln (n 2^{3L+1})" /> 回繰り返し、その結果を純化すると、(P) の最適な頂点が得られる。全体の演算回数は、<InlineMath math="O(n^{3.5} L)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.4-1 で <InlineMath math="\varepsilon = 2^{-2L-1}" /> ととると、<InlineMath math="\ln (n \bar{\mu}_0 / \varepsilon) \le \ln (n 2^{3L+1})" /> なので、<InlineMath math="c^{\top} x_k - p^{*} \le 2^{-2L-1}" /> を満たす。純化の後の頂点 <InlineMath math="x'" /> は、Proposition 9.4-3 により、<InlineMath math="p^{*} \le c^{\top} x' \le c^{\top} x_k \le p^{*} + 2^{-2L-1}" /> を満たす。<InlineMath math="p^{*}" /> は、ある頂点の値で（Corollary 1.3-1）、<InlineMath math="c^{\top} x'" /> も頂点の値なので、差は <InlineMath math="2^{-2L}" /> より小さく、Proposition 9.4-2 により、<InlineMath math="c^{\top} x' = p^{*}" /> である。演算回数は、反復の回数 <InlineMath math="O(\sqrt{n} (L + \ln n))" /> に、1 回の費用 <InlineMath math="O(n^3)" /> を掛けて、純化の費用 <InlineMath math="O(n^4)" /> を加えたもので、多項式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理の前提と、実用上の注意を、備考にまとめます。</p>

            <ContentBox type="remark" title="多項式時間性の前提と実際の計算量">
                <p>Theorem 9.4-2 には、2 つの前提が含まれています。1 つは、中心路の近傍の初期点が、必要な大きさ <InlineMath math="\bar{\mu}_0 \le 2^{L}" /> で、見つかることです。これは、人工変数を加えた、拡張した問題に対して、初期点を明示的に作る方法（同次自己双対埋め込みなど）で、実現できます。もう 1 つは、有限の桁数の計算でも、誤差が、反復を通じて、保たれることです。この点は、桁数を <InlineMath math="O(L)" /> にとれば、よいことが知られています。線形計画問題の多項式時間の算法としては、1979 年のハチヤンの楕円体法が最初でしたが、実際に速い算法は、1984 年のカーマーカーの内点法でした。実用の算法では、単体法も内点法も使われ、大規模で疎な問題では、内点法が有利なことが多くあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、内点法の反復回数と、1 回の費用を評価し、線形計画問題が多項式時間で解けることを示しました。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>主双対ニュートン方程式は、正定値な正規方程式に帰着し、1 回の費用は <InlineMath math="O(n^3)" /> である。</li>
                    <li>短ステップ法は、<InlineMath math="O(\sqrt{n} \ln (n \bar{\mu}_0/\varepsilon))" /> 回の反復で、双対ギャップを <InlineMath math="\varepsilon" /> 以下にする。</li>
                    <li>整数データでは、ギャップが <InlineMath math="2^{-2L}" /> 以下になれば、純化で最適頂点が得られ、全体で <InlineMath math="O(n^{3.5} L)" /> の演算で足りる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
