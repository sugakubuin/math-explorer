import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertAxiomSystem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ヒルベルトは 1899 年の『幾何学基礎論』で、ユークリッド幾何を 5 群の公理（結合・順序・合同・連続・平行）として再構成しました。前節で見たように『原論』には「円と円が交わる」「直線が三角形の内部に入れば外へ出る」といった暗黙の仮定がありましたが、ヒルベルトの公理系はこれらをすべて明示します。この節では、平面の場合に限って公理を確認し、そこから導かれる 2 つの基本定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">結合の公理と順序の公理</h2>

            <p className="leading-relaxed">
                最初の 2 群は、点と直線の関係（結合）と、直線上の点の並び方（順序）を規定します。無定義術語は「点」「直線」「点が直線上にある」と、3 点の関係「<InlineMath math="B" /> は <InlineMath math="A" /> と <InlineMath math="C" /> の間にある」です。
            </p>

            <ContentBox type="axiom" title="Axiom 1.2-1 (結合の公理)">
                <p>(I1) 相異なる 2 点を通る直線がただ 1 つ存在する。</p>
                <p>(I2) 各直線上には少なくとも 2 点がある。</p>
                <p>(I3) 同一直線上にない 3 点が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面 <InlineMath math="\mathbb{R}^2" /> は、点を <InlineMath math="\mathbb{R}^2" /> の元、直線を 1 次方程式の解集合とすると、結合の公理を満たします。具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-1 (座標平面での結合)">
                <p>2 点 <InlineMath math="(1, 2)" />、<InlineMath math="(3, 5)" /> を通る直線を求める。方向ベクトルは <InlineMath math="(2, 3)" /> で、法線ベクトルは <InlineMath math="(3, -2)" /> である。直線を <InlineMath math="3x - 2y + c = 0" /> とおき、<InlineMath math="(1, 2)" /> を代入すると <InlineMath math="3 - 4 + c = 0" /> より <InlineMath math="c = 1" /> となる。</p>
                <BlockMath math="3x - 2y + 1 = 0" />
                <p>点 <InlineMath math="(3, 5)" /> を代入すると <InlineMath math="9 - 10 + 1 = 0" /> となり、確かにこの直線上にある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に順序の公理です。「間にある」という関係により、線分・半直線・三角形の内部などの概念が定義できるようになります。
            </p>

            <ContentBox type="axiom" title="Axiom 1.2-2 (順序の公理)">
                <p>点 <InlineMath math="B" /> が点 <InlineMath math="A" /> と <InlineMath math="C" /> の間にあることを <InlineMath math="A * B * C" /> と書く。</p>
                <p>(II1) <InlineMath math="A * B * C" /> ならば、<InlineMath math="A, B, C" /> は相異なる同一直線上の 3 点で、<InlineMath math="C * B * A" /> も成り立つ。</p>
                <p>(II2) 相異なる 2 点 <InlineMath math="A, B" /> に対し、<InlineMath math="A * B * C" /> となる点 <InlineMath math="C" /> が存在する。</p>
                <p>(II3) 同一直線上の相異なる 3 点のうち、他の 2 点の間にあるものは高々 1 つである。</p>
                <p>(II4) （パッシュの公理）三角形 <InlineMath math="ABC" /> の頂点を通らない直線 <InlineMath math="\ell" /> が辺 <InlineMath math="AB" /> と交われば、<InlineMath math="\ell" /> は辺 <InlineMath math="BC" /> または辺 <InlineMath math="CA" /> とも交わる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面では、「間にある」を線分上の点であることとして定めます。パッシュの公理が成り立つことは §1.4 で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (座標平面での「間」)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="C = (4, 2)" /> とする。点 <InlineMath math="B = (1, 1/2)" /> は <InlineMath math="B = (1 - t)A + tC" />、<InlineMath math="t = 1/4" /> と書け、<InlineMath math="0 < t < 1" /> であるから <InlineMath math="A * B * C" /> が成り立つ。一方 <InlineMath math="(5, 5/2) = (1 - t)A + tC" /> は <InlineMath math="t = 5/4 > 1" /> で、間にはない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                順序の公理の最初の大きな帰結が、直線が平面を 2 つの側に分けるという事実です。これは直観的には明らかですが、公理から導くには (II4) の巧みな使い方が必要です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (平面分離定理)">
                <p>直線 <InlineMath math="\ell" /> 上にない点の全体において、「<InlineMath math="A \sim B" />：<InlineMath math="A = B" /> または線分 <InlineMath math="AB" /> が <InlineMath math="\ell" /> と交わらない」は同値関係であり、同値類はちょうど 2 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律と対称律は定義から明らか。</p>
                <p><b>(a) 補題：</b>三角形 <InlineMath math="ABC" /> の頂点を通らない直線 <InlineMath math="\ell" /> は、3 辺すべてと交わることはない。実際、<InlineMath math="\ell" /> が辺 <InlineMath math="AB" />、<InlineMath math="BC" />、<InlineMath math="CA" /> とそれぞれ <InlineMath math="D, E, F" /> で交わるとする（頂点を通らないので <InlineMath math="A * D * B" /> などが成り立つ）。<InlineMath math="D, E, F" /> は <InlineMath math="\ell" /> 上の相異なる 3 点で、(II3) より 1 つが他の 2 つの間にある。一般性を失わず <InlineMath math="D * F * E" /> とする。三角形 <InlineMath math="DBE" /> を考えると、直線 <InlineMath math="AC" /> は辺 <InlineMath math="DE" /> 上の点 <InlineMath math="F" /> を通り、頂点 <InlineMath math="D, B, E" /> は通らない。(II4) より直線 <InlineMath math="AC" /> は辺 <InlineMath math="DB" /> または辺 <InlineMath math="BE" /> と交わるはずである。しかし直線 <InlineMath math="AC" /> と直線 <InlineMath math="AB" /> の共有点は <InlineMath math="A" /> のみで、<InlineMath math="A * D * B" /> と (II3) より <InlineMath math="A" /> は線分 <InlineMath math="DB" /> 上にない。同様に直線 <InlineMath math="AC" /> と直線 <InlineMath math="BC" /> の共有点は <InlineMath math="C" /> のみで、<InlineMath math="C" /> は線分 <InlineMath math="BE" /> 上にない。これは矛盾である。他の場合も同様である。</p>
                <p><b>(b) 3 点が同一直線上にない場合の推移律：</b><InlineMath math="A \sim B" />、<InlineMath math="B \sim C" /> で <InlineMath math="A, B, C" /> が同一直線上にないとする。線分 <InlineMath math="AC" /> が <InlineMath math="\ell" /> と交わったとすると、(II4) より <InlineMath math="\ell" /> は <InlineMath math="AB" /> または <InlineMath math="BC" /> とも交わり、仮定に反する。よって <InlineMath math="A \sim C" />。</p>
                <p><b>(c) 同一直線上の場合の推移律：</b><InlineMath math="A, B, C" /> が直線 <InlineMath math="m" /> 上の相異なる点で <InlineMath math="A \sim B" />、<InlineMath math="B \sim C" /> とする。<InlineMath math="A" /> を通り <InlineMath math="m" /> と異なる直線 <InlineMath math="n" /> をとる。<InlineMath math="n" /> が <InlineMath math="\ell" /> と交わるならその点を <InlineMath math="P" /> とし、(II2) より <InlineMath math="P * A * E" /> となる <InlineMath math="E" /> をとる（交わらなければ <InlineMath math="n" /> 上の <InlineMath math="A" /> 以外の点を <InlineMath math="E" /> とする）。このとき線分 <InlineMath math="AE" /> は <InlineMath math="\ell" /> と交わらず <InlineMath math="E \notin m" />、<InlineMath math="A \sim E" /> である。(b) を三角形 <InlineMath math="BAE" /> に適用して <InlineMath math="B \sim E" />、三角形 <InlineMath math="CBE" /> に適用して <InlineMath math="C \sim E" />、三角形 <InlineMath math="AEC" /> に適用して <InlineMath math="A \sim C" /> を得る。以上で同値関係である。</p>
                <p><b>(d) 類は 2 つ以上：</b><InlineMath math="A \notin \ell" /> をとり、(I2) で <InlineMath math="\ell" /> 上の点 <InlineMath math="O" /> をとる。(II2) より <InlineMath math="A * O * A'" /> となる <InlineMath math="A'" /> がある。<InlineMath math="A' \in \ell" /> ならば直線 <InlineMath math="OA'" /> は <InlineMath math="\ell" /> であり <InlineMath math="A \in \ell" /> となって矛盾するので <InlineMath math="A' \notin \ell" />。線分 <InlineMath math="AA'" /> は <InlineMath math="O" /> で <InlineMath math="\ell" /> と交わるので <InlineMath math="A \not\sim A'" />。</p>
                <p><b>(e) 類は 2 つ以下：</b><InlineMath math="A \not\sim B" />、<InlineMath math="B \not\sim C" /> とする。<InlineMath math="A, B, C" /> が同一直線上にないならば、<InlineMath math="\ell" /> は辺 <InlineMath math="AB" />、<InlineMath math="BC" /> と交わるので、(a) より辺 <InlineMath math="AC" /> とは交わらず <InlineMath math="A \sim C" />。同一直線 <InlineMath math="m" /> 上にあるときは、(c) と同様に <InlineMath math="E \notin m" />、<InlineMath math="E \sim A" /> をとる。<InlineMath math="E \sim B" /> ならば推移律より <InlineMath math="A \sim B" /> となるので <InlineMath math="E \not\sim B" />。三角形 <InlineMath math="EBC" /> に前半を適用して <InlineMath math="E \sim C" />、したがって <InlineMath math="A \sim C" />。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合同・連続・平行の公理</h2>

            <p className="leading-relaxed">
                残りの 3 群のうち、合同の公理は「線分の長さ」と「角の大きさ」に代わる概念として、線分どうし・角どうしの合同関係を無定義術語に取ります。長さそのものは公理に現れません。
            </p>

            <ContentBox type="axiom" title="Axiom 1.2-3 (合同の公理)">
                <p>線分どうしの合同と角どうしの合同を、記号 <InlineMath math="\equiv" /> で表す。</p>
                <p>(III1) 線分 <InlineMath math="AB" /> と、点 <InlineMath math="A'" /> から出る半直線 <InlineMath math="r" /> が与えられたとき、<InlineMath math="r" /> 上にただ 1 つの点 <InlineMath math="B'" /> で <InlineMath math="AB \equiv A'B'" /> となるものが存在する。</p>
                <p>(III2) 合同は同値関係である。</p>
                <p>(III3) <InlineMath math="A * B * C" />、<InlineMath math="A' * B' * C'" />、<InlineMath math="AB \equiv A'B'" />、<InlineMath math="BC \equiv B'C'" /> ならば <InlineMath math="AC \equiv A'C'" />。</p>
                <p>(III4) 角を、与えられた半直線から、与えられた側へ、一意的に移すことができる。</p>
                <p>(III5) （辺角辺, SAS）2 つの三角形 <InlineMath math="ABC" />、<InlineMath math="A'B'C'" /> で <InlineMath math="AB \equiv A'B'" />、<InlineMath math="AC \equiv A'C'" />、<InlineMath math="\angle A \equiv \angle A'" /> ならば、<InlineMath math="BC \equiv B'C'" />、<InlineMath math="\angle B \equiv \angle B'" />、<InlineMath math="\angle C \equiv \angle C'" /> が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面では、距離が等しいことを線分の合同と定めると合同の公理が成り立つはずですが、実数全体ではなく有理数だけの平面では (III1) が破れます。連続の公理が必要な理由の最初の例です。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (有理数平面で (III1) が破れる例)">
                <p><InlineMath math="\mathbb{Q}^2" />（点も直線も有理数の座標のもの）で、距離が等しいことを線分の合同とする。線分 <InlineMath math="(0, 0)" />–<InlineMath math="(1, 1)" /> の長さは <InlineMath math="\sqrt{2}" /> である。原点から出る <InlineMath math="x" /> 軸の正の半直線上で、長さ <InlineMath math="\sqrt{2}" /> の線分の端点は <InlineMath math="(\sqrt{2}, 0)" /> であるが、これは <InlineMath math="\mathbb{Q}^2" /> の点ではない。したがって <InlineMath math="\mathbb{Q}^2" /> は (III1) を満たさない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後の 2 群は、連続性と平行線についての公理です。連続の公理（アルキメデスの公理と完全性の公理）は実数の連続性を幾何学に持ち込み、平行線の公理（プレイフェアの公理）は第 5 公準と同値な形で平行線の一意性を述べます。
            </p>

            <ContentBox type="axiom" title="Axiom 1.2-4 (連続の公理と平行線の公理)">
                <p>(IV1) （アルキメデスの公理）線分 <InlineMath math="AB" /> と <InlineMath math="CD" /> に対し、半直線 <InlineMath math="AB" /> 上に <InlineMath math="A_1 = A" />、<InlineMath math="A_k * A_{k + 1} * A_{k + 2}" />、<InlineMath math="A_kA_{k + 1} \equiv CD" /> を満たす点列 <InlineMath math="A_1, A_2, \ldots" /> をとると、ある <InlineMath math="n" /> について <InlineMath math="B" /> は線分 <InlineMath math="A_1A_n" /> 上にある。</p>
                <p>(IV2) （完全性の公理）直線上の点の集合は、(I)〜(III) と (IV1) を保つ限り、これ以上拡大できない。</p>
                <p>(V) （プレイフェアの公理）直線 <InlineMath math="\ell" /> と <InlineMath math="\ell" /> 上にない点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線は高々 1 本である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                これらの公理から、初等幾何の定理が導かれます。ここでは、合同の公理だけから導かれる最初の定理として、二等辺三角形の底角を取り上げます。『原論』では命題 I.5 に当たり、「ロバの橋」と呼ばれて有名です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (二等辺三角形の底角)">
                <p>三角形 <InlineMath math="ABC" /> で <InlineMath math="AB \equiv AC" /> ならば、<InlineMath math="\angle ABC \equiv \angle ACB" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形 <InlineMath math="ABC" /> と、頂点の順序を入れ替えた三角形 <InlineMath math="ACB" /> を比べる。<InlineMath math="AB \equiv AC" />、<InlineMath math="AC \equiv AB" /> で、角 <InlineMath math="\angle BAC" /> と <InlineMath math="\angle CAB" /> は同じ角であるから (III2) により合同である。(III5)（SAS）を、対応 <InlineMath math="A \mapsto A" />、<InlineMath math="B \mapsto C" />、<InlineMath math="C \mapsto B" /> に適用すると、対応する角 <InlineMath math="\angle ABC" /> と <InlineMath math="\angle ACB" /> が合同であることが従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面で、この結論を具体的に確かめておきます。
            </p>

            <ContentBox type="example" title="Example 1.2-4 (座標での底角の確認)">
                <p><InlineMath math="A = (0, 3)" />、<InlineMath math="B = (-2, 0)" />、<InlineMath math="C = (2, 0)" /> とする。<InlineMath math="AB = AC = \sqrt{13}" /> である。<InlineMath math="B" /> での角は、<InlineMath math="\overrightarrow{BA} = (2, 3)" />、<InlineMath math="\overrightarrow{BC} = (4, 0)" /> の内積から</p>
                <BlockMath math="\cos\angle B = \frac{2 \cdot 4 + 3 \cdot 0}{\sqrt{13} \cdot 4} = \frac{2}{\sqrt{13}}" />
                <p>であり、<InlineMath math="C" /> での角も <InlineMath math="\overrightarrow{CA} = (-2, 3)" />、<InlineMath math="\overrightarrow{CB} = (-4, 0)" /> から同じ値 <InlineMath math="2/\sqrt{13}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                公理系の歴史的な位置づけについて、補足しておきます。
            </p>

            <ContentBox type="remark" title="『幾何学基礎論』と中立幾何">
                <p>ヒルベルトの『幾何学基礎論』（1899）は、ユークリッドの暗黙の仮定（順序・連続性）を明示し、各群の公理の独立性をモデルによって示しました。特に、平行線の公理 (V) を除いた (I)〜(IV) だけから導かれる幾何は、<b>中立幾何</b>（絶対幾何）と呼ばれ、次節以降でユークリッド幾何と双曲幾何の共通の土台として登場します。(V) を (V) の否定である「双曲平行線公理」に取り替えても (I)〜(IV) と合わせて無矛盾であることが、Chapter 6 で示されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヒルベルトの公理系は結合・順序・合同・連続・平行の 5 群からなる。</li>
                    <li>パッシュの公理から、直線は平面を 2 つの側に分ける（Theorem 1.2-1）。</li>
                    <li>合同の公理 (SAS) から、二等辺三角形の底角が等しい（Theorem 1.2-2）。</li>
                    <li>有理数平面は線分移動の公理 (III1) を満たさず、連続の公理の必要性を示す。</li>
                    <li>平行線の公理 (V) を除いた公理から得られる幾何が中立幾何である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
