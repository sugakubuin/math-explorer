import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1w } from '../figures/Figures';

export default function DiracAndOreTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ハミルトン閉路の完全な判定法は期待できませんが、「これだけ辺があれば必ず存在する」という条件は作れます。</p>

            <p className="leading-relaxed">直感的には、どの頂点からも多くの頂点に行けるなら、うまく一周できそうです。実際、次数が頂点数の半分以上あれば十分です。</p>

            <p className="leading-relaxed">この節では、その条件を一般化した形で証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オーレの定理</h2>

            <p className="leading-relaxed">隣接していない2頂点の次数の和を見る条件が、より一般的です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (オーレの定理)">
                <p>頂点が <InlineMath math="n \geq 3" /> 個の単純グラフで、隣接しない任意の2頂点 <InlineMath math="u, v" /> が次をみたすならば、ハミルトン閉路がある。</p>
                <BlockMath math="\deg(u) + \deg(v) \geq n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反例 <InlineMath math="G" /> があるとする。条件は辺を足しても保たれるので、ハミルトン閉路がないまま辺を足せるだけ足す。<InlineMath math="G" /> は完全グラフではないので、非隣接な2頂点 <InlineMath math="u, v" /> がある。辺 <InlineMath math="uv" /> を足すとハミルトン閉路ができるので、<InlineMath math="G" /> には <InlineMath math="u" /> から <InlineMath math="v" /> へのハミルトン路 <InlineMath math="u = v_1, v_2, \dots, v_n = v" /> がある。</p>
                <p className="mt-2">次の2つの番号の集合を考える。</p>
                <BlockMath math="\begin{aligned} I &= \{ i : v_1 v_{i+1} \in E \}, \\ J &= \{ i : v_i v_n \in E \} \end{aligned}" />
                <p className="mt-2">どちらも <InlineMath math="\{1, \dots, n-1\}" /> の部分集合で、元の個数は <InlineMath math="\deg(u)" /> と <InlineMath math="\deg(v)" /> である。和は <InlineMath math="n" /> 以上なので、鳩の巣原理から共通の元 <InlineMath math="i" /> がある。このとき次の列は閉路になる。</p>
                <BlockMath math="v_1 v_{i+1} v_{i+2} \cdots v_n v_i v_{i-1} \cdots v_1" />
                <p className="mt-2">これは <InlineMath math="G" /> のハミルトン閉路で、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>辺 <InlineMath math="v_1 v_{i+1}" /> と <InlineMath math="v_i v_n" />（赤）を使うと、ハミルトン路がハミルトン閉路に変わる</>}>
                <FigA1w />
            </Figure>

            <p className="leading-relaxed">図のように、道の一部を逆向きにたどることで閉路に組み替えるのが、この証明の工夫です。</p>

            <ContentBox type="example" title="Example 5.5-1 (条件をみたさない例)">
                <p><InlineMath math="K_{2,3}" /> では、3個の側の2頂点は隣接せず、次数の和は <InlineMath math="2 + 2 = 4" /> で <InlineMath math="n = 5" /> に足りない。実際、二部グラフの閉路は偶数長なので、5頂点すべてを通る閉路はない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディラックの定理</h2>

            <p className="leading-relaxed">次数の下限だけで述べた形が、歴史的には先に示されました。</p>

            <ContentBox type="corollary" title="Corollary 5.5-1 (ディラックの定理)">
                <p><InlineMath math="n \geq 3" /> 頂点の単純グラフで、最小次数が次をみたすならば、ハミルトン閉路がある。</p>
                <BlockMath math="\delta(G) \geq \frac{n}{2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>隣接しない任意の2頂点について <InlineMath math="\deg(u) + \deg(v) \geq 2 \delta(G) \geq n" /> なので、オーレの定理が適用できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">条件を弱めるとどうなるかも見ておきます。</p>

            <ContentBox type="example" title="Example 5.5-2 (条件は必要ではない)">
                <p><InlineMath math="C_n" />（<InlineMath math="n \geq 5" />）は <InlineMath math="\delta = 2 \lt n/2" /> だが、それ自身がハミルトン閉路である。ディラックの定理の条件は、十分条件であって必要条件ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">条件の <InlineMath math="n/2" /> は改良できません。たとえば <InlineMath math="K_{3,4}" /> は最小次数が <InlineMath math="3" /> で <InlineMath math="n/2 = 3.5" /> に少し届かないだけですが、ハミルトン閉路はありません。</p>

            <ContentBox type="example" title="Example 5.5-3 (半分に少し足りない例)">
                <p><InlineMath math="K_{m, m+1}" /> は、最小次数が <InlineMath math="m" /> で頂点数は <InlineMath math="2m + 1" /> である。二部グラフの閉路は2つの部を交互に通るので、部の大きさが異なると全頂点を通れない。</p>
            </ContentBox>

            <p className="leading-relaxed">次数の条件は「多くの辺があれば構造が現れる」という形の定理で、極値グラフ理論と呼ばれる分野の入り口になります。</p>

            <ContentBox type="remark" title="閉包による改良">
                <p>非隣接で次数の和が <InlineMath math="n" /> 以上の2頂点を結ぶ操作を、できる限り繰り返したグラフを閉包といいます。閉包にハミルトン閉路があることと、元のグラフにあることは同値です。これをボンディとフバータルの定理といい、オーレの定理を含みます。</p>
            </ContentBox>

            <p className="leading-relaxed">次数が大きいほど閉路が作りやすい、という直感が確かめられました。</p>

            <p className="leading-relaxed">証明の方法にも注目してください。反例があると仮定し、その中で辺が最も多いものを調べるという方法です。極端な場合を考えると、使える構造が増えて、議論がしやすくなります。</p>

            <p className="leading-relaxed">定理の条件は、次数を調べるだけで確かめられます。ただし、条件をみたさないからといって、閉路がないとは結論できません。十分条件と必要条件の違いに注意してください。また、この証明は、ハミルトン路の端を組み替えて実際に閉路を作る方法も与えています。</p>

            <p className="leading-relaxed">次の章では、グラフを平面に描くときに現れる性質を調べます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非隣接な2頂点の次数和がつねに <InlineMath math="n" /> 以上なら、ハミルトン閉路がある（オーレ）</li>
                    <li>最小次数が <InlineMath math="n/2" /> 以上なら、ハミルトン閉路がある（ディラック）</li>
                    <li>これらは十分条件で、必要条件ではない</li>
                </ul>
            </ContentBox>
        </section>
    );
}
