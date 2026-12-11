import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function HyperbolicAxiomAndBasicProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                第 1 章で見たように、ユークリッドの第 5 公準（平行線公準）は、他の公理から独立です。この章では、平行線公準を否定した幾何、すなわち双曲幾何を調べます。この節では、中立幾何の公理に「平行線が複数本ある」という公理を付け加えて双曲幾何を定め、そこで成り立つ最初の性質を、中立幾何の定理だけを使って導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双曲平行線公理</h2>

            <p className="leading-relaxed">
                中立幾何（Definition 1.3-1）では、直線 <InlineMath math="\ell" /> の外の点 <InlineMath math="P" /> を通る <InlineMath math="\ell" /> の平行線は、少なくとも 1 本あります（Example 1.3-1）。平行線がちょうど 1 本であることを要請するのがユークリッド幾何で、2 本以上あることを要請するのが双曲幾何です。
            </p>

            <ContentBox type="axiom" title="Axiom 6.1-1 (双曲平行線公理)">
                <p>直線 <InlineMath math="\ell" /> と、<InlineMath math="\ell" /> 上にない点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線が、少なくとも 2 本存在する。</p>
                <p>中立幾何の公理にこの公理を加えた幾何を<b>双曲幾何（hyperbolic geometry）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (上半平面モデルでの確認)">
                <p>上半平面モデル（§6.2）で、直線 <InlineMath math="\ell" /> を虚軸、点を <InlineMath math="P = 1 + i" /> とする。垂直な半直線 <InlineMath math="\mathrm{Re}\,z = 1" /> は、<InlineMath math="\ell" /> と交わらない。また、中心 <InlineMath math="2" />、半径 <InlineMath math="\sqrt{2}" /> の半円（<InlineMath math="|1 + i - 2| = \sqrt{2}" /> より <InlineMath math="P" /> を通り、実軸との交点 <InlineMath math="2 \pm \sqrt{2}" /> はどちらも正）も、虚軸と交わらない。したがって <InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない測地線が 2 本ある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                実際には、2 本どころか、無限に多くの平行線が存在します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (無限に多くの平行線)">
                <p>双曲幾何では、直線 <InlineMath math="\ell" /> と <InlineMath math="\ell" /> 上にない点 <InlineMath math="P" /> に対し、<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線は、無限に多く存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P" /> から <InlineMath math="\ell" /> への垂線の足を <InlineMath math="Q" /> とし、<InlineMath math="P" /> を通り <InlineMath math="PQ" /> に垂直な直線を <InlineMath math="m" /> とする。<InlineMath math="m" /> と <InlineMath math="\ell" /> は、共通の垂線 <InlineMath math="PQ" /> に対する錯角が等しいので平行である（Corollary 1.3-1）。Axiom 6.1-1 により、<InlineMath math="P" /> を通る別の平行線 <InlineMath math="n" /> がある。<InlineMath math="n \neq m" /> であるから、<InlineMath math="n" /> は <InlineMath math="PQ" /> と <InlineMath math="90°" /> でない角をなす。<InlineMath math="n" /> の 2 本の半直線のうち、半直線 <InlineMath math="PQ" /> となす角 <InlineMath math="\theta" /> が <InlineMath math="90°" /> 未満であるものを <InlineMath math="n^+" /> とし、<InlineMath math="n^+" /> のある側を、直線 <InlineMath math="PQ" /> の側 <InlineMath math="S" /> とする。</p>
                <p><InlineMath math="\theta < \varphi < 90°" /> を満たす <InlineMath math="\varphi" /> に対し、側 <InlineMath math="S" /> に、半直線 <InlineMath math="PQ" /> と角 <InlineMath math="\varphi" /> をなす半直線 <InlineMath math="k^+" /> をとり、<InlineMath math="k^+" /> を含む直線を <InlineMath math="k" /> とする。<InlineMath math="k" /> が <InlineMath math="\ell" /> と交わらないことを示す。<InlineMath math="k" /> が <InlineMath math="\ell" /> と点 <InlineMath math="X" /> で交わるとする。</p>
                <p>(i) <InlineMath math="X \in k^+" /> のとき。半直線 <InlineMath math="n^+" /> は <InlineMath math="\angle QPX" /> の内部にある（<InlineMath math="\theta < \varphi" />）。横木定理（パッシュの公理の帰結）により、<InlineMath math="n^+" /> は線分 <InlineMath math="QX \subset \ell" /> と交わり、<InlineMath math="n \parallel \ell" /> に反する。</p>
                <p>(ii) <InlineMath math="X \notin k^+" /> のとき。<InlineMath math="X" /> は <InlineMath math="k" /> の反対側の半直線上にあり、三角形 <InlineMath math="PQX" /> で <InlineMath math="\angle Q = 90°" />、<InlineMath math="\angle QPX = 180° - \varphi > 90°" /> となって、内角の和が <InlineMath math="180°" /> を超え、Theorem 1.3-2 に反する。</p>
                <p>いずれも矛盾であるから、<InlineMath math="k" /> は <InlineMath math="\ell" /> と交わらない。<InlineMath math="\varphi" /> は区間 <InlineMath math="(\theta, 90°)" /> の無限に多くの値をとれるので、平行線は無限に多い。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                平行線の中で、境界にある 2 本は特別な役割をもちます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (極限平行線と超平行線)">
                <p><InlineMath math="P" /> から <InlineMath math="\ell" /> への垂線の足を <InlineMath math="Q" /> とする。<InlineMath math="P" /> を通り <InlineMath math="\ell" /> と交わらない直線のうち、半直線 <InlineMath math="PQ" /> となす角が最小となるもの（<InlineMath math="PQ" /> の両側に 1 本ずつ、計 2 本）を、<InlineMath math="\ell" /> の<b>極限平行線（limiting parallel）</b>といい、それ以外の平行線を<b>超平行線（ultraparallel）</b>という。<InlineMath math="P" /> と <InlineMath math="\ell" /> の距離を <InlineMath math="d = PQ" /> とするとき、<InlineMath math="PQ" /> と極限平行線のなす角 <InlineMath math="\Pi(d)" /> を<b>平行角（angle of parallelism）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (極限平行線の例)">
                <p>Example 6.1-1 で、虚軸 <InlineMath math="\ell" /> の両端点は <InlineMath math="0" /> と <InlineMath math="\infty" /> である。<InlineMath math="P = 1 + i" /> を通り、これらを端点とする測地線が極限平行線であり、<InlineMath math="\infty" /> を端点とするのは <InlineMath math="\mathrm{Re}\,z = 1" />、<InlineMath math="0" /> を端点とするのは、中心が <InlineMath math="c" /> で <InlineMath math="|c| = |1 + i - c|" /> を満たす半円、すなわち <InlineMath math="c^2 = (1 - c)^2 + 1" /> より <InlineMath math="c = 1" />、半径 <InlineMath math="1" /> の半円である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>上半平面モデルの虚軸 <InlineMath math="\ell" /> と、点 <InlineMath math="P=1+i" /> を通る 3 本の測地線。</>}>
                <Fig6_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中立幾何での基本的性質</h2>

            <p className="leading-relaxed">
                三角形の内角の和は、ユークリッド幾何では常に <InlineMath math="180°" /> ですが、中立幾何では <InlineMath math="180°" /> 以下であることしか分かりません（Theorem 1.3-2）。その不足分に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (欠損)">
                <p>三角形 <InlineMath math="ABC" /> の内角を <InlineMath math="\alpha, \beta, \gamma" /> とするとき、</p>
                <BlockMath math="\delta(ABC) = 180° - (\alpha + \beta + \gamma)" />
                <p>を<b>欠損（defect）</b>という。Theorem 1.3-2 により <InlineMath math="\delta(ABC) \geqq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (ユークリッド幾何での欠損)">
                <p>座標平面の三角形 <InlineMath math="(0, 0), (4, 0), (0, 3)" /> では、内角の和が <InlineMath math="180°" /> であるから（Corollary 1.3-2）<InlineMath math="\delta = 0" /> である。<InlineMath math="\delta > 0" /> の三角形が存在することが双曲幾何の特徴で、§6.3 で、<InlineMath math="\delta" /> が面積に比例することを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                欠損には、面積と同じ加法性があります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (欠損の加法性)">
                <p>三角形 <InlineMath math="ABC" /> の辺 <InlineMath math="BC" /> 上の内点 <InlineMath math="D" /> に対し、次が成り立つ。</p>
                <BlockMath math="\delta(ABC) = \delta(ABD) + \delta(ADC)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形 <InlineMath math="ABC" />、<InlineMath math="ABD" />、<InlineMath math="ADC" /> の内角の和をそれぞれ <InlineMath math="\sigma, \sigma_1, \sigma_2" /> とする。<InlineMath math="D" /> は <InlineMath math="BC" /> の内点なので <InlineMath math="\angle ADB + \angle ADC = 180°" /> であり、また <InlineMath math="D" /> は <InlineMath math="\angle BAC" /> の内部にあるので <InlineMath math="\angle BAD + \angle DAC = \angle BAC" /> である。したがって</p>
                <BlockMath math="\sigma_1 + \sigma_2 = \angle B + \angle C + \angle BAC + 180° = \sigma + 180°" />
                <p>となる。よって <InlineMath math="\delta(ABD) + \delta(ADC) = 360° - (\sigma_1 + \sigma_2) = 180° - \sigma = \delta(ABC)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次に、サッケーリが平行線公準の研究で用いた四角形を調べます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (サッケーリ四辺形)">
                <p>四角形 <InlineMath math="ABCD" /> が <InlineMath math="\angle A = \angle B = 90°" /> と <InlineMath math="AD = BC" /> を満たすとき、<InlineMath math="\angle D = \angle C" /> である。この定理は中立幾何で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>三角形 <InlineMath math="DAB" /> と <InlineMath math="CBA" /> で、<InlineMath math="DA = CB" />、<InlineMath math="\angle DAB = \angle CBA = 90°" />、<InlineMath math="AB" /> は共通であるから、SAS により合同で、<InlineMath math="DB = CA" /> を得る。次に、三角形 <InlineMath math="ADC" /> と <InlineMath math="BCD" /> で、<InlineMath math="AD = BC" />、<InlineMath math="AC = BD" />、<InlineMath math="DC" /> は共通であるから、SSS により合同で、<InlineMath math="\angle ADC = \angle BCD" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (座標での確認)">
                <p>座標平面で <InlineMath math="A = (0, 0)" />、<InlineMath math="B = (2, 0)" />、<InlineMath math="C = (2, 1)" />、<InlineMath math="D = (0, 1)" /> とすると、<InlineMath math="\angle A = \angle B = 90°" />、<InlineMath math="AD = BC = 1" /> で、頂角は <InlineMath math="\angle C = \angle D = 90°" /> である（ユークリッド幾何では長方形になる）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                サッケーリの四辺形の頂角が何度になるかで、3 つの幾何が区別されます。
            </p>

            <ContentBox type="remark" title="サッケーリの 3 つの仮説">
                <p>サッケーリの四辺形の頂角 <InlineMath math="\angle C = \angle D" /> について、直角・鈍角・鋭角の 3 つの場合が考えられます（サッケーリの 3 つの仮説）。直角の場合がユークリッド幾何です。鈍角の場合は、中立幾何の定理（Theorem 1.3-2）と矛盾します。鋭角の場合が双曲幾何です。サッケーリは、鋭角の仮説から矛盾を導こうとして多くの定理を証明しましたが、それらは実は双曲幾何の定理でした。双曲幾何では、すべての三角形の欠損が正であることを、§6.3 で面積公式として得ます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲幾何は、中立幾何に双曲平行線公理（平行線が 2 本以上）を加えたものである（Axiom 6.1-1）。</li>
                    <li>双曲幾何では、平行線は無限に多く存在する（Proposition 6.1-1）。</li>
                    <li>平行線は、極限平行線と超平行線に分かれ、極限平行線のなす角が平行角である（Definition 6.1-1）。</li>
                    <li>欠損は加法的である（Theorem 6.1-1）。</li>
                    <li>サッケーリ四辺形の頂角は等しい（Theorem 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
