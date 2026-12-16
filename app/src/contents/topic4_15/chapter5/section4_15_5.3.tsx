import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_5_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">複素数体上の表現を調べてきましたが、幾何学や物理では、実数の行列で表せるかどうかが問題になることがあります。指標の値が実数なら実数の行列で表せそうに思えますが、そうではありません。第三の可能性として、四元数と関係する型が現れます。この節では、この区別を不変な双線形形式で捉え、指標の平均で判定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変双線形形式と表現の型</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (表現の型)">
                <p><InlineMath math="V" /> を既約な複素表現とする。指標が実数値でないとき <InlineMath math="V" /> は<b>複素型</b>（complex type）という。適当な基底で表現行列がすべて実行列になるとき<b>実型</b>（real type）という。指標は実数値であるが実型でないとき<b>四元数型</b>（quaternionic type）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (3つの型の例)">
                <p><InlineMath math="C_3" /> の非自明な 1 次の表現は指標が実数でないので複素型である。<InlineMath math="S_3" /> の 2 次の表現は、<InlineMath math="\mathbb{R}^3" /> の置換表現の部分空間だから実型である。四元数群 <InlineMath math="Q_8" /> の 2 次の表現は、指標が実数値だが、後で示すように四元数型である。</p>
            </ContentBox>

            <p className="leading-relaxed">型を判定するには、不変な双線形形式が役に立ちます。<InlineMath math="B(gv, gw) = B(v, w)" /> を満たす双線形形式を<b>不変双線形形式</b>と呼びます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (実指標と双線形形式)">
                <p>既約表現 <InlineMath math="V" /> の指標が実数値であることは、<InlineMath math="0" /> でない不変双線形形式 <InlineMath math="B" /> が存在することと同値である。このとき <InlineMath math="B" /> は非退化で、定数倍を除いて一意であり、対称か交代かのいずれかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不変双線形形式は、<InlineMath math="G" />-準同型 <InlineMath math="V \to V^{*}" />、<InlineMath math="v \mapsto B(v, \cdot)" /> と同じものである。<InlineMath math="\chi_{V^{*}} = \overline{\chi_V}" /> だから、指標が実数値であることは <InlineMath math="V \cong V^{*}" /> と同値で、これは <InlineMath math="0" /> でない準同型の存在と同値である。シューアの補題から、<InlineMath math="0" /> でない準同型は同型で、空間は1次元である。よって <InlineMath math="B" /> は非退化で一意である。</p>
                <p className="mt-2"><InlineMath math="B^{T}(v, w) = B(w, v)" /> も不変なので <InlineMath math="B^{T} = c B" /> である。<InlineMath math="B = c B^{T} = c^2 B" /> だから <InlineMath math="c = \pm 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対称か交代かの違いが、実型と四元数型の違いになります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (型と双線形形式)">
                <p>指標が実数値の既約表現 <InlineMath math="V" /> について、<InlineMath math="V" /> が実型であることは、不変双線形形式が対称であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実型ならば、実行列となる基底で <InlineMath math="\displaystyle \sum_{g} (gv)^{T} (gw)" /> を考えると、<InlineMath math="0" /> でない対称な不変形式が得られるので、<InlineMath math="B" /> は対称である。</p>
                <p className="mt-2">逆に <InlineMath math="B" /> を対称とする。不変なエルミート内積 <InlineMath math="h" /> をとり、<InlineMath math="B(v, w) = h(v, J w)" /> で写像 <InlineMath math="J" /> を定める。<InlineMath math="J" /> は反線形で <InlineMath math="G" /> の作用と可換である。<InlineMath math="J^2" /> は線形な絡作用素だから <InlineMath math="J^2 = c" /> である。対称性から <InlineMath math="h(v, J w) = h(w, J v)" /> なので、<InlineMath math="w = Jv" /> とすると <InlineMath math="\overline{c} \, h(v, v) = h(Jv, Jv) > 0" /> となり、<InlineMath math="c > 0" /> である。<InlineMath math="J" /> を <InlineMath math="\sqrt{c}" /> で割ると <InlineMath math="J^2 = 1" /> となる。<InlineMath math="J" /> の固定点の実部分空間 <InlineMath math="V_{\mathbb{R}}" /> は <InlineMath math="G" /> で不変で <InlineMath math="V = V_{\mathbb{R}} \oplus i V_{\mathbb{R}}" /> だから、<InlineMath math="V_{\mathbb{R}}" /> の基底で表現行列は実行列になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の逆の向きでは、実数の構造を作り出す必要がありました。そのために、複素共役の役割をする反線形な写像を、不変な内積と双線形形式から組み立てています。では、交代形式をもつ場合にはどうなるのでしょうか。四元数群で具体的に確かめます。</p>

            <ContentBox type="example" title="Example 5.3-2 (四元数群の2次表現)">
                <p><InlineMath math="Q_8" /> の 2 次表現では、各元の行列式が <InlineMath math="1" /> である。2次元の行列式 <InlineMath math="1" /> の変換は、面積形式 <InlineMath math="B(v, w) = \det (v, w)" /> を保つ。これは交代形式なので、この表現は四元数型である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="J" /> は、四元数型の場合には <InlineMath math="J^2 = -1" /> を満たし、<InlineMath math="i" /> と合わせて四元数の構造を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウス＝シューア指数</h2>

            <p className="leading-relaxed">型は、指標を使った1つの数で判定できます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (フロベニウス＝シューア指数)">
                <p>既約指標 <InlineMath math="\chi" /> に対し</p>
                <BlockMath math="\nu(\chi) = \frac{1}{|G|} \sum_{g \in G} \chi(g^2)" />
                <p className="mt-2">を<b>フロベニウス＝シューア指数</b>（Frobenius–Schur indicator）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (指数の計算)">
                <p><InlineMath math="Q_8" /> では <InlineMath math="g^2 = 1" /> となる元は <InlineMath math="\pm 1" /> の2個で、残り6個は <InlineMath math="g^2 = -1" /> である。2次指標の指数は <InlineMath math="(2 \cdot 2 - 6 \cdot 2)/8 = -1" /> である。二面体群 <InlineMath math="D_4" /> では <InlineMath math="g^2 = 1" /> となる元が6個あり、指数は <InlineMath math="(6 \cdot 2 - 2 \cdot 2)/8 = 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">指標表が一致する2つの群でも、指数は異なります。元の2乗という、指標表にない情報を使うからです。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (フロベニウス＝シューアの定理)">
                <p><InlineMath math="\nu(\chi)" /> は、実型のとき <InlineMath math="1" />、複素型のとき <InlineMath math="0" />、四元数型のとき <InlineMath math="-1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.1-2 (3) により <InlineMath math="\chi(g^2) = \chi_{S^2}(g) - \chi_{\Lambda^2}(g)" /> である。双対表現に適用して Lemma 2.2-1 を使うと、指数は実数であることから</p>
                <BlockMath math="\nu(\chi) = \dim (S^2 V^{*})^{G} - \dim (\Lambda^2 V^{*})^{G}" />
                <p className="mt-2">となる。右辺の2項は、不変な対称形式と交代形式の空間の次元である。Proposition 5.3-1 により、指標が実数でなければ両方 <InlineMath math="0" />、実数ならば一方だけが <InlineMath math="1" /> である。Theorem 5.3-1 と合わせて主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数は、元の平方根の個数の数え上げにも現れます。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (平方根の個数)">
                <p><InlineMath math="g \in G" /> に対して次が成り立つ。</p>
                <BlockMath math="\# \{ x \in G \mid x^2 = g \} = \sum_{\chi} \nu(\chi) \, \chi(g)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺を <InlineMath math="r(g)" /> とすると類関数である。<InlineMath math="\chi" /> との内積は</p>
                <BlockMath math="\langle r, \chi \rangle = \frac{1}{|G|} \sum_{x \in G} \overline{\chi(x^2)} = \nu(\chi)" />
                <p className="mt-2">である。既約指標が類関数の基底であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この公式の右辺は指標表と指数だけで計算でき、左辺は群の中の方程式の解の個数です。特に単位元を代入すると、すべての表現が実型である群では、次数の総和が、2乗して単位元になる元の個数に一致します。2つの群で数えてみます。</p>

            <ContentBox type="example" title="Example 5.3-4 (対合の個数)">
                <p><InlineMath math="S_3" /> ではすべての表現が実型で <InlineMath math="\displaystyle \sum_{\chi} \chi(e) = 4" /> である。<InlineMath math="x^2 = e" /> となる元は、単位元と3つの互換の4個である。<InlineMath math="Q_8" /> では <InlineMath math="1 + 1 + 1 + 1 - 2 = 2" /> で、<InlineMath math="x^2 = 1" /> の元は <InlineMath math="\pm 1" /> の2個である。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式は、表現の型の情報が、群の元の2乗の構造に反映されることを示しています。</p>

            <ContentBox type="remark" title="量子力学の時間反転">
                <p>証明で使った反線形写像 <InlineMath math="J" /> は、量子力学の時間反転対称性と同じ種類のものです。<InlineMath math="J^2 = 1" /> と <InlineMath math="J^2 = -1" /> の2つの場合は、実型と四元数型に対応します。<InlineMath math="J^2 = -1" /> の場合には、すべてのエネルギー準位が少なくとも2重に縮退するというクラマースの定理が現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">実型、複素型、四元数型という3つの区別は、実数体上の群環を行列環に分解するときにも現れます。それぞれの型は、実数、複素数、四元数を成分とする行列環の因子に対応します。実数体上で割り切れない代数がこの3種類しかないことと、対応しています。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>既約表現は、実型、複素型、四元数型に分かれる。</li>
                    <li>指標が実数値の場合、不変双線形形式が対称なら実型、交代なら四元数型である。</li>
                    <li>指数 <InlineMath math="\nu(\chi)" /> は、型に応じて <InlineMath math="1, 0, -1" /> である（Theorem 5.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
