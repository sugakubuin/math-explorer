import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4152 } from '../figures/Figures';

export default function Content4_15_1_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">部分表現が見つかったとき、表現全体は、その部分表現と別の部分表現の直和に分かれるでしょうか。一般の線形作用素では、不変部分空間の補空間が不変に取れるとは限りません。ところが有限群の表現では、必ず取れます。鍵となるのは、群のすべての元について足し合わせて平均をとる、という簡単な操作です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変内積と平均化</h2>

            <p className="leading-relaxed">直交補空間を使えば補空間が作れます。問題は、群の作用が内積を保たないかもしれないことです。そこで、内積の方を群に合わせて作り直します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (不変内積の存在)">
                <p><InlineMath math="V" /> を <InlineMath math="G" /> の表現とする。<InlineMath math="V" /> 上の内積 <InlineMath math="\langle \cdot, \cdot \rangle" /> で、すべての <InlineMath math="g \in G" /> と <InlineMath math="v, w \in V" /> に対して</p>
                <BlockMath math="\langle gv, gw \rangle = \langle v, w \rangle" />
                <p className="mt-2">が成り立つものが存在する。この内積に関して、各 <InlineMath math="\rho(g)" /> はユニタリである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="V" /> の内積 <InlineMath math="(\cdot, \cdot)" /> を1つ取り</p>
                <BlockMath math="\langle v, w \rangle = \frac{1}{|G|} \sum_{x \in G} (xv, xw)" />
                <p className="mt-2">と定める。これは内積である。実際、<InlineMath math="v \neq 0" /> なら各項 <InlineMath math="(xv, xv)" /> は正である。<InlineMath math="x" /> が <InlineMath math="G" /> 全体を動くと <InlineMath math="xg" /> も <InlineMath math="G" /> 全体を1回ずつ動くので、<InlineMath math="\langle gv, gw \rangle = \langle v, w \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この「群全体にわたって平均する」という操作は、表現論で繰り返し使う基本的な道具です。和が有限だから意味をもつことに注意してください。</p>

            <ContentBox type="example" title="Example 1.3-1 (不変内積の計算)">
                <p>位数 <InlineMath math="2" /> の群の生成元を <InlineMath math="\displaystyle A = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}" /> に移す表現を考える。標準内積を平均した不変内積のグラム行列は</p>
                <BlockMath math="\frac{1}{2} (I + A^{*} A) = \begin{pmatrix} 1 & 1/2 \\ 1/2 & 3/2 \end{pmatrix}" />
                <p className="mt-2">である。固有ベクトル <InlineMath math="(1, 0)" /> と <InlineMath math="(1, -2)" /> は、標準内積では直交しないが、この内積では直交する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マシュケの定理と完全可約性</h2>

            <p className="leading-relaxed">不変な内積があれば、不変部分空間の直交補空間も不変になります。これがマシュケの定理の内容です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (マシュケの定理)">
                <p><InlineMath math="V" /> を <InlineMath math="G" /> の表現、<InlineMath math="W" /> を不変部分空間とする。このとき不変部分空間 <InlineMath math="U" /> が存在して</p>
                <BlockMath math="V = W \oplus U" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 の不変内積に関する直交補空間を <InlineMath math="U = W^{\perp}" /> とすると、<InlineMath math="V = W \oplus U" /> である。<InlineMath math="u \in U" />、<InlineMath math="w \in W" />、<InlineMath math="g \in G" /> に対して、<InlineMath math="g^{-1} w \in W" /> だから</p>
                <BlockMath math="\langle gu, w \rangle = \langle u, g^{-1} w \rangle = 0" />
                <p className="mt-2">となる。よって <InlineMath math="gu \in U" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、補空間が存在することだけでなく、作り方も与えています。前の節の置換表現では、次のようになります。</p>

            <ContentBox type="example" title="Example 1.3-2 (置換表現の分解)">
                <p><InlineMath math="S_3" /> の置換表現では、標準内積がすでに不変である。<InlineMath math="L = \mathbb{C}(1, 1, 1)" /> の直交補空間は、座標の和が <InlineMath math="0" /> の部分空間 <InlineMath math="W" /> であり</p>
                <BlockMath math="\mathbb{C}^3 = L \oplus W" />
                <p className="mt-2">となる。<InlineMath math="W" /> は既約だから、これは既約表現への分解である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>3次の置換表現の分解。直線は座標がすべて等しい向き、平面は座標の和が0の部分である。</>}>
                <Fig4152 />
            </Figure>

            <p className="leading-relaxed">分解を繰り返すと、次数は下がっていくので、有限回で既約な成分に行き着きます。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (完全可約性)">
                <p><InlineMath math="G" /> の <InlineMath math="0" /> でない表現は、既約な部分表現の直和に分解する。この性質を<b>完全可約性</b>（complete reducibility）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim V" /> に関する帰納法で示す。<InlineMath math="V" /> が既約ならば主張は明らかに成り立つ。既約でなければ、<InlineMath math="0" /> でも <InlineMath math="V" /> でもない不変部分空間 <InlineMath math="W" /> があり、Theorem 1.3-1 により <InlineMath math="V = W \oplus U" /> となる。<InlineMath math="W" /> と <InlineMath math="U" /> は次数がより小さいので、帰納法の仮定でそれぞれ既約表現の直和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も小さい群で、この分解を確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (位数2の群の正則表現の分解)">
                <p><InlineMath math="C_2 = \{e, r\}" /> の正則表現の基底 <InlineMath math="e_e, e_r" /> に対し、<InlineMath math="r" /> は2つを入れ替える。<InlineMath math="e_e + e_r" /> の張る直線では <InlineMath math="r" /> は <InlineMath math="1" /> 倍、<InlineMath math="e_e - e_r" /> の張る直線では <InlineMath math="-1" /> 倍だから、正則表現は2つの異なる 1 次の表現の直和である。</p>
            </ContentBox>

            <p className="leading-relaxed">完全可約性により、表現を調べる問題は、次の2つに分かれます。既約表現をすべて見つけることと、与えられた表現に各既約表現が何回現れるかを数えることです。後者は、次の章の指標理論で解決します。</p>

            <p className="leading-relaxed">なお、群が有限であるという仮定は本質的です。整数の加法群 <InlineMath math="\mathbb{Z}" /> の表現 <InlineMath math="\displaystyle n \mapsto \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}" /> では、第1座標軸は不変ですが、不変な補空間はありません。平均をとるための有限和が使えないからです。</p>

            <ContentBox type="remark" title="係数体の標数">
                <p>マシュケの定理は、複素数体に限らず、体の標数が群の位数を割らなければ成り立ちます（3-9 環論 の Theorem 12.5-1）。証明には内積の代わりに、射影を群全体で平均する方法を使います。標数が位数を割る場合には定理は破れ、表現の様子は大きく変わります。これがモジュラー表現論の出発点です。</p>
            </ContentBox>

            <p className="leading-relaxed">平均化の操作は、内積のほかにも、不変な元や絡作用素を作るときに繰り返し現れます。群が有限であることの最も直接的な使い方です。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積を群全体で平均すると不変内積が得られ、表現はユニタリになる。</li>
                    <li>不変部分空間は、不変な直交補空間をもつ（マシュケの定理、Theorem 1.3-1）。</li>
                    <li>有限群の複素表現は、既約表現の直和に分解する。</li>
                    <li>無限群では、完全可約性は成り立つとは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
