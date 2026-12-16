import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function GaussianElimination() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                前節で学んだ「行基本変形」を使って、与えられた連立方程式の拡大係数行列を「簡約行階段形」に変形し、
                そこから解を読み取るアルゴリズムを<strong>ガウスの消去法</strong>（Gaussian elimination）または<strong>掃き出し法</strong>といいます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ガウスの消去法のアルゴリズム
            ────────────────────────────── */}
            <p className="leading-relaxed">加減法を手当たり次第に使っても解けますが、式が増えると、何をどこまで消去したかがわからなくなりがちです。順序を決めておくことで、誰が計算しても同じ結果にたどり着けるようになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウスの消去法のアルゴリズム</h2>

            <p className="leading-relaxed">行基本変形と階段形という道具がそろったので、解法を手順としてまとめます。手順は大きく2段階です。まず左の列から順に、主成分の下を <InlineMath math="0" /> にしていきます。次に右の列から順に、主成分の上を <InlineMath math="0" /> にします。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 （ガウスの消去法）">
                <ol className="list-decimal list-inside space-y-2">
                    <li>
                        <strong>拡大係数行列を作る</strong>: 与えられた連立方程式から行列 <InlineMath math="[A \mid \mathbf{b}]" /> を作る。
                    </li>
                    <li>
                        <strong>前進消去（Forward Elimination）</strong>:
                        <ul className="list-disc list-inside ml-4 mt-1">
                            <li>1列目から順に見ていく。</li>
                            <li>0でない成分を持つ行を選び、一番上に持ってくる（行の入れ替え）。</li>
                            <li>その成分（主成分）を使って、それより下の行の成分をすべて0にする（<InlineMath math="R_i - c R_1" />）。</li>
                            <li>次の列・次の行へ進み、同様の操作を繰り返して<strong>行階段形</strong>にする。</li>
                        </ul>
                    </li>
                    <li>
                        <strong>後退代入（Backward Substitution）</strong>:
                        <ul className="list-disc list-inside ml-4 mt-1">
                            <li>一番下の行から順に見ていく。</li>
                            <li>主成分を1にする（定数倍）。</li>
                            <li>その主成分を使って、それより上の行の成分をすべて0にする。</li>
                            <li>これを繰り返して<strong>簡約行階段形</strong>にする。</li>
                        </ul>
                    </li>
                    <li>
                        <strong>解の読み取り</strong>: 変形後の行列から、対応する方程式を書き下して解を得る。
                    </li>
                </ol>
                <p className="mt-2">
                    この手順は有限回の行基本変形で終わり、拡大係数行列を簡約行階段形に変える。さらに、手順 4 で書き下した方程式の解集合は、もとの連立方程式の解集合と一致する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    手順 2 では、各列について主成分の下の成分を <InlineMath math="0" /> にする操作を高々 <InlineMath math="m" /> 回行い、列は高々 <InlineMath math="n + 1" /> 本なので、有限回で終わる。手順 3 も同様である。
                    手順 2・3 が行階段形を経て簡約行階段形を与えることは、Theorem 3.2-1 の存在の証明で述べた操作と同じである。
                    また、使った操作はすべて行基本変形なので、Proposition 3.2-1 より、各段階の拡大係数行列が表す連立方程式の解集合はもとのものと変わらない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正しさが保証されたので、あとは最後の形から解をどう読むかです。簡約行階段形は、未知数を「主成分の列の未知数」と「それ以外の未知数」に分けて見ると、読み取り方がはっきりします。
            </p>

            <ContentBox type="remark" title="簡約行階段形からの解の読み取り">
                <p>
                    簡約行階段形では、主成分を含む列に対応する未知数は、自分の行にだけ、係数 <InlineMath math="1" /> で現れます。
                    そのため、各行の式を「主成分の未知数 = 定数 − （主成分を含まない列の未知数の1次式）」と書き直せます。
                    主成分を含まない列の未知数は好きな値に選べるので<strong>自由変数</strong>と呼ばれ、それを決めると残りの未知数がただ一つに決まります。
                    ただし、係数部分がすべて <InlineMath math="0" /> で右端だけが <InlineMath math="0" /> でない行が現れたら、その行は <InlineMath math="0 = (\text{0 でない数})" /> を表すので、解はありません。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* Example 3.3-1 */}
            <p className="leading-relaxed">この手順のよいところは、途中で判断に迷う箇所がほとんどないことです。式の形を見て工夫する必要はなく、同じ作業を繰り返せば必ず終わります。そのため、計算機で大きな方程式を解くときの基礎にもなっています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">計算例</h2>

            <ContentBox type="example" title="Example 3.3-1">
                <p>次の連立方程式をガウスの消去法で解け。</p>
                <BlockMath math="\begin{cases} x + 2y + z = 3 \\ 2x + 5y - z = -4 \\ 3x - 2y - z = 5 \end{cases}" />
                <p className="font-bold mt-4">解．</p>
                <p>拡大係数行列を作る。</p>
                <BlockMath math="\begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 5 & -1 & -4 \\ 3 & -2 & -1 & 5 \end{pmatrix}" />

                <p className="mt-4"><strong>Step 1: 1列目の消去</strong></p>
                <p>
                    1行目の <InlineMath math="x" /> の係数「1」を使って、2行目と3行目の <InlineMath math="x" /> を消す。
                    <br />
                    <InlineMath math="R_2 \leftarrow R_2 - 2R_1" />
                    <br />
                    <InlineMath math="R_3 \leftarrow R_3 - 3R_1" />
                </p>
                <BlockMath math="\xrightarrow{R_2-2R_1, R_3-3R_1} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & -8 & -4 & -4 \end{pmatrix}" />

                <p className="mt-4"><strong>Step 2: 2列目の消去</strong></p>
                <p>
                    2行目の <InlineMath math="y" /> の係数「1」を使って、3行目の <InlineMath math="y" /> を消す。
                    <br />
                    <InlineMath math="R_3 \leftarrow R_3 + 8R_2" />
                </p>
                <BlockMath math="\xrightarrow{R_3+8R_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & 0 & -28 & -84 \end{pmatrix}" />

                <p className="mt-4"><strong>Step 3: 簡約化（後退代入）</strong></p>
                <p>
                    3行目を <InlineMath math="-28" /> で割って <InlineMath math="z" /> の係数を1にする。
                    <br />
                    <InlineMath math="R_3 \leftarrow -\frac{1}{28}R_3" />
                </p>
                <BlockMath math="\xrightarrow{-\frac{1}{28}R_3} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 1 & -3 & -10 \\ 0 & 0 & 1 & 3 \end{pmatrix}" />
                <p>
                    この時点で <InlineMath math="z = 3" /> が確定。
                    これを使って上の行の <InlineMath math="z" /> を消す。
                    <br />
                    <InlineMath math="R_2 \leftarrow R_2 + 3R_3" />
                    <br />
                    <InlineMath math="R_1 \leftarrow R_1 - 1R_3" />
                </p>
                <BlockMath math="\xrightarrow{R_2+3R_3, R_1-R_3} \begin{pmatrix} 1 & 2 & 0 & 0 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 3 \end{pmatrix}" />
                <p>
                    最後に2行目の <InlineMath math="y" /> を使って1行目の <InlineMath math="y" /> を消す。
                    <br />
                    <InlineMath math="R_1 \leftarrow R_1 - 2R_2" />
                </p>
                <BlockMath math="\xrightarrow{R_1-2R_2} \begin{pmatrix} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 3 \end{pmatrix}" />

                <p className="mt-4">
                    これより、<InlineMath math="x=2, y=-1, z=3" /> が得られる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">計算の途中で、ある列の注目する位置が <InlineMath math="0" /> になった場合は、下の行と入れ替えます。下の行もすべて <InlineMath math="0" /> であれば、その列は飛ばして右の列へ進みます。飛ばされた列に対応する未知数は、自由に値を選べるものになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">ガウスの消去法を使えば、解がある場合には、その全体を書き下すことができます。ただし、解がそもそも存在するかどうかは、計算を進めて初めてわかります。次節では、階数という数を使って、解の有無と個数を判定する方法をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>前進消去</strong>: 上から下へ、階段を作るイメージで係数を消していく。</li>
                    <li><strong>後退代入</strong>: 下から上へ、値を確定させて代入していく。</li>
                    <li><strong>簡約行階段形</strong>: 最終形。ここから解が一目でわかる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
