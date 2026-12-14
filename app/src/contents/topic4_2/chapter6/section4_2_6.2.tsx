import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_2 } from '../figures/Figures';

export default function HyperbolicMetric() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">円板の自己同型は、ユークリッドの長さを保ちません。しかし、長さの測り方を取り替えると、すべての自己同型が合同変換になります。この測り方がポアンカレの双曲計量です。</p>

            <p className="leading-relaxed">計量を定義し、それが自己同型で保たれることを確かめたうえで、曲率を計算するという順に進みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">自己同型は円板の対称性ですから、それで変わらない長さの測り方があれば、幾何学が展開できます。境界に近づくほど長さを大きく測ることが、その鍵になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ計量</h2>
            <p className="leading-relaxed">領域の各点で長さの倍率 <InlineMath math="\lambda(z) > 0" /> を指定したものを<b>共形計量（conformal metric）</b>といい、<InlineMath math="ds = \lambda(z)|dz|" /> と書きます。曲線の長さは <InlineMath math="\int\lambda(\gamma(t))|\gamma'(t)|\,dt" /> です。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (双曲計量)">
                <p>単位円板上の共形計量</p>
                <BlockMath math="ds = \frac{2\,|dz|}{1 - |z|^2}" />
                <p>を<b>ポアンカレ計量</b>または<b>双曲計量（hyperbolic metric）</b>という。2乗した形では <InlineMath math="ds^2 = 4|dz|^2/(1-|z|^2)^2" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (半径の長さ)">
                <p>原点から <InlineMath math="r \in (0,1)" /> までの線分の双曲的な長さは</p>
                <BlockMath math="\int_0^r \frac{2\,dt}{1 - t^2} = \log\frac{1+r}{1-r}" />
                <p>である。<InlineMath math="r \to 1" /> で発散するので、円周は無限に遠い。</p>
            </ContentBox>
            <p className="leading-relaxed">定数 <InlineMath math="2" /> は、曲率が <InlineMath math="-1" /> になるように選んでいます。次の性質が、この計量の存在理由です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (自己同型不変性)">
                <p><InlineMath math="f \in \mathrm{Aut}(\mathbb{D})" /> は、すべての <InlineMath math="z" /> で次を満たし、曲線の双曲的な長さを保つ。</p>
                <BlockMath math="\frac{|f'(z)|}{1 - |f(z)|^2} = \frac{1}{1 - |z|^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>回転は明らかである。<InlineMath math="\varphi_a(z) = (z-a)/(1-\overline{a}z)" /> では</p>
                <BlockMath math="\varphi_a'(z) = \frac{1 - |a|^2}{(1 - \overline{a}z)^2}" />
                <p>で、Theorem 6.1-2 の証明の恒等式 <InlineMath math="1 - |\varphi_a|^2 = (1-|a|^2)(1-|z|^2)/|1-\overline{a}z|^2" /> と合わせると等式を得る。長さの保存は、合成の微分則と積分の定義から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">円板で定義した計量は、ほかのモデルに移すこともできます。計算の目的に応じて、都合のよいモデルを選びます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">上半平面モデル</h2>
            <p className="leading-relaxed">ケーリー変換で上半平面に移すと、計量はさらに簡単な形になります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (上半平面の双曲計量)">
                <p>ケーリー変換 <InlineMath math="C(z) = (z - i)/(z + i)" /> でポアンカレ計量を引き戻すと、<InlineMath math="\mathbb{H}" /> の計量</p>
                <BlockMath math="ds = \frac{|dz|}{\mathrm{Im}\,z}" />
                <p>になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C'(z) = 2i/(z+i)^2" /> で、<InlineMath math="1 - |C(z)|^2 = 4\,\mathrm{Im}\,z/|z+i|^2" /> である。よって</p>
                <BlockMath math="\frac{2|C'(z)|}{1 - |C(z)|^2} = \frac{1}{\mathrm{Im}\,z}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">上半平面の等長変換には、平行移動と拡大が含まれます。</p>

            <ContentBox type="example" title="Example 6.2-2 (水平線分と垂直線分)">
                <p><InlineMath math="\mathbb{H}" /> で高さ <InlineMath math="y" /> の位置にある長さ <InlineMath math="1" /> の水平線分の双曲的な長さは <InlineMath math="1/y" /> である。虚軸上の <InlineMath math="i" /> から <InlineMath math="iy" />（<InlineMath math="y > 1" />）までの長さは <InlineMath math="\log y" /> である。<InlineMath math="z \mapsto 4z" /> は長さを変えない。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>水平線分と垂直線分の双曲的な長さ。</>}>
                <Fig6_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">長さの測り方が定まったので、この空間がどのように曲がっているかを調べます。平面や球面と比べることで、双曲幾何の特徴がはっきりします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率と等長変換群</h2>
            <p className="leading-relaxed">共形計量の曲がり具合は、次の量で測ります。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (ガウス曲率)">
                <p>共形計量 <InlineMath math="ds = \lambda|dz|" />（<InlineMath math="\lambda" /> は <InlineMath math="C^2" /> 級）の<b>ガウス曲率（Gaussian curvature）</b>を</p>
                <BlockMath math="K = -\frac{\Delta\log\lambda}{\lambda^2}" />
                <p>と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (3つの定曲率)">
                <p><InlineMath math="\lambda = 1" /> では <InlineMath math="K = 0" /> である。<InlineMath math="\lambda = 2/(1+|z|^2)" />（球面）では <InlineMath math="K = 1" /> である。<InlineMath math="\lambda = 1/y" />（上半平面）では <InlineMath math="\Delta\log\lambda = \Delta(-\log y) = 1/y^2" /> なので <InlineMath math="K = -1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、双曲計量を保つ写像を決定します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (等長変換群)">
                <p><InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への向きを保つ微分同相で、双曲計量を保つもの全体は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Aut}(\mathbb{D})" /> が計量を保つことは Theorem 6.2-1 である。逆に <InlineMath math="f" /> が計量を保つ向き保存の微分同相とする。共形計量は各点でユークリッド内積の正の定数倍だから、<InlineMath math="f" /> の微分はユークリッド内積の定数倍の変換となり、向きを保つので回転と拡大である。よって <InlineMath math="f" /> は向き付きの角を保ち、Theorem 4.1-1 より正則である。したがって <InlineMath math="f \in \mathrm{Aut}(\mathbb{D})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">向きを反転する <InlineMath math="z \mapsto \overline{z}" /> も計量を保ちます。これを合わせると、等長変換群の全体になります。</p>

            <ContentBox type="remark" title="非ユークリッド幾何のモデル">
                <p>この計量では、1本の直線外の点を通って交わらない直線が無数に引けます。ユークリッドの平行線公理が成り立たない幾何が矛盾なく存在することを、このモデルは示しています。ボーヤイとロバチェフスキーが発見した幾何に、ベルトラミ、クライン、ポアンカレが具体的なモデルを与えました。</p>
            </ContentBox>
            <p className="leading-relaxed">円板や上半平面は、平面とは異なる曲がった空間としての構造をもちます。次節では、正則写像がこの構造とどう関わるかを調べます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双曲計量 <InlineMath math="2|dz|/(1-|z|^2)" /> は円板の自己同型で不変である（Theorem 6.2-1）。</li>
                    <li>上半平面では <InlineMath math="|dz|/\mathrm{Im}\,z" /> の形になる（Proposition 6.2-1）。</li>
                    <li>曲率は <InlineMath math="-1" /> で、向きを保つ等長変換群は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> である（Theorem 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
