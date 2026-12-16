import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticGeometry() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                球面幾何では、2 つの対蹠点を通る大円が無数にあるため、「相異なる 2 点を通る直線はただ 1 つ」という結合の公理が成り立ちません。この問題は、対蹠点を同一視することで解消されます。こうして得られる幾何が楕円幾何で、その空間は実射影平面と同じ集合になります。この節では、楕円平面を定義し、その結合性、距離、運動群を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円平面</h2>

            <p className="leading-relaxed">
                球面の対蹠点の組を、1 つの点とみなします。対蹠点は、球の中心に関して反対側にある点で、北極と南極が典型的な例です。こうしてできる空間の点は、原点を通る直線と 1 対 1 に対応します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (楕円平面)">
                <p><InlineMath math="S^2" /> の対蹠点 <InlineMath math="p, -p" /> を同一視した空間 <InlineMath math="S^2/\{\pm 1\} = \mathbb{R}P^2" /> を、点を対蹠点の組 <InlineMath math="[p] = \{p, -p\}" />、直線を大円の像、距離を</p>
                <BlockMath math="d([p], [q]) = \arccos|p \cdot q| \in [0, \pi/2]" />
                <p>と定めて、<b>楕円平面（elliptic plane）</b>、またその幾何を<b>楕円幾何（elliptic geometry）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (距離の計算)">
                <p><InlineMath math="p = (1, 0, 0)" />、<InlineMath math="q = (-1, 1, 0)/\sqrt{2}" /> では <InlineMath math="p \cdot q = -1/\sqrt{2}" /> であるから、<InlineMath math="d([p], [q]) = \arccos\dfrac{1}{\sqrt{2}} = \dfrac{\pi}{4}" /> である。球面距離は <InlineMath math="d(p, q) = 3\pi/4" /> だが、楕円平面では対蹠点 <InlineMath math="-q" /> との距離 <InlineMath math="\pi/4" /> をとる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                楕円平面では、結合の公理が、直線と交点の両方について成り立ちます。球面で 2 点を通る大円が無数にあったのは、2 点が対蹠点のときに限られました。対蹠点を 1 点とみなした後は、この例外がなくなります。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (楕円平面の結合性)">
                <p>楕円平面では、相異なる 2 点を通る直線がただ 1 つ存在し、相異なる 2 直線はただ 1 点で交わる。特に、平行線は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる 2 点 <InlineMath math="[p], [q]" /> では <InlineMath math="p \neq \pm q" /> で、<InlineMath math="p, q" /> は対蹠点でない相異なる点であるから、Proposition 7.1-1 により、それらを通る大円がただ 1 つあり、その像が求める直線である。また、相異なる 2 直線に対応する大円は、対蹠点の組 <InlineMath math="\{u, -u\}" /> でちょうど交わるので（Proposition 7.1-1）、楕円平面ではちょうど 1 点 <InlineMath math="[u]" /> で交わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                定義した距離が、距離の公理を満たすことを確かめます。距離の式で内積 <InlineMath math="p \cdot q" /> の絶対値をとるのは、代表元を <InlineMath math="p" /> から <InlineMath math="-p" /> に取り替えても、値が変わらないようにするためです。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (距離の公理)">
                <p><InlineMath math="d([p], [q])" /> は <InlineMath math="\mathbb{R}P^2" /> 上の距離関数をなし、その直径は <InlineMath math="\pi/2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定義から <InlineMath math="d \geqq 0" /> で、<InlineMath math="d = 0" /> は <InlineMath math="|p \cdot q| = 1" />、すなわち <InlineMath math="q = \pm p" /> と同値である。対称性は明らか。また <InlineMath math="\arccos|x| = \min(\arccos x, \arccos(-x))" /> より、</p>
                <BlockMath math="d([p], [q]) = \min\bigl(d(p, q),\, d(p, -q)\bigr)" />
                <p>である。三角不等式を示す。符号 <InlineMath math="\varepsilon, \varepsilon' \in \{\pm 1\}" /> を、<InlineMath math="d([p], [q]) = d(p, \varepsilon q)" />、<InlineMath math="d([q], [r]) = d(\varepsilon q, \varepsilon\varepsilon' r)" /> となるようにとると、Corollary 7.1-1 により</p>
                <BlockMath math="d(p, \varepsilon\varepsilon' r) \leqq d(p, \varepsilon q) + d(\varepsilon q, \varepsilon\varepsilon' r)" />
                <p>である。左辺は <InlineMath math="d([p], [r])" /> 以上であるから、三角不等式が従う。最後に <InlineMath math="|p \cdot q| \geqq 0" /> より <InlineMath math="d \leqq \pi/2" /> で、<InlineMath math="p \perp q" /> のとき等号が成り立つので、直径は <InlineMath math="\pi/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">楕円幾何の性質</h2>

            <p className="leading-relaxed">
                対蹠点を同一視する操作により、直線の長さや平面の面積が半分になります。単位球面では、大円の長さは <InlineMath math="2\pi" />、全面積は <InlineMath math="4\pi" /> でした。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (直線の長さと面積)">
                <p>楕円平面の直線の全長は <InlineMath math="\pi" />、平面の全面積は <InlineMath math="2\pi" /> である。また、半球に含まれる三角形の内角の和は <InlineMath math="\pi" /> より大きい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>大円の全長は <InlineMath math="2\pi" /> で、対蹠点の同一視により、直線の像は、その半分の長さ <InlineMath math="\pi" /> で 1 周する。球面の面積は <InlineMath math="4\pi" /> で、同一視により半分の <InlineMath math="2\pi" /> になる。楕円平面の三角形は、適当な半球に含まれる球面三角形と同一視できるので、Theorem 7.1-3 により、面積が <InlineMath math="\alpha + \beta + \gamma - \pi > 0" /> となり、内角の和は <InlineMath math="\pi" /> より大きい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (極線の例)">
                <p>点 <InlineMath math="[p]" /> に対し、<InlineMath math="p" /> に直交する平面 <InlineMath math="\{x : p \cdot x = 0\}" /> が定める大円の像を、<InlineMath math="[p]" /> の極線という。極線上の点 <InlineMath math="[q]" /> では <InlineMath math="p \cdot q = 0" /> より、<InlineMath math="d([p], [q]) = \pi/2" /> で、極線上のすべての点が <InlineMath math="[p]" /> から等距離にある。これは、射影幾何では、虚の二次曲線 <InlineMath math="x^2 + y^2 + z^2 = 0" />（行列 <InlineMath math="I" />）に関する極線であり、§5.4 に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                楕円平面の運動群は、3 次の直交群から得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-3 (楕円平面の運動群)">
                <p>直交群 <InlineMath math="O(3)" /> は、楕円平面に距離を保つ変換として作用し、その作用の核は <InlineMath math="\{\pm I\}" /> で、次が成り立つ。</p>
                <BlockMath math="O(3)/\{\pm I\} \cong SO(3)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q \in O(3)" /> は <InlineMath math="p \cdot q" /> を保ち、対蹠点の組を対蹠点の組に移すので、<InlineMath math="[p] \mapsto [Qp]" /> は well-defined で <InlineMath math="d" /> を保つ。作用の核は、すべての <InlineMath math="p" /> に対して <InlineMath math="Qp = \pm p" /> となる <InlineMath math="Q" /> で、すべてのベクトルが固有ベクトルである線形写像はスカラー倍であるから、<InlineMath math="Q = \lambda I" />、<InlineMath math="\lambda = \pm 1" /> である。次元が奇数 <InlineMath math="3" /> なので <InlineMath math="\det(-I) = -1" /> で、<InlineMath math="O(3) = SO(3) \times \{\pm I\}" /> であり、商は <InlineMath math="SO(3)" /> に同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-3 (回転の作用)">
                <p><InlineMath math="z" /> 軸まわりの角 <InlineMath math="\theta" /> の回転は、楕円平面の点 <InlineMath math="[1 : 0 : 0]" /> を <InlineMath math="[\cos\theta : \sin\theta : 0]" /> に移す。<InlineMath math="0 \leqq \theta \leqq \pi/2" /> のとき、距離は <InlineMath math="\arccos(\cos\theta) = \theta" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                楕円幾何は、ヒルベルトの公理系を、順序の公理の部分で満たさない点に注意します。
            </p>

            <ContentBox type="remark" title="楕円幾何と順序の公理">
                <p>楕円幾何では、直線が閉じた曲線で、直線上の 3 点のうち「どの点が他の 2 点の間にあるか」を定められません。したがって、順序の公理（Axiom 1.2-2）を満たしません。また、球面幾何と異なり、2 つの直線はちょうど 1 点で交わります。楕円幾何は、リーマンやクラインによって、第 5 公準の別の否定（平行線が存在しない）を満たす幾何として提案されました。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>楕円平面は、球面の対蹠点を同一視した <InlineMath math="\mathbb{R}P^2" /> で、距離は <InlineMath math="\arccos|p \cdot q|" /> で定める（Definition 7.2-1）。</li>
                    <li>相異なる 2 点を通る直線はただ 1 つで、相異なる 2 直線はただ 1 点で交わる（Theorem 7.2-1）。</li>
                    <li>直径は <InlineMath math="\pi/2" />、直線の全長は <InlineMath math="\pi" />、全面積は <InlineMath math="2\pi" /> である（Proposition 7.2-1、Proposition 7.2-2）。</li>
                    <li>運動群は <InlineMath math="O(3)/\{\pm I\} \cong SO(3)" /> である（Proposition 7.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
