import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function CramersRule() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列式の応用の一つとして、連立1次方程式の解を「公式」として与えるクラメルの公式があります。
                歴史的にはガウスの消去法より前に発見されましたが、計算量が多いため実用計算には向きません。
                しかし、理論的な解析や文字式を含む方程式には非常に有用です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 クラメルの公式
            ────────────────────────────── */}
            <p className="leading-relaxed">未知数と式の個数が同じで、解がただ1つに定まる場合を考えます。このとき解は、係数と定数項から決まるはずです。その決まり方を明示します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">クラメルの公式</h2>

            {/* Theorem 4.6-1 */}
            <p className="leading-relaxed">ガウスの消去法は、具体的な数値の方程式を解くのに適した手順でした。一方で、解が係数にどう依存するかは見えにくい形をしています。行列式を使うと、解を係数の式として1つの公式にまとめることができます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 （クラメルの公式）">
                <p>
                    <InlineMath math="n" /> 元連立1次方程式 <InlineMath math="A\mathbf{x} = \mathbf{b}" /> において、
                    係数行列 <InlineMath math="A" /> の行列式が <InlineMath math="|A| \neq 0" /> ならば、解 <InlineMath math="\mathbf{x} = {}^t(x_1, \dots, x_n)" /> は一意に定まり、以下の式で与えられる。
                </p>
                <BlockMath math="x_j = \frac{|A_j|}{|A|} \quad (j=1, 2, \dots, n)" />
                <p>
                    ここで <InlineMath math="A_j" /> は、行列 <InlineMath math="A" /> の第 <InlineMath math="j" /> 列を定数項ベクトル <InlineMath math="\mathbf{b}" /> に置き換えた行列である。
                </p>
                <BlockMath math="A_j = [\mathbf{a}_1, \dots, \mathbf{a}_{j-1}, \mathbf{b}, \mathbf{a}_{j+1}, \dots, \mathbf{a}_n]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <strong>解の存在と一意性.</strong> <InlineMath math="A" /> を行基本変形で簡約行階段形 <InlineMath math="R" /> にする。
                    1回の行基本変形で行列式は、行の入れ替えなら <InlineMath math="-1" /> 倍、行の <InlineMath math="c" /> 倍（<InlineMath math="c \neq 0" />）なら <InlineMath math="c" /> 倍になり、第3種なら変わらない（Theorem 4.5-2、Proposition 4.5-1 (2)）。
                    どの場合も <InlineMath math="0" /> でない数が掛かるだけなので、<InlineMath math="|A| \neq 0" /> から <InlineMath math="|R| \neq 0" /> である。
                    Proposition 4.5-1 (3) より <InlineMath math="R" /> は零行をもたず、<InlineMath math="\mathrm{rank}(A) = n" /> である。
                    拡大係数行列 <InlineMath math="[A \mid \mathbf{b}]" /> は <InlineMath math="A" /> に1列を加えたものなので、その階数は <InlineMath math="\mathrm{rank}(A)" /> か <InlineMath math="\mathrm{rank}(A)+1" /> である（列を1本加えても、階数は高々1しか増えない）。一方で、<InlineMath math="n" /> 行なので階数は <InlineMath math="n" /> 以下である。
                    よって両者の階数はともに <InlineMath math="n" /> で、Theorem 3.4-1 より解はただ一つ存在する。
                </p>
                <p>
                    <strong>公式.</strong> 解を <InlineMath math="\mathbf{x}" /> とすると、<InlineMath math="A" /> の列を <InlineMath math="\mathbf{a}_1, \ldots, \mathbf{a}_n" /> として <InlineMath math="\mathbf{b} = x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n" /> と書ける。
                    行列式 <InlineMath math="|A_j| = |\mathbf{a}_1, \dots, \mathbf{b}, \dots, \mathbf{a}_n|" /> の <InlineMath math="\mathbf{b}" /> にこの式を代入し、列に関する多重線形性（Theorem 4.5-2）を使って展開する。
                    <InlineMath math="x_k\mathbf{a}_k" />（<InlineMath math="k \neq j" />）の項は第 <InlineMath math="j" /> 列と第 <InlineMath math="k" /> 列が等しいので、Proposition 4.5-1 (1) より <InlineMath math="0" /> になり、<InlineMath math="x_j\mathbf{a}_j" /> の項だけが残る。
                    よって <InlineMath math="|A_j| = x_j |A|" /> となり、<InlineMath math="|A| \neq 0" /> より <InlineMath math="x_j = \frac{|A_j|}{|A|}" /> が得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明では、定数項のベクトルを係数行列の列の一次結合として書き直し、行列式の列に関する多重線形性と交代性を使います。余分な項は、同じ列が2回現れて消えます。</p>

            {/* Example 4.6-1 */}
            <p className="leading-relaxed">公式の形は単純です。第 <InlineMath math="i" /> 成分を求めるには、係数行列の第 <InlineMath math="i" /> 列を定数項のベクトルに置き換えた行列式を、もとの行列式で割ります。分母は全成分に共通なので、一度だけ計算すれば済みます。</p>

            <ContentBox type="example" title="Example 4.6-1 （クラメルの公式による解法）">
                <p>次の連立方程式をクラメルの公式を用いて解け。</p>
                <BlockMath math="\begin{cases} 2x + 3y = 7 \\ 5x - y = 9 \end{cases}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    まず係数行列 <InlineMath math="A" /> の行列式を計算する。
                </p>
                <BlockMath math="|A| = \begin{vmatrix} 2 & 3 \\ 5 & -1 \end{vmatrix} = 2(-1) - 3 \cdot 5 = -2 - 15 = -17" />
                <p>
                    次に、<InlineMath math="x" /> に対応する行列式 <InlineMath math="|A_1|" /> を計算する（第1列を定数項 <InlineMath math="\begin{pmatrix} 7 \\ 9 \end{pmatrix}" /> に置き換える）。
                </p>
                <BlockMath math="|A_1| = \begin{vmatrix} 7 & 3 \\ 9 & -1 \end{vmatrix} = 7(-1) - 3 \cdot 9 = -7 - 27 = -34" />
                <p>
                    次に、<InlineMath math="y" /> に対応する行列式 <InlineMath math="|A_2|" /> を計算する（第2列を定数項に置き換える）。
                </p>
                <BlockMath math="|A_2| = \begin{vmatrix} 2 & 7 \\ 5 & 9 \end{vmatrix} = 2 \cdot 9 - 7 \cdot 5 = 18 - 35 = -17" />
                <p>
                    よって、
                </p>
                <BlockMath math="\begin{aligned} x &= \frac{|A_1|}{|A|} = \frac{-34}{-17} = 2, \\ y &= \frac{|A_2|}{|A|} = \frac{-17}{-17} = 1 \end{aligned}" />
                <p>
                    解は <InlineMath math="(x, y) = (2, 1)" />。
                </p>
            </ContentBox>

            <p className="leading-relaxed">クラメルの公式が使えるのは、式の本数と未知数の個数が等しく、係数行列の行列式が <InlineMath math="0" /> でない場合に限られます。それ以外の場合は、解がないか無数にあるので、前章の階数による判定に戻って調べます。</p>

            <ContentBox type="remark" title="計算量の比較">
                <p>
                    <InlineMath math="n" /> 変数の連立方程式を解くとき、ガウスの消去法で必要な掛け算・割り算の回数は、およそ <InlineMath math="n^3" /> に比例する程度です。
                    このように「<InlineMath math="n" /> を大きくしたとき、定数倍を除いて <InlineMath math="n^3" /> 程度で抑えられる」ことを <InlineMath math="O(n^3)" /> と書き、オーダー <InlineMath math="n^3" /> と読みます（<InlineMath math="O" /> はランダウの記号と呼ばれます）。
                    一方、クラメルの公式では <InlineMath math="(n+1)" /> 個の行列式が必要で、それぞれを置換の和（Theorem 4.4-1）のとおりに計算すると <InlineMath math="n!" /> 個の積が現れるので、計算量は <InlineMath math="n" /> とともに爆発的に増えます。
                    そのため、数値計算ではガウスの消去法（やそれを整理した LU 分解）が使われます。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">この公式の価値は、計算の速さではなく理論的な見通しにあります。解が係数の有理式で表されること、係数を少し変えても行列式が <InlineMath math="0" /> でない限り解が連続的に変化することが、式の形から直ちに読み取れます。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>クラメルの公式</strong>: 解を行列式の比で表す公式。</li>
                    <li><InlineMath math="|A| \neq 0" /> のときに限り使える（一意解の場合）。</li>
                    <li>手計算は <InlineMath math="2 \times 2, 3 \times 3" /> くらいまで。大きな系では非効率。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
