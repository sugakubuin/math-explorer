import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CoordinateModelsOfAxioms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                公理系が「意味をもつ」ことを保証するには、モデルを構成して公理がすべて成り立つことを確かめる必要があります（Proposition 1.1-1）。ユークリッド幾何の標準的なモデルは、デカルトの座標平面 <InlineMath math="\mathbb{R}^2" /> です。この節では、まず体 <InlineMath math="K" /> 上の座標平面を一般に定義して結合の公理と平行線の公理を確かめ、次に <InlineMath math="\mathbb{R}^2" /> で順序と合同の公理を確かめます。線形代数（2-1 線形代数学II の内積と直交性）がここで幾何学の公理系を実現する道具として働きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体上の座標平面</h2>

            <p className="leading-relaxed">
                結合の公理と平行線の公理は、順序や距離を使わず、1 次方程式の解の様子だけで述べられます。したがって実数体に限らず、任意の体の上で座標平面を考えることができます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (体上の座標平面)">
                <p>体 <InlineMath math="K" /> に対し、<InlineMath math="K^2" /> の元を<b>点</b>、<InlineMath math="(a, b) \neq (0, 0)" /> として</p>
                <BlockMath math="\{(x, y) \in K^2 : ax + by + c = 0\}" />
                <p>と表される集合を<b>直線</b>とする幾何を、<InlineMath math="K" /> 上の<b>座標平面（coordinate plane）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (有限体上の座標平面)">
                <p><InlineMath math="K = \mathbb{F}_2" />（2 元体）のとき、座標平面の点は <InlineMath math="(0, 0), (1, 0), (0, 1), (1, 1)" /> の 4 点で、直線は <InlineMath math="x = 0, x = 1, y = 0, y = 1, x + y = 0, x + y = 1" /> の 6 本であり、各直線はちょうど 2 点を含む。これは Example 1.1-2 の 4 点モデルと一致する。<InlineMath math="K = \mathbb{F}_3" /> では 9 点、12 本の直線で、各直線は 3 点を含む。</p>
            </ContentBox>

            <p className="leading-relaxed">
                座標平面では、ヒルベルトの結合の公理と平行線の公理が、体の公理だけから成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (結合の公理と平行線の公理)">
                <p>任意の体 <InlineMath math="K" /> 上の座標平面で、Axiom 1.2-1 (I1)〜(I3) と Axiom 1.2-4 (V) が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(I1) 相異なる 2 点 <InlineMath math="P_1 = (x_1, y_1)" />、<InlineMath math="P_2 = (x_2, y_2)" /> に対し、直線 <InlineMath math="ax + by + c = 0" /> が両方を通る条件は <InlineMath math="a(x_2 - x_1) + b(y_2 - y_1) = 0" /> と <InlineMath math="c = -ax_1 - by_1" /> である。<InlineMath math="(a, b)" /> は <InlineMath math="(y_1 - y_2, x_2 - x_1)" /> のスカラー倍に限られ、直線として同一であるから、ただ 1 つ存在する。</p>
                <p>(I2) 直線 <InlineMath math="ax + by + c = 0" /> で <InlineMath math="b \neq 0" /> ならば <InlineMath math="x = 0, 1" /> に対し <InlineMath math="y = -c/b, -(a + c)/b" /> で相異なる 2 点が得られる。<InlineMath math="b = 0" /> のときは <InlineMath math="a \neq 0" /> であり、<InlineMath math="x" /> と <InlineMath math="y" /> の役割を入れ替える。</p>
                <p>(I3) 3 点 <InlineMath math="(0, 0), (1, 0), (0, 1)" /> は、前の 2 点を通る直線 <InlineMath math="y = 0" /> が <InlineMath math="(0, 1)" /> を通らないので、同一直線上にない。</p>
                <p>(V) 直線 <InlineMath math="\ell : ax + by + c = 0" /> と点 <InlineMath math="P = (p, q)" /> をとる。係数が <InlineMath math="(a, b)" /> と比例しない直線 <InlineMath math="a'x + b'y + c' = 0" /> では <InlineMath math="ab' - a'b \neq 0" /> であるから連立方程式の解がただ 1 つ存在し、<InlineMath math="\ell" /> と交わる。係数が比例する直線は <InlineMath math="ax + by + c' = 0" /> の形で、<InlineMath math="c' \neq c" /> のとき <InlineMath math="\ell" /> と交わらない。<InlineMath math="P" /> を通るものは <InlineMath math="c' = -ap - bq" /> の 1 本だけで、<InlineMath math="P \notin \ell" /> ならば <InlineMath math="c' \neq c" /> である。したがって平行線は高々 1 本（ちょうど 1 本）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                有限体上の例で、(V) を具体的に確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (3 元体上の平行線)">
                <p><InlineMath math="\mathbb{F}_3^2" /> で直線 <InlineMath math="\ell : x + y = 0" /> と点 <InlineMath math="P = (1, 1)" />（<InlineMath math="1 + 1 = 2 \neq 0" /> なので <InlineMath math="P \notin \ell" />）をとる。<InlineMath math="P" /> を通る直線は 4 本あり、それぞれ <InlineMath math="y = 1" />（<InlineMath math="\ell" /> と <InlineMath math="(2, 1)" /> で交わる）、<InlineMath math="x = 1" />（<InlineMath math="(1, 2)" /> で交わる）、<InlineMath math="y = x" />（<InlineMath math="(0, 0)" /> で交わる）、<InlineMath math="x + y = 2" />（交わらない）である。<InlineMath math="\ell" /> と交わらないのは最後の 1 本だけで、(V) と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\mathbb{R}^2" /> のモデルとしての確認</h2>

            <p className="leading-relaxed">
                残る公理（順序と合同）には、実数の大小関係と内積が必要です。そこで <InlineMath math="K = \mathbb{R}" /> とし、点の間の関係、線分の合同、角の大きさを次のように定めます。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.4-2 (<InlineMath math="\mathbb{R}^2" /> の順序と合同)</span>}>
                <p><InlineMath math="\mathbb{R}^2" /> の点 <InlineMath math="A, B, C" /> について、ある <InlineMath math="0 < t < 1" /> で</p>
                <BlockMath math="B = (1 - t)A + tC" />
                <p>が成り立つとき、<InlineMath math="A * B * C" /> と定める。線分 <InlineMath math="AB" /> と <InlineMath math="A'B'" /> は距離 <InlineMath math="|A - B| = |A' - B'|" /> が等しいとき合同とする。角 <InlineMath math="\angle BAC" /> の大きさは</p>
                <BlockMath math="\cos\angle BAC = \frac{(B - A) \cdot (C - A)}{|B - A|\,|C - A|}" />
                <p>で定まる <InlineMath math="[0, \pi]" /> の値とし、大きさが等しい角を合同とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (角の計算)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (1, 0)" />、<InlineMath math="C = (1, 1)" /> とすると、<InlineMath math="\overrightarrow{AB} = (1, 0)" />、<InlineMath math="\overrightarrow{AC} = (1, 1)" /> の内積は <InlineMath math="1" />、長さは <InlineMath math="1" /> と <InlineMath math="\sqrt{2}" /> であるから <InlineMath math="\cos\angle BAC = 1/\sqrt{2}" />、すなわち <InlineMath math="\angle BAC = 45°" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この定義のもとで、まず §1.2 で最も使いにくかったパッシュの公理が、1 次関数の符号の議論に帰着されることを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (パッシュの公理)">
                <p><InlineMath math="\mathbb{R}^2" /> で、Axiom 1.2-2 (II4)（パッシュの公理）が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直線 <InlineMath math="\ell" /> を <InlineMath math="f(x, y) = ax + by + c = 0" /> とし、<InlineMath math="A, B, C \notin \ell" /> とする。線分 <InlineMath math="AB" /> 上の点 <InlineMath math="(1 - t)A + tB" /> での <InlineMath math="f" /> の値は <InlineMath math="(1 - t)f(A) + tf(B)" /> で、<InlineMath math="t" /> の 1 次式である。これが <InlineMath math="0 < t < 1" /> で零になるのは、<InlineMath math="f(A)" /> と <InlineMath math="f(B)" /> が異符号のとき、かつそのときに限る。したがって、<InlineMath math="\ell" /> が辺 <InlineMath math="AB" /> と交わることは <InlineMath math="f(A)f(B) < 0" /> と同値である。</p>
                <p>さて <InlineMath math="\ell" /> が辺 <InlineMath math="AB" /> と交わるとすると <InlineMath math="f(A)" /> と <InlineMath math="f(B)" /> は異符号である。<InlineMath math="f(C) \neq 0" /> の符号は、どちらか一方と異なるから、<InlineMath math="f(A)f(C) < 0" /> または <InlineMath math="f(B)f(C) < 0" /> となり、<InlineMath math="\ell" /> は辺 <InlineMath math="CA" /> または <InlineMath math="BC" /> と交わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                合同の公理のうち、最も内容が深い (III5)（SAS）は、余弦定理から従います。余弦定理は、内積の双線形性（2-1 線形代数学II）だけから得られる定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (余弦定理と SAS)">
                <p><InlineMath math="\mathbb{R}^2" /> の三角形 <InlineMath math="ABC" /> について、次が成り立つ。</p>
                <BlockMath math="|BC|^2 = |AB|^2 + |AC|^2 - 2|AB||AC|\cos A" />
                <p>したがって、2 つの三角形で 2 辺とそのはさむ角がそれぞれ合同ならば、残りの辺と角も合同である（Axiom 1.2-3 (III5)）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = B - A" />、<InlineMath math="v = C - A" /> とおくと <InlineMath math="BC = |u - v|" /> で、内積の双線形性より <InlineMath math="|u - v|^2 = |u|^2 + |v|^2 - 2u \cdot v" /> である。角の定義より <InlineMath math="u \cdot v = |u||v|\cos A" /> であるから、第 1 の式を得る。</p>
                <p>2 辺 <InlineMath math="|AB| = |A'B'|" />、<InlineMath math="|AC| = |A'C'|" /> とそのはさむ角 <InlineMath math="\angle A = \angle A'" /> が等しいとき、第 1 の式から <InlineMath math="|BC| = |B'C'|" /> である。さらに頂点 <InlineMath math="B" /> での余弦定理より</p>
                <BlockMath math="\cos B = \frac{|AB|^2 + |BC|^2 - |AC|^2}{2|AB||BC|}" />
                <p>であり、右辺は <InlineMath math="B'" /> についても同じ値となるので <InlineMath math="\angle B = \angle B'" />。<InlineMath math="\angle C" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な 2 つの三角形で、SAS の結論を確かめます。
            </p>

            <ContentBox type="example" title="Example 1.4-4 (SAS の確認)">
                <p><InlineMath math="A = (0, 0)" />、<InlineMath math="B = (3, 0)" />、<InlineMath math="C = (0, 4)" /> と <InlineMath math="A' = (1, 1)" />、<InlineMath math="B' = (1, 4)" />、<InlineMath math="C' = (-3, 1)" /> をとる。<InlineMath math="\overrightarrow{A'B'} = (0, 3)" />、<InlineMath math="\overrightarrow{A'C'} = (-4, 0)" /> より <InlineMath math="|AB| = |A'B'| = 3" />、<InlineMath math="|AC| = |A'C'| = 4" /> で、内積はどちらも <InlineMath math="0" />（直角）である。余弦定理から <InlineMath math="|BC|^2 = 9 + 16 = 25" />、<InlineMath math="|B'C'|^2 = |(-4, -3)|^2 = 25" /> で、<InlineMath math="|BC| = |B'C'| = 5" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                結局、<InlineMath math="\mathbb{R}^2" /> は結合・順序・合同・平行の公理のモデルになります。連続の公理を含めた全公理のモデルであることの背景を、補足します。
            </p>

            <ContentBox type="remark" title="範疇性と他のモデル">
                <p>ヒルベルトの全公理（連続の公理 (IV2) を含む）を満たすモデルは、同型を除いて <InlineMath math="\mathbb{R}^2" /> ただ 1 つであることが知られています（範疇性）。一方、完全性の公理を除くと、有理数の平方根を次々に付け加えた順序体（ピタゴラス体）の上の座標平面など、複数のモデルが得られます。Example 1.2-3 の <InlineMath math="\mathbb{Q}^2" /> は、そのような拡大が不十分なため合同の公理も満たしません。このように、公理の 1 つを落とすことで得られるモデルが、各公理の独立性を示す道具になります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>任意の体 <InlineMath math="K" /> 上の座標平面は、結合の公理と平行線の公理を満たす（Proposition 1.4-1）。</li>
                    <li><InlineMath math="\mathbb{R}^2" /> では、パッシュの公理は 1 次関数の符号の議論に帰着される（Proposition 1.4-2）。</li>
                    <li>余弦定理により SAS が成り立つ（Theorem 1.4-1）。</li>
                    <li><InlineMath math="\mathbb{R}^2" /> はヒルベルトの公理系のモデルであり、公理系は（相対的に）無矛盾である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
