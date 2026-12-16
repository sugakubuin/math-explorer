import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function GaussianEliminationInverse() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列のサイズが大きくなると、余因子行列を使った計算は非常に手間がかかります。
                そこで、Chapter 3 で学んだ「掃き出し法（Gaussian Elimination）」を使って、効率的に逆行列を求める方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 掃き出し法による逆行列の計算
            ────────────────────────────── */}
            <p className="leading-relaxed">この節では、第3章で身に付けた行基本変形を、逆行列の計算に応用します。行列式や余因子を1つも計算せずに答えが得られるのが特徴です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">掃き出し法による逆行列の計算</h2>

            {/* Proposition 5.3-1 */}
            <p className="leading-relaxed">逆行列を求めることは、<InlineMath math="A X = I" /> を満たす行列 <InlineMath math="X" /> を探すことです。これは、右辺だけが異なる <InlineMath math="n" /> 組の連立1次方程式を同時に解く作業にあたります。係数が共通なので、行基本変形を1回まとめて行えば済みます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 （掃き出し法の手順）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> の右側に単位行列 <InlineMath math="I" /> を並べた
                    <InlineMath math="n \times 2n" /> の拡大行列 <InlineMath math="[A | I]" /> を作る。
                </p>
                <p className="mt-2">
                    この拡大行列に行基本変形を行い、左側の <InlineMath math="A" /> を単位行列 <InlineMath math="I" /> に変形する。
                </p>
                <BlockMath math="[A \mid I] \longrightarrow [I \mid B]" />
                <p>
                    このように変形できることは <InlineMath math="A" /> が正則であることと同値であり、そのとき右側に現れた行列 <InlineMath math="B" /> が逆行列 <InlineMath math="A^{-1}" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">手順の形は単純ですが、なぜこれで逆行列が現れるのかは、確かめておく価値があります。鍵になるのは、行に対する操作を行列の積として見直す視点です。</p>

            <ContentBox type="proof" title="Proof">
                <p>
                    <strong>行基本変形は左からの積.</strong> 1つの行基本変形を単位行列 <InlineMath math="I_n" /> に行って得られる行列を <InlineMath math="E" /> とする。
                    行基本変形は、新しい第 <InlineMath math="i" /> 行を「もとの行の決まった一次結合」にする操作で、その係数は変形の種類だけで決まる。
                    <InlineMath math="E" /> の第 <InlineMath math="i" /> 行はその係数を並べたものであり、積の定義より <InlineMath math="EM" /> の第 <InlineMath math="i" /> 行は <InlineMath math="M" /> の行の同じ一次結合である。
                    よって、<InlineMath math="n" /> 行の任意の行列 <InlineMath math="M" /> に同じ変形を行った結果は <InlineMath math="EM" /> に等しい。
                    さらに、逆の変形（Proposition 3.2-1 の証明で述べたもの）に対応する行列を <InlineMath math="E'" /> とすると、<InlineMath math="E'E = EE' = I" /> なので、<InlineMath math="E" /> は正則である。
                </p>
                <p>
                    <strong>手順が成功するとき.</strong> 変形を順に <InlineMath math="E_1, \ldots, E_k" /> として、<InlineMath math="P = E_k \cdots E_1" /> とおく。
                    積を列のブロックごとに計算すると <InlineMath math="P[A \mid I] = [PA \mid P]" /> なので、<InlineMath math="[I \mid B]" /> になったなら <InlineMath math="PA = I" />、<InlineMath math="P = B" /> である。
                    <InlineMath math="P" /> は正則行列の積なので正則であり（逆行列は <InlineMath math="E_1^{-1} \cdots E_k^{-1}" />）、<InlineMath math="PA = I" /> の両辺に左から <InlineMath math="P^{-1}" /> を掛けると <InlineMath math="A = P^{-1}" />、よって <InlineMath math="AP = I" /> も成り立つ。
                    したがって <InlineMath math="A" /> は正則で、<InlineMath math="A^{-1} = P = B" /> である。
                </p>
                <p>
                    <strong>正則なら成功すること.</strong> <InlineMath math="A" /> が正則なら Theorem 5.1-2 より <InlineMath math="|A| \neq 0" /> である。
                    Theorem 4.6-1 の証明で見たとおり、このとき <InlineMath math="A" /> の簡約行階段形 <InlineMath math="R" /> は零行をもたず、<InlineMath math="n" /> 個の主成分がすべて別の列にあるので <InlineMath math="R = I" /> である。
                    <InlineMath math="[A \mid I]" /> に同じ変形を行えば、左側が <InlineMath math="I" /> になる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の副産物として、正方行列では <InlineMath math="PA = I" /> だけから <InlineMath math="AP = I" /> も従うことがわかりました。§5.1 で予告したとおり、正方行列の逆行列を確かめるには、片側の積だけを計算すれば十分です。</p>
            <p className="leading-relaxed">この事実は、掃き出し法で現れた <InlineMath math="P" /> に限らず、任意の正方行列 <InlineMath math="X" /> について成り立ちます。<InlineMath math="XA = I" /> とすると、<InlineMath math="|X||A| = 1" /> です（Theorem 4.5-4）。よって <InlineMath math="|A| \neq 0" /> で、<InlineMath math="A" /> は正則です（Theorem 5.1-2）。両辺に右から <InlineMath math="A^{-1}" /> を掛けると <InlineMath math="X = A^{-1}" /> で、<InlineMath math="AX = I" /> も成り立ちます。<InlineMath math="AX = I" /> から出発する場合も、同様に <InlineMath math="|A||X| = 1" /> から <InlineMath math="A" /> が正則になり、<InlineMath math="X = A^{-1}" /> が従います。</p>

            {/* Example 5.3-1 */}
            <p className="leading-relaxed">左半分が単位行列になった時点で、右半分に現れるのが求める逆行列です。途中で左半分に零行が現れた場合は、<InlineMath math="A" /> は正則でないとわかります。判定と計算が同じ手順で行えることも、この方法の利点です。</p>

            <ContentBox type="example" title="Example 5.3-1">
                <p>次の行列の逆行列を掃き出し法で求めよ。</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    拡大行列 <InlineMath math="[A | I]" /> を作り、行基本変形を行う。
                </p>
                <BlockMath math="
                    \left[ \begin{array}{ccc|ccc}
                    1 & 2 & 3 & 1 & 0 & 0 \\
                    2 & 5 & 3 & 0 & 1 & 0 \\
                    1 & 0 & 8 & 0 & 0 & 1
                    \end{array} \right]
                " />
                <p>
                    第2行 <InlineMath math="- 2 \times" /> 第1行、第3行 <InlineMath math="- 1 \times" /> 第1行：
                </p>
                <BlockMath math="
                    \xrightarrow{}
                    \left[ \begin{array}{ccc|ccc}
                    1 & 2 & 3 & 1 & 0 & 0 \\
                    0 & 1 & -3 & -2 & 1 & 0 \\
                    0 & -2 & 5 & -1 & 0 & 1
                    \end{array} \right]
                " />
                <p>
                    第3行 <InlineMath math="+ 2 \times" /> 第2行：
                </p>
                <BlockMath math="
                    \xrightarrow{}
                    \left[ \begin{array}{ccc|ccc}
                    1 & 2 & 3 & 1 & 0 & 0 \\
                    0 & 1 & -3 & -2 & 1 & 0 \\
                    0 & 0 & -1 & -5 & 2 & 1
                    \end{array} \right]
                " />
                <p>
                    第3行を <InlineMath math="-1" /> 倍し、第2行 <InlineMath math="+ 3 \times" /> 第3行、第1行 <InlineMath math="- 3 \times" /> 第3行：
                    （第3行は <InlineMath math="(0, 0, 1 \mid 5, -2, -1)" /> になる）
                </p>
                <BlockMath math="
                    \xrightarrow{}
                    \left[ \begin{array}{ccc|ccc}
                    1 & 2 & 0 & -14 & 6 & 3 \\
                    0 & 1 & 0 & 13 & -5 & -3 \\
                    0 & 0 & 1 & 5 & -2 & -1
                    \end{array} \right]
                " />
                <p>
                    第1行 <InlineMath math="- 2 \times" /> 第2行：
                </p>
                <BlockMath math="
                    \xrightarrow{}
                    \left[ \begin{array}{ccc|ccc}
                    1 & 0 & 0 & -40 & 16 & 9 \\
                    0 & 1 & 0 & 13 & -5 & -3 \\
                    0 & 0 & 1 & 5 & -2 & -1
                    \end{array} \right]
                " />
                <p>
                    左側が単位行列になったので、右側が逆行列である。
                </p>
                <BlockMath math="A^{-1} = \begin{pmatrix} -40 & 16 & 9 \\ 13 & -5 & -3 \\ 5 & -2 & -1 \end{pmatrix}" />
                <p>
                    検算として、<InlineMath math="A" /> の第1行と <InlineMath math="A^{-1}" /> の第1列の内積を計算すると <InlineMath math="-40 + 26 + 15 = 1" />、第1行と第2列の内積は <InlineMath math="16 - 10 - 6 = 0" /> であり、単位行列の成分と合っている。
                </p>
            </ContentBox>

            <p className="leading-relaxed">掃き出し法は、次数が大きくなっても計算量が緩やかにしか増えません。そのため、数値を扱う実際の場面では、この考え方を基礎にした方法が使われています。</p>

            <ContentBox type="remark" title="逆行列が存在しないときの見分け方">
                <p>
                    もし変形の途中で左側の行列のある行がすべて0になってしまい、単位行列にできない場合は、
                    もとの行列 <InlineMath math="A" /> は正則ではない（逆行列を持たない）ことを意味します。
                    その時点の左側を <InlineMath math="PA" /> と書くと、零行があるので <InlineMath math="|PA| = 0" />（Proposition 4.5-1 (3)）ですが、<InlineMath math="|P| \neq 0" /> なので <InlineMath math="|A| = 0" /> だからです。
                    たとえば <InlineMath math="\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}" /> では、第2行から第1行の2倍を引くと左側の第2行が <InlineMath math="(0, 0)" /> になります。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">逆行列の求め方を2通り学びました。2次なら公式、3次以上の数値計算なら掃き出し法が適しています。どちらの方法でも、最後に <InlineMath math="A" /> との積が単位行列になることを確かめると、計算の誤りを防げます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="[A|I] \to [I|A^{-1}]" /> の変形で逆行列が求まる。</li>
                    <li>余因子行列よりも計算量が少なく、手計算でもミスが起きにくい。</li>
                    <li>単位行列に変形できない場合は、逆行列が存在しない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
