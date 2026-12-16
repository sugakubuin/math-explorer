import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function PoincareModels() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                双曲幾何の公理が矛盾しないことは、実際にそのモデルを構成することで示されます。ここでは、複素数を使った 2 つのモデル、上半平面モデルとポアンカレ円板モデルを導入します。どちらのモデルも、点は複素平面の開領域の点、直線は円弧や半直線で、等長変換は複素数のメビウス変換で与えられます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上半平面モデル</h2>

            <p className="leading-relaxed">
                まず、上半平面の点と直線を次のように定めます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (上半平面モデル)">
                <p>集合</p>
                <BlockMath math="\mathbb{H} = \{\, z \in \mathbb{C} : \mathrm{Im}\,z > 0 \,\}" />
                <p>を点の集合とし、実軸に直交する半円（中心が実軸上にある）と、実軸に垂直な半直線を<b>直線（測地線, geodesic）</b>とするモデルを、<b>上半平面モデル（upper half-plane model）</b>という。実軸 <InlineMath math="\mathbb{R}" /> と <InlineMath math="\infty" /> を<b>理想境界</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (測地線の計算)">
                <p><InlineMath math="1 + i" /> と <InlineMath math="3 + i" /> を通る測地線を求める。中心 <InlineMath math="c" /> は実軸上にあり、<InlineMath math="|1 + i - c|^2 = (1 - c)^2 + 1" /> と <InlineMath math="|3 + i - c|^2 = (3 - c)^2 + 1" /> が等しいので <InlineMath math="c = 2" /> で、半径は <InlineMath math="\sqrt{2}" />、測地線は半円 <InlineMath math="|z - 2| = \sqrt{2}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="1+i" /> と <InlineMath math="3+i" /> を通る測地線。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">
                このモデルでは、「相異なる 2 点を通る直線がただ 1 つ」という結合の公理が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (結合の公理)">
                <p><InlineMath math="\mathbb{H}" /> の相異なる 2 点を通る測地線は、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 点 <InlineMath math="z, w" /> の実部が等しいとき、<InlineMath math="z, w" /> を通る垂直半直線がある。中心 <InlineMath math="c" /> の半円が <InlineMath math="z = x + iy_1" />、<InlineMath math="w = x + iy_2" /> を通るとすると、<InlineMath math="(x - c)^2 + y_1^2 = (x - c)^2 + y_2^2" /> より <InlineMath math="y_1 = y_2" /> となって矛盾するので、測地線はこの垂直半直線のみである。</p>
                <p>実部が異なるときは、垂直半直線は両方を通れない。半円の中心 <InlineMath math="c" /> は、<InlineMath math="|z - c| = |w - c|" /> を満たす実軸上の点、すなわち線分 <InlineMath math="zw" /> の垂直二等分線と実軸の交点である。<InlineMath math="zw" /> は鉛直でないので垂直二等分線は水平でなく、実軸とちょうど 1 点で交わる。よって <InlineMath math="c" /> が一意に決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                このモデルの等長変換を与えるのは、実数を係数とするメビウス変換です。
            </p>

            <ContentBox type="definition" title="Definition 6.2-2 (実メビウス変換)">
                <p><InlineMath math="ad - bc = 1" /> を満たす実数 <InlineMath math="a, b, c, d" /> に対し、</p>
                <BlockMath math="g(z) = \frac{az + b}{cz + d}" />
                <p>を<b>実メビウス変換</b>といい、その全体の群を <InlineMath math="PSL_2(\mathbb{R})" /> と書く。これは 3-2 複素解析I の Definition 8.2-1 のメビウス変換の特別な場合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (生成元)">
                <p><InlineMath math="z \mapsto z + 1" />（平行移動、<InlineMath math="(a, b, c, d) = (1, 1, 0, 1)" />）、<InlineMath math="z \mapsto 2z" />（拡大、<InlineMath math="a = \sqrt{2}" />、<InlineMath math="d = 1/\sqrt{2}" />）、<InlineMath math="z \mapsto -1/z" />（<InlineMath math="a = d = 0" />、<InlineMath math="b = -1" />、<InlineMath math="c = 1" />）は、いずれも <InlineMath math="ad - bc = 1" /> を満たす。<InlineMath math="z = i" /> の像は、それぞれ <InlineMath math="i + 1" />、<InlineMath math="2i" />、<InlineMath math="i" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                実メビウス変換は、上半平面とその測地線を保ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (メビウス変換と上半平面)">
                <p><InlineMath math="PSL_2(\mathbb{R})" /> の元は、<InlineMath math="\mathbb{H}" /> を <InlineMath math="\mathbb{H}" /> に移し、測地線を測地線に移す。また、<InlineMath math="PSL_2(\mathbb{R})" /> は <InlineMath math="\mathbb{H}" /> に推移的に作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = \dfrac{az + b}{cz + d}" /> に対し、<InlineMath math="ad - bc = 1" /> より</p>
                <BlockMath math="\mathrm{Im}\,g(z) = \frac{\mathrm{Im}\,z}{|cz + d|^2}" />
                <p>である。したがって <InlineMath math="g" /> は <InlineMath math="\mathbb{H}" /> を <InlineMath math="\mathbb{H}" /> に移す。メビウス変換は円と直線を円または直線に移し（3-2 複素解析I の Theorem 8.2-1）、正則で <InlineMath math="g' \neq 0" /> なので等角である。さらに係数が実数なので <InlineMath math="\mathbb{R} \cup \{\infty\}" /> を自分自身に移す。実軸に直交する円（または直線）は、実軸に直交する円（または直線）に移るから、測地線は測地線に移る。</p>
                <p>推移性を示す。任意の <InlineMath math="x + iy \in \mathbb{H}" /> に対し、</p>
                <BlockMath math="g = \begin{pmatrix} \sqrt{y} & x/\sqrt{y} \\ 0 & 1/\sqrt{y} \end{pmatrix}" />
                <p>（行列式 <InlineMath math="1" />）は <InlineMath math="g(i) = \dfrac{\sqrt{y}\,i + x/\sqrt{y}}{1/\sqrt{y}} = x + iy" /> を満たす。よって任意の点を <InlineMath math="i" /> から移せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な変換で、像を計算してみます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (像の計算)">
                <p><InlineMath math="g(z) = \dfrac{z + 1}{z + 2}" />（<InlineMath math="ad - bc = 2 - 1 = 1" />）に対し、</p>
                <BlockMath math="g(i) = \frac{(1 + i)(2 - i)}{5} = \frac{3 + i}{5}" />
                <p>で、<InlineMath math="\mathrm{Im} = 1/5 = 1/|i + 2|^2" /> となり、Theorem 6.2-1 の公式と一致する。虚軸は端点 <InlineMath math="0, \infty" /> をもつ測地線で、<InlineMath math="g(0) = 1/2" />、<InlineMath math="g(\infty) = 1" /> であるから、その像は <InlineMath math="(1/2, 1)" /> を直径とする半円（中心 <InlineMath math="3/4" />、半径 <InlineMath math="1/4" />）である。<InlineMath math="g(i)" /> がこの半円上にあることは、<InlineMath math="(3/5 - 3/4)^2 + (1/5)^2 = 1/16" /> で確認できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ円板モデル</h2>

            <p className="leading-relaxed">
                上半平面を単位円板に写すと、もう 1 つのモデルが得られます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-3 (円板モデルとケーリー変換)">
                <p>単位円板</p>
                <BlockMath math="\mathbb{D} = \{\, w \in \mathbb{C} : |w| < 1 \,\}" />
                <p>を点の集合とし、直径と、単位円に直交する円弧を直線とするモデルを、<b>ポアンカレ円板モデル（Poincaré disk model）</b>という。<b>ケーリー変換</b></p>
                <BlockMath math="C(z) = \frac{z - i}{z + i}" />
                <p>により、<InlineMath math="\mathbb{H}" /> と <InlineMath math="\mathbb{D}" /> を同一視する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (ケーリー変換の値)">
                <p><InlineMath math="C(i) = 0" />、<InlineMath math="C(0) = \dfrac{-i}{i} = -1" />、<InlineMath math="C(\infty) = 1" />、<InlineMath math="C(1) = \dfrac{1 - i}{1 + i} = \dfrac{(1 - i)^2}{2} = -i" /> である。虚軸上の点 <InlineMath math="ti" /> は <InlineMath math="C(ti) = \dfrac{t - 1}{t + 1}" /> に移るので、虚軸は実軸上の直径 <InlineMath math="(-1, 1)" /> に移る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ケーリー変換が、2 つのモデルを正しく結びつけることを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (ケーリー変換)">
                <p><InlineMath math="C" /> は <InlineMath math="\mathbb{H}" /> から <InlineMath math="\mathbb{D}" /> への全単射で、測地線を測地線に移し、実軸を単位円に移す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|C(z)| < 1" /> は <InlineMath math="|z - i| < |z + i|" />、すなわち <InlineMath math="z" /> が <InlineMath math="i" /> の方が <InlineMath math="-i" /> より近いこと、つまり <InlineMath math="\mathrm{Im}\,z > 0" /> と同値である。また、実数 <InlineMath math="x" /> では <InlineMath math="|x - i| = |x + i|" /> より <InlineMath math="|C(x)| = 1" /> で、実軸は単位円に移る。逆写像 <InlineMath math="w \mapsto i(1 + w)/(1 - w)" /> があるので全単射である。</p>
                <p>メビウス変換は円を円（または直線）に移し、等角である。したがって、実軸に直交する円（または直線）は、単位円に直交する円（または直線）に移る。単位円に直交する直線は、原点を通る直線、すなわち直径である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                円板モデルの等長変換は、単位円板の自己等角写像です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-3 (円板の自己写像)">
                <p><InlineMath math="|a| < 1" />、<InlineMath math="\theta \in \mathbb{R}" /> に対し、次の写像は <InlineMath math="\mathbb{D}" /> を <InlineMath math="\mathbb{D}" /> に移し、測地線を測地線に移す。</p>
                <BlockMath math="w \mapsto e^{i\theta}\,\frac{w - a}{1 - \bar{a}w}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>展開すると</p>
                <BlockMath math="|1 - \bar{a}w|^2 - |w - a|^2 = (1 - |a|^2)(1 - |w|^2)" />
                <p>が成り立つ。<InlineMath math="|w| < 1" /> のとき右辺は正であるから、<InlineMath math="\left|\dfrac{w - a}{1 - \bar{a}w}\right| < 1" /> となり、<InlineMath math="\mathbb{D}" /> が <InlineMath math="\mathbb{D}" /> に移る。<InlineMath math="|w| = 1" /> のときは右辺が <InlineMath math="0" /> で、単位円は単位円に移る。この写像はメビウス変換なので円と角を保ち（3-2 複素解析I の Proposition 8.2-3）、単位円に直交する円や直径を、単位円に直交する円や直径に移す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                円板モデルの角度について補足します。
            </p>

            <ContentBox type="remark" title="等角モデルとエッシャーの『円の極限』">
                <p>円板モデルでは、2 つの測地線のなす角が、ユークリッド的な角（接線のなす角）と一致します。この性質をもつモデルを等角モデルといいます。したがって、双曲平面の図形の角を、円板の図形から直接読み取ることができます。エッシャーの『円の極限』は、円板モデルでの双曲平面の正則な敷き詰めを、絵にしたものとして知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>上半平面モデルの直線は、実軸に直交する半円と垂直半直線で、相異なる 2 点を通る直線は一意に決まる（Proposition 6.2-1）。</li>
                    <li><InlineMath math="PSL_2(\mathbb{R})" /> は <InlineMath math="\mathbb{H}" /> に推移的に作用し、測地線を保つ（Theorem 6.2-1）。</li>
                    <li>ケーリー変換は、上半平面モデルと円板モデルを結ぶ（Proposition 6.2-2）。</li>
                    <li>円板モデルの自己写像は <InlineMath math="e^{i\theta}(w - a)/(1 - \bar{a}w)" /> で与えられる（Proposition 6.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
