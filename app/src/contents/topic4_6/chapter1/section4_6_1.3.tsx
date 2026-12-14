import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SmoothManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">同じ多様体にも、アトラスのとり方はいくらでもあります。どのアトラスを使っても同じ「滑らかさ」が定まるように、整合的なチャートをすべて集めたものを考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つのアトラスが見かけ上違っていても、座標の読み替えがすべて滑らかなら、同じ関数が滑らかと判定されます。そのような違いは、区別する意味がありません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極大アトラスと滑らかな構造</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (滑らかな多様体)">
                <p>他の <InlineMath math="C^\infty" /> 級アトラスに真に含まれない <InlineMath math="C^\infty" /> 級アトラスを<b>極大アトラス（maximal atlas）</b>、または<b><InlineMath math="C^\infty" /> 構造（微分構造、smooth structure）</b>という。位相多様体と極大アトラスの組を<b>滑らかな多様体（smooth manifold）</b>、<InlineMath math="C^\infty" /> 級多様体、または可微分多様体という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (ユークリッド空間の標準構造)">
                <p><InlineMath math="\mathbb{R}^n" /> では、恒等写像1枚のアトラスを含む極大アトラスを標準構造とする。そのチャートは、開集合 <InlineMath math="U" /> から開集合 <InlineMath math="\varphi(U)" /> への、<InlineMath math="\varphi" /> も <InlineMath math="\varphi^{-1}" /> も滑らかな写像の全体である。極座標もその1つである。</p>
            </ContentBox>
            <p className="leading-relaxed">滑らかな構造を指定するとは、どの関数を滑らかと呼ぶかを決めることです。同じ位相空間でも、その決め方は、与えるアトラスによって変わりえます。実際には、1つのアトラスを示せば構造が定まります。</p>

            <p className="leading-relaxed">極大アトラスは巨大ですが、実際には少数のチャートを指定すれば十分です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (極大アトラスの存在と一意性)">
                <p>任意の <InlineMath math="C^\infty" /> 級アトラス <InlineMath math="\mathcal{A}" /> に対し、<InlineMath math="\mathcal{A}" /> を含む極大アトラスがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{A}" /> のすべてのチャートと整合的なチャートの全体を <InlineMath math="\mathcal{M}" /> とする。<InlineMath math="\mathcal{A} \subset \mathcal{M}" /> であり、Lemma 1.2-1 より <InlineMath math="\mathcal{M}" /> は <InlineMath math="C^\infty" /> 級アトラスである。<InlineMath math="\mathcal{M}" /> を含むアトラスのチャートは <InlineMath math="\mathcal{A}" /> と整合的なので <InlineMath math="\mathcal{M}" /> に属する。よって極大である。<InlineMath math="\mathcal{A}" /> を含む極大アトラス <InlineMath math="\mathcal{M}'" /> の元も <InlineMath math="\mathcal{A}" /> と整合的なので <InlineMath math="\mathcal{M}' \subset \mathcal{M}" /> で、極大性より一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以後、滑らかな多様体の「チャート」は、その極大アトラスに属するものを指します。次元がチャートによらないことも確かめておきます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (次元の一意性)">
                <p>滑らかな多様体の1点を含む2つのチャートが、それぞれ <InlineMath math="\mathbb{R}^m" />、<InlineMath math="\mathbb{R}^n" /> に値をもち整合的ならば、<InlineMath math="m = n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標変換 <InlineMath math="F" /> と逆向き <InlineMath math="G" /> は滑らかで <InlineMath math="G \circ F = \mathrm{id}" />、<InlineMath math="F \circ G = \mathrm{id}" /> である。連鎖律より、点でのヤコビ行列 <InlineMath math="DF" />（<InlineMath math="n \times m" />）と <InlineMath math="DG" />（<InlineMath math="m \times n" />）は <InlineMath math="DG\,DF = I_m" />、<InlineMath math="DF\,DG = I_n" /> を満たす。よって <InlineMath math="DF" /> は線形同型で、<InlineMath math="m = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">極大にとるという操作は、代表元を選ぶ手間を省くためのものです。実際の計算では、都合のよいチャートを必要なときに持ち出せるようになります。球面の極座標と立体射影は、どちらも使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">多様体を作る補題</h2>
            <p className="leading-relaxed">接束や射影空間のように、最初は位相が与えられていない集合を多様体にしたいことがあります。次の補題は、座標とその読み替えだけから位相と構造を同時に作ります。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (多様体の構成)">
                <p>集合 <InlineMath math="M" />、部分集合の族 <InlineMath math="U_\alpha" />、単射 <InlineMath math="\varphi_\alpha : U_\alpha \to \mathbb{R}^n" /> が次を満たすとする。</p>
                <p>(1) <InlineMath math="\varphi_\alpha(U_\alpha)" /> と <InlineMath math="\varphi_\alpha(U_\alpha \cap U_\beta)" /> は開集合である。</p>
                <p>(2) <InlineMath math="\varphi_\beta \circ \varphi_\alpha^{-1}" /> は滑らかである。</p>
                <p>(3) 可算個の <InlineMath math="U_\alpha" /> が <InlineMath math="M" /> を覆う。</p>
                <p>(4) <InlineMath math="p \ne q" /> ならば、ある <InlineMath math="U_\alpha" /> が両方を含むか、<InlineMath math="p \in U_\alpha" />、<InlineMath math="q \in U_\beta" /> で交わらないものがある。</p>
                <p>このとき <InlineMath math="(U_\alpha, \varphi_\alpha)" /> をチャートとする滑らかな多様体の構造が、<InlineMath math="M" /> にただ1つ定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての <InlineMath math="\alpha" /> で <InlineMath math="\varphi_\alpha(O \cap U_\alpha)" /> が開となる <InlineMath math="O \subset M" /> を開集合と定めると、位相になる。(1)(2) より <InlineMath math="\varphi_\alpha" /> による開集合の逆像は開で、<InlineMath math="\varphi_\alpha" /> は同相写像になる。(3) と <InlineMath math="\mathbb{R}^n" /> の第二可算性から、<InlineMath math="M" /> は第二可算である。(4) はハウスドルフ性を与える。同じ <InlineMath math="U_\alpha" /> 内の2点は、<InlineMath math="\mathbb{R}^n" /> で分離した開集合の逆像で分離できる。座標変換は (2) より滑らかなので、Theorem 1.3-1 で構造が定まる。チャートを同相写像とする位相は上の定義しかないので、一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">補題を、座標が基底で与えられる場合に使ってみます。</p>

            <ContentBox type="example" title="Example 1.3-2 (有限次元ベクトル空間)">
                <p><InlineMath math="n" /> 次元実ベクトル空間 <InlineMath math="V" /> の基底が定める座標 <InlineMath math="V \to \mathbb{R}^n" /> は全単射である。別の基底との座標変換は正則行列による線形写像で滑らかなので、<InlineMath math="V" /> は基底の選び方によらない滑らかな構造をもつ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="異なる滑らかな構造">
                <p><InlineMath math="\mathbb{R}" /> にチャート <InlineMath math="\psi(x) = x^3" /> 1枚で定めた構造は、標準構造と異なります（Example 1.2-3）。ただし §2.1 で見るように、2つは微分同相です。次元4の <InlineMath math="\mathbb{R}^4" /> には、互いに微分同相でない滑らかな構造が無限にあります。これは4次元のトポロジーの深い結果です。</p>
            </ContentBox>
            <p className="leading-relaxed">本節で、滑らかな多様体という対象が正式に定まりました。次節では、この定義を満たす具体例を集め、座標の作り方に慣れます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>滑らかな多様体は、位相多様体と極大 <InlineMath math="C^\infty" /> 級アトラスの組である（Definition 1.3-1）。</li>
                    <li>アトラスを1つ与えれば、構造はただ1つ定まる（Theorem 1.3-1）。</li>
                    <li>位相のない集合にも、座標と座標変換から多様体の構造を入れられる（Lemma 1.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
