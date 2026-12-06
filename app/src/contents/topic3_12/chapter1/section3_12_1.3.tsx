import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParallelPostulateAndEquivalents() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ユークリッドの第 5 公準（平行線公準）は、他の 4 つの公準に比べて複雑なため、2000 年以上にわたって「他の公準から証明できるのではないか」と考えられてきました。この節ではまず、平行線公準を使わずに証明できる定理（中立幾何の定理）を調べ、次に平行線公準と同値な命題を整理します。同値命題を知っておくことは、Chapter 6 で平行線公準を否定した幾何（双曲幾何）を調べる際の道しるべになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中立幾何の定理</h2>

            <p className="leading-relaxed">
                §1.2 の公理のうち、平行線の公理 (V) だけを除いたものが中立幾何の土台になります。同一平面上で交わらない 2 直線を平行といい、まず平行線が存在することを示します。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (中立幾何と平行線)">
                <p>Axiom 1.2-1 から Axiom 1.2-3 までの公理と、連続の公理 (IV1)（アルキメデスの公理）から導かれる幾何を<b>中立幾何（neutral geometry）</b>または<b>絶対幾何（absolute geometry）</b>という。同一平面上の、交わらない 2 つの直線を<b>平行（parallel）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (垂線による平行線の作図)">
                <p>座標平面で、直線 <InlineMath math="\ell : y = 0" /> と外の点 <InlineMath math="P = (2, 3)" /> を考える。<InlineMath math="P" /> から <InlineMath math="\ell" /> に下ろした垂線は <InlineMath math="x = 2" /> である。この垂線に <InlineMath math="P" /> で立てた垂線 <InlineMath math="y = 3" /> は、<InlineMath math="\ell" /> と交わらない。この作図は、距離や座標を使わず、合同の公理だけで実行できる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この作図が一般に平行線を与える理由を示すのが、外角定理です。三角形の 1 辺を延長してできる角を外角といい、外角は、それと隣り合わない 2 つの内角のどちらよりも大きくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (外角定理)">
                <p>三角形 <InlineMath math="ABC" /> の辺 <InlineMath math="BC" /> を <InlineMath math="C" /> の側に延長して点 <InlineMath math="D" />（<InlineMath math="B * C * D" />）をとる。このとき外角 <InlineMath math="\angle ACD" /> は、内角 <InlineMath math="\angle BAC" /> および <InlineMath math="\angle ABC" /> のどちらよりも大きい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="\angle BAC < \angle ACD" /> を示す。辺 <InlineMath math="AC" /> の中点を <InlineMath math="M" /> とし、半直線 <InlineMath math="BM" /> 上に <InlineMath math="B * M * E" />、<InlineMath math="BM \equiv ME" /> となる点 <InlineMath math="E" /> をとる。三角形 <InlineMath math="AMB" /> と <InlineMath math="CME" /> で、<InlineMath math="AM \equiv CM" />、<InlineMath math="BM \equiv EM" /> であり、<InlineMath math="\angle AMB" /> と <InlineMath math="\angle CME" /> は対頂角で合同である。(III5)（SAS）より <InlineMath math="\angle BAM \equiv \angle ECM" /> となる。</p>
                <p>点 <InlineMath math="E" /> は直線 <InlineMath math="AC" /> に関して <InlineMath math="B" /> と反対側にあり（<InlineMath math="B * M * E" /> で <InlineMath math="M" /> が直線 <InlineMath math="AC" /> 上にあるため）、<InlineMath math="D" /> は <InlineMath math="B" /> と反対側にある（<InlineMath math="B * C * D" />）ので、Theorem 1.2-1 により <InlineMath math="E" /> と <InlineMath math="D" /> は直線 <InlineMath math="AC" /> に関して同じ側にある。同様に <InlineMath math="E" /> は直線 <InlineMath math="BC" /> に関して <InlineMath math="A" /> と同じ側にある。したがって <InlineMath math="E" /> は角 <InlineMath math="\angle ACD" /> の内部にあり、<InlineMath math="\angle ECM < \angle ACD" /> である。以上より</p>
                <BlockMath math="\angle BAC = \angle BAM \equiv \angle ECM < \angle ACD" />
                <p>を得る。<InlineMath math="\angle ABC < \angle ACD" /> も、辺 <InlineMath math="BC" /> の中点と辺 <InlineMath math="AC" /> の <InlineMath math="C" /> の側への延長（外角 <InlineMath math="\angle ACD" /> の対頂角）に同じ議論を適用して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                外角定理から、平行線の存在が従います。2 直線に第 3 の直線（横断線）が交わるとき、横断線の両側で内側にできる角のうち、互いに反対側にあるものを錯角といいます。
            </p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (錯角定理)">
                <p>2 直線 <InlineMath math="\ell, m" /> が第 3 の直線 <InlineMath math="t" /> と交わり、できる錯角が合同ならば、<InlineMath math="\ell" /> と <InlineMath math="m" /> は平行である。特に、任意の直線とその外の点に対し、その点を通る平行線が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> が <InlineMath math="\ell, m" /> と <InlineMath math="A, B" /> で交わるとし、<InlineMath math="\ell" /> 上の点 <InlineMath math="C" /> と <InlineMath math="m" /> 上の点 <InlineMath math="D" /> が <InlineMath math="t" /> の反対側にあって <InlineMath math="\angle CAB \equiv \angle ABD" /> とする。もし <InlineMath math="\ell" /> と <InlineMath math="m" /> が点 <InlineMath math="P" /> で交わるとすると、<InlineMath math="P" /> が <InlineMath math="D" /> と同じ側にあるときは <InlineMath math="P" /> は半直線 <InlineMath math="AC" /> の反対側にあり、三角形 <InlineMath math="ABP" /> の <InlineMath math="A" /> における外角が <InlineMath math="\angle CAB" /> で、これは隣り合わない内角 <InlineMath math="\angle ABP = \angle ABD" /> と合同になり、Theorem 1.3-1 に反する。<InlineMath math="P" /> が <InlineMath math="C" /> と同じ側にあるときは、<InlineMath math="B" /> における外角が <InlineMath math="\angle ABD" /> となり、同様に矛盾する。</p>
                <p>後半は、点 <InlineMath math="P" /> から直線 <InlineMath math="\ell" /> に下ろした垂線 <InlineMath math="PQ" /> に、<InlineMath math="P" /> で立てた垂線 <InlineMath math="m" /> をとる。垂線との錯角はともに直角で合同なので、前半より <InlineMath math="m \parallel \ell" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次に、三角形の内角の和を調べます。ユークリッド幾何では内角の和はちょうど 2 直角ですが、中立幾何では「2 直角以下」までしか言えません。これはサッケーリとルジャンドルが 18 世紀末までに得た結果で、平行線公準を使わずに証明できる最良の評価です。以下、角の大きさを度数で表します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (サッケーリ・ルジャンドルの定理)">
                <p>中立幾何では、三角形の内角の和は <InlineMath math="180°" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>補題：</b>三角形 <InlineMath math="ABC" /> に対し、内角の和が同じで、1 つの内角が <InlineMath math="\angle A/2" /> 以下の三角形が存在する。</p>
                <p>実際、辺 <InlineMath math="BC" /> の中点を <InlineMath math="M" /> とし、半直線 <InlineMath math="AM" /> 上に <InlineMath math="A * M * E" />、<InlineMath math="AM \equiv ME" /> となる <InlineMath math="E" /> をとる。Theorem 1.3-1 の証明と同様に三角形 <InlineMath math="ABM" /> と <InlineMath math="ECM" /> は合同で、<InlineMath math="\angle ABC = \angle ECM" />、<InlineMath math="\angle BAM = \angle CEM" /> となる。三角形 <InlineMath math="AEC" /> の内角は</p>
                <BlockMath math="\begin{aligned} \angle CAE &= \angle CAM, \\ \angle AEC &= \angle BAM, \\ \angle ACE &= \angle ACB + \angle ABC \end{aligned}" />
                <p>で、その和は三角形 <InlineMath math="ABC" /> の内角の和に等しい。さらに <InlineMath math="\angle CAE + \angle AEC = \angle CAM + \angle BAM = \angle A" /> であるから、2 つのうち小さい方は <InlineMath math="\angle A/2" /> 以下である。</p>
                <p>さて、ある三角形の内角の和が <InlineMath math="180° + \varepsilon" />（<InlineMath math="\varepsilon > 0" />）であったとする。補題を <InlineMath math="n" /> 回繰り返すと、内角の和が <InlineMath math="180° + \varepsilon" /> で、1 つの内角が <InlineMath math="\angle A/2^n" /> 以下の三角形が得られる。アルキメデスの公理により <InlineMath math="n" /> を大きくとって <InlineMath math="\angle A/2^n < \varepsilon" /> とできる。このとき残りの 2 つの内角の和は <InlineMath math="180° + \varepsilon - \angle A/2^n > 180°" /> である。</p>
                <p>一方、三角形の任意の 2 つの内角の和は <InlineMath math="180°" /> 未満である。実際、Theorem 1.3-1 より、<InlineMath math="C" /> における外角（<InlineMath math="180° - \angle C" />）は <InlineMath math="\angle B" /> より大きい。これは矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                ユークリッド平面で、内角の和がちょうど <InlineMath math="180°" /> になる三角形を見ておきます。
            </p>

            <ContentBox type="example" title="Example 1.3-2 (内角の和が 180° の三角形)">
                <p>頂点 <InlineMath math="(0, 0)" />、<InlineMath math="(4, 0)" />、<InlineMath math="(0, 3)" /> の三角形の内角は、直角 <InlineMath math="90°" />、<InlineMath math="\arctan(3/4) \approx 36.87°" />、<InlineMath math="\arctan(4/3) \approx 53.13°" /> で、その和は <InlineMath math="180°" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平行線公準の同値命題</h2>

            <p className="leading-relaxed">
                平行線公準には、数多くの同値な言い換えがあります。そのうちの代表的な 3 つ（プレイフェアの公理、第 5 公準、錯角の逆）が、中立幾何の中で互いに同値であることを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (平行線公準の同値命題)">
                <p>中立幾何において、次の 3 つの命題は互いに同値である。</p>
                <p>(a) プレイフェアの公理：直線 <InlineMath math="\ell" /> と外の点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> に平行な直線は高々 1 本である。</p>
                <p>(b) ユークリッドの第 5 公準。</p>
                <p>(c) 平行な 2 直線に第 3 の直線が交わるとき、錯角は合同である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(a) <InlineMath math="\Rightarrow" /> (c)：</b>平行な 2 直線 <InlineMath math="\ell, m" /> に横断線 <InlineMath math="t" /> が <InlineMath math="A, B" /> で交わるとする。<InlineMath math="B" /> で、(III4) により <InlineMath math="\ell" /> との錯角が <InlineMath math="\ell" /> 側の角と合同になるような直線 <InlineMath math="m'" /> を引く。Corollary 1.3-1 より <InlineMath math="m' \parallel \ell" /> である。(a) により <InlineMath math="B" /> を通る平行線は 1 本だけなので <InlineMath math="m' = m" /> であり、<InlineMath math="m" /> の錯角も合同である。</p>
                <p><b>(c) <InlineMath math="\Rightarrow" /> (b)：</b>2 直線 <InlineMath math="\ell, m" /> が横断線 <InlineMath math="t" /> と交わり、同じ側の内角を <InlineMath math="\alpha, \beta" /> とし <InlineMath math="\alpha + \beta < 180°" /> とする。交わらないと仮定すると <InlineMath math="\ell \parallel m" /> であり、(c) より <InlineMath math="\alpha" /> の錯角である反対側の角 <InlineMath math="180° - \beta" /> と <InlineMath math="\alpha" /> は合同、すなわち <InlineMath math="\alpha + \beta = 180°" /> となり矛盾する。したがって交わる。交点が反対側にあるとすると、その側の内角は <InlineMath math="180° - \alpha" />、<InlineMath math="180° - \beta" /> で和が <InlineMath math="360° - (\alpha + \beta) > 180°" /> となり、2 つの内角の和が <InlineMath math="180°" /> 未満であること（Theorem 1.3-2 の証明参照）に反する。よって交点は同じ側にある。</p>
                <p><b>(b) <InlineMath math="\Rightarrow" /> (a)：</b><InlineMath math="P" /> を通り <InlineMath math="\ell" /> に平行な直線が相異なる 2 本 <InlineMath math="m_1, m_2" /> あったとする。<InlineMath math="P" /> から <InlineMath math="\ell" /> への垂線の足を <InlineMath math="Q" /> とする。<InlineMath math="m_1, m_2" /> のうち少なくとも一方、たとえば <InlineMath math="m_1" /> は <InlineMath math="PQ" /> に垂直でない。<InlineMath math="m_1" /> が半直線 <InlineMath math="PQ" /> となす鋭角を <InlineMath math="\theta < 90°" /> とし、その側の内角を比べると、<InlineMath math="Q" /> における直角と <InlineMath math="\theta" /> の和は <InlineMath math="180°" /> 未満である。(b) より <InlineMath math="m_1" /> は <InlineMath math="\ell" /> と交わり、平行であることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.3-3 の同値性を使うと、ユークリッド幾何の最も有名な定理の 1 つが得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 1.3-2 (三角形の内角の和)">
                <p>ユークリッド幾何（中立幾何に平行線の公理 (V) を加えた幾何）では、三角形の内角の和は <InlineMath math="180°" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形 <InlineMath math="ABC" /> に対し、頂点 <InlineMath math="A" /> を通り <InlineMath math="BC" /> に平行な直線 <InlineMath math="m" /> を引く（Corollary 1.3-1）。<InlineMath math="m" /> 上の <InlineMath math="A" /> の両側に点 <InlineMath math="B', C'" /> を、<InlineMath math="B'" /> は <InlineMath math="B" /> と、<InlineMath math="C'" /> は <InlineMath math="C" /> と同じ側になるようにとる。Theorem 1.3-3 (c) により、横断線 <InlineMath math="AB" /> に関する錯角として <InlineMath math="\angle B'AB \equiv \angle ABC" />、横断線 <InlineMath math="AC" /> に関して <InlineMath math="\angle C'AC \equiv \angle ACB" /> である。<InlineMath math="A" /> における 3 つの角 <InlineMath math="\angle B'AB" />、<InlineMath math="\angle BAC" />、<InlineMath math="\angle CAC'" /> は直線 <InlineMath math="m" /> 上に並んで平角 <InlineMath math="180°" /> をなすから、<InlineMath math="\angle B + \angle A + \angle C = 180°" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面で、第 5 公準の内容を具体的な 2 直線で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.3-3 (第 5 公準の確認)">
                <p>直線 <InlineMath math="\ell : y = 0" /> と <InlineMath math="m : y = x/2 + 1" /> を、横断線 <InlineMath math="t : x = 0" />（<InlineMath math="\ell" /> と <InlineMath math="(0, 0)" />、<InlineMath math="m" /> と <InlineMath math="(0, 1)" /> で交わる）で切る。左側の内角は、<InlineMath math="(0, 0)" /> で <InlineMath math="90°" />、<InlineMath math="(0, 1)" /> で、ベクトル <InlineMath math="(0, -1)" /> と <InlineMath math="(-2, -1)/\sqrt{5}" /> のなす角 <InlineMath math="\arccos(1/\sqrt{5}) \approx 63.43°" /> である。その和 <InlineMath math="\approx 153.43° < 180°" /> であるから、第 5 公準より 2 直線は左側で交わるはずであり、実際に交点 <InlineMath math="(-2, 0)" /> が左側にある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、平行線公準をめぐる歴史と、その他の同値命題を紹介します。
            </p>

            <ContentBox type="remark" title="平行線公準の他の同値命題と歴史">
                <p>平行線公準は、長方形の存在、相似で合同でない三角形の存在（ウォリス）、すべての三角形の内角の和が <InlineMath math="180°" /> であること、三角形の外接円の存在（ボヤイ）など、多くの命題と同値です。サッケーリ、ランベルトらはこれらを否定して矛盾を導こうと試みましたが、矛盾は現れませんでした。ガウス、ボヤイ、ロバチェフスキーは 19 世紀前半に、平行線公準を否定しても矛盾のない幾何が成り立つことを独立に確信し、非ユークリッド幾何が誕生しました。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外角定理（Theorem 1.3-1）から、錯角が合同な 2 直線は平行であり、平行線は存在する。</li>
                    <li>中立幾何では三角形の内角の和は <InlineMath math="180°" /> 以下である（Theorem 1.3-2）。</li>
                    <li>プレイフェアの公理、第 5 公準、平行線の錯角が合同であることは、中立幾何で同値である（Theorem 1.3-3）。</li>
                    <li>ユークリッド幾何では三角形の内角の和は <InlineMath math="180°" /> である（Corollary 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
