import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1aa } from '../figures/Figures';

export default function KuratowskiTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="K_5" /> や <InlineMath math="K_{3,3}" /> を含むグラフは平面的ではありません。部分グラフが描けなければ、全体も描けないからです。</p>

            <p className="leading-relaxed">さらに、これらの辺の途中に頂点をいくつか置いて長くしても、描けないことに変わりはありません。驚くべきことに、平面に描けない理由は、これですべてです。</p>

            <p className="leading-relaxed">この節では、この定理を正確に述べ、使い方を確認します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">細分</h2>

            <p className="leading-relaxed">辺の途中に頂点を挿入する操作に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (細分)">
                <p>辺 <InlineMath math="uv" /> を除き、新しい頂点 <InlineMath math="w" /> と辺 <InlineMath math="uw" />、<InlineMath math="wv" /> を加える操作を辺の<b>細分</b>という。この操作を何回か（<InlineMath math="0" /> 回でもよい）行って得られるグラフを、元のグラフの<b>細分</b>（subdivision）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (辺を長くしたグラフ)">
                <p><InlineMath math="K_4" /> の辺 <InlineMath math="12" /> に頂点 <InlineMath math="5" /> を挿入すると、辺 <InlineMath math="15" />、<InlineMath math="52" /> を持つ5頂点のグラフになる。元の <InlineMath math="K_4" /> の平面埋め込みで辺 <InlineMath math="12" /> の途中に点を置けば、その埋め込みになる。</p>
            </ContentBox>

            <p className="leading-relaxed">逆に、細分した辺の折れ線は、そのまま元の辺の折れ線とみなせます。したがって、グラフが平面的であることと、その細分が平面的であることは同値です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クラトフスキーの定理</h2>

            <p className="leading-relaxed">定理は、次の同値を主張します。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (クラトフスキーの定理)">
                <p>グラフ <InlineMath math="G" /> が平面的であることと、<InlineMath math="G" /> が <InlineMath math="K_5" /> の細分も <InlineMath math="K_{3,3}" /> の細分も部分グラフとして含まないことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。<InlineMath math="G" /> が平面的なら、部分グラフも平面的である。<InlineMath math="G" /> が <InlineMath math="K_5" /> か <InlineMath math="K_{3,3}" /> の細分を含むと、その細分が平面的になり、細分の前の <InlineMath math="K_5" /> か <InlineMath math="K_{3,3}" /> も平面的になる。これは前節の系に反する。</p>
                <p className="mt-2">十分性は長い議論になるため、方針のみを述べる。反例のうち辺が最も少ないものをとると、そのグラフは3連結でなければならない。3連結なグラフには、縮約しても3連結であり続ける辺があることを示し、縮約したグラフの埋め込みから元の埋め込みを作る。作れないときには、必ず <InlineMath math="K_5" /> か <InlineMath math="K_{3,3}" /> の細分が現れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の価値は、「描けない」ことの短い証拠を与えるところにあります。平面的であることは埋め込みを描いて、そうでないことは細分を示して、相手に納得してもらえます。</p>

            <ContentBox type="example" title="Example 6.4-2 (ペテルセングラフの非平面性)">
                <p>ペテルセングラフを外側の5角形 <InlineMath math="u_0, \dots, u_4" /> と内側の星形 <InlineMath math="v_0, \dots, v_4" />（<InlineMath math="u_i u_{i+1}" />、<InlineMath math="u_i v_i" />、<InlineMath math="v_i v_{i+2}" /> が辺で、番号は <InlineMath math="5" /> を法とする）で表す。2つの部を <InlineMath math="\{u_0, u_2, v_3\}" /> と <InlineMath math="\{u_1, u_3, v_0\}" /> にとる。道は、<InlineMath math="u_0 u_1" />、<InlineMath math="u_0 u_4 u_3" />、<InlineMath math="u_0 v_0" />、<InlineMath math="u_2 u_1" />、<InlineMath math="u_2 u_3" />、<InlineMath math="u_2 v_2 v_0" />、<InlineMath math="v_3 v_1 u_1" />、<InlineMath math="v_3 u_3" />、<InlineMath math="v_3 v_0" /> の9本である。内部の頂点 <InlineMath math="u_4, v_2, v_1" /> はそれぞれ1本の道にしか現れない。よって <InlineMath math="K_{3,3}" /> の細分が含まれ、ペテルセングラフは平面的でない。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>ペテルセングラフの中の <InlineMath math="K_{3,3}" /> の細分。丸と四角が2つの部で、色の辺が9本の道</>}>
                <FigA1aa />
            </Figure>

            <p className="leading-relaxed">なお、ペテルセングラフの頂点の次数はすべて <InlineMath math="3" /> なので、次数 <InlineMath math="4" /> の頂点を5個必要とする <InlineMath math="K_5" /> の細分は含みません。</p>

            <ContentBox type="remark" title="判定のアルゴリズム">
                <p>クラトフスキーの定理をそのまま使うと、細分をすべて探すことになり、手間がかかります。しかし別の方法により、平面性は頂点数に比例する時間で判定できます。ホップクロフトとタージャンが1974年に示しました。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理は、平面に描くという幾何の性質が、2つの特定のグラフの有無という組合せの性質に置き換えられることを述べています。クラトフスキーが1930年に発表しました。</p>

            <p className="leading-relaxed">細分を見つけるときは、次数の高い頂点に注目します。<InlineMath math="K_{3,3}" /> の細分には次数3の頂点が6個、<InlineMath math="K_5" /> の細分には次数4の頂点が5個必要です。それらを結ぶ、互いに交わらない道を探すことになります。</p>

            <p className="leading-relaxed">道が途中の頂点を共有してはいけない点にも注意してください。共有すると、細分にはならず、結論が得られません。</p>

            <p className="leading-relaxed">次の節では、細分の代わりに辺の縮約を使った言い換えを学びます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>辺の途中に頂点を挿入して得られるグラフを細分という</li>
                    <li>平面的であることは、<InlineMath math="K_5" /> と <InlineMath math="K_{3,3}" /> の細分を含まないことと同値である</li>
                    <li>ペテルセングラフは <InlineMath math="K_{3,3}" /> の細分を含むので平面的でない</li>
                </ul>
            </ContentBox>
        </section>
    );
}
