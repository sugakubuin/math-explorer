import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function ImmersionsAndEmbeddings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">はめ込みは局所的には「折れ曲がらずに置く」写像ですが、全体としては像が自分と交わったり、限りなく自分に近づいたりします。像がきれいな部分図形になる条件を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲線を平面に描くとき、各点で速度が <InlineMath math="0" /> でなくても、線が交差することがあります。局所的な条件だけでは、像全体の形は保証されません。位相の条件を追加します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込み</h2>

            <ContentBox type="definition" title="Definition 3.3-1 (埋め込み)">
                <p>はめ込み <InlineMath math="F : N \to M" /> が、像 <InlineMath math="F(N)" />（部分空間の位相）への同相写像であるとき、<b>埋め込み（embedding）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (8の字曲線)">
                <p><InlineMath math="\beta : (-\pi,\pi) \to \mathbb{R}^2" />、<InlineMath math="\beta(t) = (\sin 2t, \sin t)" /> は単射なはめ込みである。しかし像は8の字の形のコンパクト集合で、定義域はコンパクトでない。よって像への同相写像ではなく、埋め込みではない。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>8 の字曲線。</>}>
                <Fig3_3_1 />
            </Figure>
            <p className="leading-relaxed">単射なはめ込みでも埋め込みとは限りません。定義域がコンパクトな場合は、この違いがなくなります。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (コンパクトな場合)">
                <p><InlineMath math="N" /> がコンパクトならば、単射なはめ込み <InlineMath math="F : N \to M" /> は埋め込みである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F : N \to F(N)" /> はコンパクト空間からハウスドルフ空間への連続な全単射なので、同相写像である（2-5 位相空間論 の Theorem 7.3-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コンパクト性があれば、閉集合の像は閉集合になります。そのため、逆写像の連続性が自動的に得られます。定義域がコンパクトでないと、像の端が別の場所に近づくことがあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">部分多様体</h2>
            <p className="leading-relaxed">多様体の中の「平らに置かれた」部分集合を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (部分多様体)">
                <p><InlineMath math="M" /> を <InlineMath math="n" /> 次元とする。部分集合 <InlineMath math="S" /> の各点 <InlineMath math="p" /> に、<InlineMath math="M" /> のチャート <InlineMath math="(U,\varphi)" /> で</p>
                <BlockMath math="\varphi(U \cap S) = \varphi(U) \cap (\mathbb{R}^k \times \{0\})" />
                <p>となるものがとれるとき、<InlineMath math="S" /> を <InlineMath math="k" /> 次元の<b>部分多様体（submanifold）</b>、または埋め込まれた部分多様体という。このチャートを <InlineMath math="S" /> に適合したチャートという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (グラフ)">
                <p>滑らかな <InlineMath math="f : \mathbb{R}^k \to \mathbb{R}^{n-k}" /> のグラフは部分多様体である。微分同相写像 <InlineMath math="(x,y) \mapsto (x, y - f(x))" /> が適合したチャートになる。</p>
            </ContentBox>
            <p className="leading-relaxed">適合したチャートの最初の <InlineMath math="k" /> 成分を <InlineMath math="S" /> の座標にすると、座標変換は滑らかです。よって <InlineMath math="S" /> は <InlineMath math="k" /> 次元の滑らかな多様体で、包含写像は埋め込みになります。接空間 <InlineMath math="T_pS" /> は、包含写像の微分の像として <InlineMath math="T_pM" /> の部分空間と同一視します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (値域の制限)">
                <p><InlineMath math="S \subset M" /> を部分多様体とする。滑らかな <InlineMath math="G : P \to M" /> の像が <InlineMath math="S" /> に含まれるならば、<InlineMath math="G" /> は <InlineMath math="S" /> への写像としても滑らかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> の位相は部分空間の位相なので、<InlineMath math="G : P \to S" /> は連続である。適合したチャートで、<InlineMath math="G" /> の座標表示の後ろ <InlineMath math="n-k" /> 成分は <InlineMath math="0" /> で、前の <InlineMath math="k" /> 成分は滑らかである。これが <InlineMath math="S" /> への写像の座標表示である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">埋め込みの像は、必ず部分多様体になります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (埋め込みの像)">
                <p><InlineMath math="F : N \to M" /> が埋め込みならば、<InlineMath math="F(N)" /> は部分多様体で、<InlineMath math="F : N \to F(N)" /> は微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = F(p)" /> とする。Corollary 3.2-1 (1) より、<InlineMath math="p" /> の近傍 <InlineMath math="W" /> と <InlineMath math="q" /> のチャート <InlineMath math="(V,\psi)" /> で <InlineMath math="F" /> は <InlineMath math="x \mapsto (x,0)" /> となる。<InlineMath math="F" /> は像への同相写像なので <InlineMath math="F(W)" /> は <InlineMath math="F(N)" /> の開集合で、<InlineMath math="M" /> の開集合 <InlineMath math="O" /> により <InlineMath math="F(W) = O \cap F(N)" /> と書ける。<InlineMath math="V" /> を <InlineMath math="O" /> に含まれる小さい近傍に縮め、その座標の前半が <InlineMath math="W" /> の座標の範囲に入るようにすると、<InlineMath math="V \cap F(N)" /> は後半の座標が <InlineMath math="0" /> の点の全体になる。よって部分多様体である。<InlineMath math="F : N \to F(N)" /> は Proposition 3.3-2 より滑らかな全単射で、微分は同型なので、Corollary 3.1-1 より微分同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">部分多様体の定義は、適当な座標をとれば、いくつかの座標が <InlineMath math="0" /> という形で切り取られることを要求します。多様体の中に、平らな部分空間が入っているのと局所的に同じです。</p>

            <p className="leading-relaxed">像が部分多様体にならない、単射なはめ込みの例を挙げます。</p>

            <ContentBox type="example" title="Example 3.3-3 (トーラス上の直線)">
                <p><InlineMath math="F : \mathbb{R} \to T^2" />、<InlineMath math="F(t) = (e^{it}, e^{i\alpha t})" /> は、<InlineMath math="\alpha" /> が無理数なら単射なはめ込みである。<InlineMath math="\alpha" /> の整数倍の小数部分は区間内で稠密なので、像は <InlineMath math="T^2" /> で稠密になる。像の点の近くには無数の枝が集まり、部分多様体ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="埋め込み定理への展望">
                <p>すべての <InlineMath math="n" /> 次元の滑らかな多様体は、<InlineMath math="\mathbb{R}^{2n}" /> に埋め込めます（ホイットニーの埋め込み定理）。つまり抽象的に定義した多様体も、ユークリッド空間の中の図形として実現できます。証明は微分トポロジーで扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">本節では、部分多様体を写像の像として得る方法を調べました。次節では、方程式の解の集合、つまり逆像として得る方法を扱います。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>埋め込みは、像への同相写像でもあるはめ込みである（Definition 3.3-1）。</li>
                    <li>部分多様体は、局所的に座標部分空間として置かれた部分集合である（Definition 3.3-2）。</li>
                    <li>埋め込みの像は部分多様体になる（Theorem 3.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
