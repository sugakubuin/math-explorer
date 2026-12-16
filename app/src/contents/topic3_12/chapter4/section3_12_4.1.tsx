import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function ConstructionOfProjectivePlane() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ユークリッド平面では、相異なる 2 点を通る直線はただ 1 本ですが、2 直線は交わるとは限りません（平行線があるため）。「平行線がなく、どの 2 直線も 1 点で交わる」という、点と直線の完全な対称性をもつ平面を作ることができれば、幾何学はずっと見通しがよくなります。これが射影平面です。ルネサンスの画家たちが遠近法で、平行線が地平線上の 1 点（消失点）に向かって収束して見えることに気づいたのが、その発端でした。この節では、射影平面を 2 通りの方法で構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限遠点の付加</h2>

            <p className="leading-relaxed">
                平行な直線に共通の「交点」を与えるため、各平行類に 1 つの点を付け加えます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (射影平面（無限遠点の付加）)">
                <p>ユークリッド平面 <InlineMath math="\mathbb{R}^2" /> の直線の、平行類（互いに平行な直線の全体）ごとに 1 つの点を付け加え、これを<b>無限遠点（point at infinity）</b>という。すべての無限遠点からなる集合を<b>無限遠直線（line at infinity）</b>とし、<InlineMath math="\ell_\infty" /> と書く。<InlineMath math="\mathbb{R}^2" /> の点と無限遠点を合わせたものを点、<InlineMath math="\mathbb{R}^2" /> の各直線に、その平行類の無限遠点を加えたものと <InlineMath math="\ell_\infty" /> を直線とする幾何を<b>射影平面（projective plane）</b>といい、<InlineMath math="\mathbb{P}^2" />、<InlineMath math="\mathbb{R}P^2" />、<InlineMath math="\mathbb{P}^2(\mathbb{R})" /> と書く。</p>
                <p className="mt-2">方向ベクトルが <InlineMath math="(a, b) \neq (0, 0)" /> である直線の平行類に対応する無限遠点を、<InlineMath math="[(a, b)]" /> と書く。<InlineMath math="c \neq 0" /> に対して <InlineMath math="(ca, cb)" /> も同じ平行類の方向ベクトルなので、<InlineMath math="[(ca, cb)] = [(a, b)]" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (平行線の交点)">
                <p>直線 <InlineMath math="y = 2x + 1" /> と <InlineMath math="y = 2x - 3" /> は平行で、どちらも方向ベクトル <InlineMath math="(1, 2)" /> をもつので、同じ平行類に属する。したがって、この 2 直線は、方向 <InlineMath math="(1, 2)" /> に対応する無限遠点 <InlineMath math="[(1, 2)]" /> で交わる。<InlineMath math="x" /> 軸に平行な直線はすべて、<InlineMath math="x" /> 軸方向の無限遠点を通る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影平面の基本的な性質は、点と直線の役割が完全に対称になることです。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (射影平面の結合性)">
                <p>射影平面 <InlineMath math="\mathbb{P}^2" /> では、次が成り立つ。</p>
                <p>(1) 相異なる 2 点を通る直線がただ 1 つ存在する。</p>
                <p>(2) 相異なる 2 直線はただ 1 点で交わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 2 点が有限点 <InlineMath math="P, Q" /> のとき、<InlineMath math="P, Q" /> を通る <InlineMath math="\mathbb{R}^2" /> の直線は 1 本で、それに無限遠点を加えた直線が求めるものである（<InlineMath math="\ell_\infty" /> は有限点を含まない）。有限点 <InlineMath math="P" /> と無限遠点 <InlineMath math="D" />（方向 <InlineMath math="d" />）のとき、<InlineMath math="D" /> を含む直線は <InlineMath math="\ell_\infty" /> か、方向 <InlineMath math="d" /> の直線で、<InlineMath math="P" /> を通るのは後者のうち <InlineMath math="P + \mathbb{R}d" /> だけである。2 点が無限遠点のとき、<InlineMath math="\mathbb{R}^2" /> の直線は無限遠点をちょうど 1 つしか含まないので、それらを通る直線は <InlineMath math="\ell_\infty" /> のみである。</p>
                <p>(2) 2 直線がともに <InlineMath math="\mathbb{R}^2" /> の直線の延長であるとき、平行でなければ有限点で 1 点のみ交わり、方向が異なるので共通の無限遠点はない。平行ならば有限点を共有せず、共通の無限遠点でただ 1 点で交わる。一方が <InlineMath math="\ell_\infty" /> のときは、他方の直線の無限遠点が唯一の共有点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原点を通る直線としての構成</h2>

            <p className="leading-relaxed">
                無限遠点を付け加える構成は、有限点と無限遠点を区別しており、対称性が見えにくい欠点があります。そこで、目の位置を原点に置いた遠近法の図を考えます。目から見た視線（原点を通る直線）の全体を点とすると、有限点と無限遠点が、同じ資格で現れます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (射影平面の線形代数的構成)">
                <p><InlineMath math="\mathbb{R}^3" /> の原点を通る直線（1 次元部分空間）の全体を<b>点</b>、原点を通る平面（2 次元部分空間）の全体を<b>直線</b>とし、点が直線上にあるとは、直線が平面に含まれることとする。この幾何も<b>射影平面</b>という。</p>
                <p className="mt-2">零でないベクトル <InlineMath math="v \in \mathbb{R}^3" /> が張る原点を通る直線 <InlineMath math="\{tv \mid t \in \mathbb{R}\}" /> を、<InlineMath math="\mathbb{R}v" /> と書く。たとえば <InlineMath math="\mathbb{R}(x, y, 1) = \{(tx, ty, t) \mid t \in \mathbb{R}\}" /> である。<InlineMath math="c \neq 0" /> ならば <InlineMath math="\mathbb{R}(cv) = \mathbb{R}v" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (平面 z = 1 との対応)">
                <p>原点を通る直線 <InlineMath math="\mathbb{R}(x, y, 1)" /> は、平面 <InlineMath math="z = 1" /> と点 <InlineMath math="(x, y, 1)" /> で 1 点で交わる。一方、<InlineMath math="z = 0" /> の平面内の直線 <InlineMath math="\mathbb{R}(a, b, 0)" /> は、平面 <InlineMath math="z = 1" /> と交わらず（平行）、方向 <InlineMath math="(a, b)" /> の「無限遠点」に対応する。たとえば <InlineMath math="\mathbb{R}(1, 2, 1)" /> は有限点 <InlineMath math="(1, 2)" /> に、<InlineMath math="\mathbb{R}(1, 2, 0)" /> は方向 <InlineMath math="(1, 2)" /> の無限遠点に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの構成が同じものを与えることを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (2 つの構成の同一視)">
                <p>対応</p>
                <BlockMath math="(x, y) \mapsto \mathbb{R}(x, y, 1), \qquad [(a, b)] \mapsto \mathbb{R}(a, b, 0)" />
                <p>は、Definition 4.1-1 の射影平面の点と、Definition 4.1-2 の射影平面の点の間の全単射で、直線も（直線 <InlineMath math="px + qy + r = 0" /> の延長は平面 <InlineMath math="px + qy + rz = 0" /> に、<InlineMath math="\ell_\infty" /> は平面 <InlineMath math="z = 0" /> に）対応し、結合関係を保つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原点を通る直線 <InlineMath math="\mathbb{R}(x, y, z)" /> は、<InlineMath math="z \neq 0" /> ならば <InlineMath math="\mathbb{R}(x/z, y/z, 1)" /> とただ 1 通りに書け、<InlineMath math="z = 0" /> ならば <InlineMath math="(x, y) \neq (0, 0)" /> で、方向 <InlineMath math="[(x, y)]" /> のスカラー倍を除いてただ 1 通りに決まる。よって対応は全単射である。</p>
                <p>原点を通る平面は <InlineMath math="px + qy + rz = 0" />（<InlineMath math="(p, q, r) \neq 0" />）と書ける。<InlineMath math="(p, q) \neq (0, 0)" /> のとき、有限点 <InlineMath math="(x, y)" /> がこの平面上にあることは <InlineMath math="px + qy + r = 0" /> と同値であり、無限遠点 <InlineMath math="[(a, b)]" /> が平面上にあることは <InlineMath math="pa + qb = 0" />、すなわち <InlineMath math="(a, b)" /> が直線 <InlineMath math="px + qy + r = 0" /> の方向 <InlineMath math="(q, -p)" /> に平行であることと同値である。したがって平面は、この直線の延長に対応する。<InlineMath math="(p, q) = (0, 0)" /> のときは平面 <InlineMath math="z = 0" /> で、無限遠点全体 <InlineMath math="\ell_\infty" /> に対応する。結合関係はいずれも保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                射影平面の構成が複数あるので、その本質を取り出して、公理として定式化します。これを満たすものを、抽象射影平面といいます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-3 (抽象射影平面)">
                <p>点の集合と直線の集合、および点が直線上にあるという関係が、次の 3 条件を満たすとき、<b>射影平面（projective plane）</b>という。</p>
                <p>(P1) 相異なる 2 点を通る直線がただ 1 つ存在する。</p>
                <p>(P2) 相異なる 2 直線はただ 1 点で交わる。</p>
                <p>(P3) どの 3 点も同一直線上にない 4 点が存在する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (ファノ平面)">
                <p>0 と 1 の 2 つの数だけを使い、加法と乗法を 2 で割った余りで行う（<InlineMath math="1 + 1 = 0" /> となる）数の体系を、<b>2 元体</b>といい、<InlineMath math="\mathbb{F}_2" /> と書く。<InlineMath math="\mathbb{F}_2" /> では 0 以外の数 1 で割り算ができ、加法と乗法は実数と同じ計算法則（結合法則・交換法則・分配法則）を満たす。そのため、<InlineMath math="\mathbb{F}_2" /> の元を成分とするベクトルについても、ベクトル空間・部分空間・次元・一次独立を実数の場合と同じように定義でき、次元公式も成り立つ。<InlineMath math="\mathbb{F}_2" /> 上の 3 次元空間 <InlineMath math="\mathbb{F}_2^3" /> で、零でないベクトルの 7 つを点とし、2 次元部分空間から零を除いた 7 つを直線とする。各直線は <InlineMath math="\{v, w, v + w\}" /> の形で 3 点を含み、各点は 3 本の直線上にある。</p>
                <p>(P1) 相異なる 2 点 <InlineMath math="v, w" /> は 2 次元部分空間 <InlineMath math="\{0, v, w, v + w\}" /> を張り、これが唯一の直線である。(P2) 相異なる 2 つの 2 次元部分空間の交わりの次元は、次元公式から <InlineMath math="2 + 2 - 3 = 1" /> で、零でない元をちょうど 1 つ含む。(P3) <InlineMath math="e_1, e_2, e_3, e_1 + e_2 + e_3" /> はどの 3 つも一次独立で、同一直線上にない。この 7 点 7 直線の射影平面を<b>ファノ平面（Fano plane）</b>という。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>ファノ平面の 7 点と 7 直線。</>}>
                <Fig4_1_1 />
            </Figure>

            <p className="leading-relaxed">
                射影平面の位相的な性質について補足します。
            </p>

            <ContentBox type="remark" title="対蹠点の同一視と向き付け不可能性">
                <p>原点を通る直線は、単位球面 <InlineMath math="S^2" /> と 2 点（対蹠点）で交わりますから、射影平面は、球面の対蹠点を同一視した空間 <InlineMath math="S^2/\{\pm 1\}" /> と位相的に同じです。この空間は、メビウスの帯を含む閉曲面で、向き付け不可能です。この見方は、§7.2 の楕円幾何の舞台となります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平行類ごとに無限遠点を加えると、射影平面が得られる。</li>
                    <li>射影平面では、2 点を通る直線がただ 1 つ、2 直線の交点がただ 1 つ存在し、点と直線が対称である（Theorem 4.1-1）。</li>
                    <li><InlineMath math="\mathbb{R}^3" /> の原点を通る直線と平面として構成しても同じものが得られる（Proposition 4.1-1）。</li>
                    <li>公理 (P1)〜(P3) を満たすものが抽象射影平面で、ファノ平面もその 1 つである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
