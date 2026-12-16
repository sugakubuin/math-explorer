import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LegendreRelation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">周期 <InlineMath math="\omega_1, \omega_2" /> と擬周期 <InlineMath math="\eta_1, \eta_2" /> は、独立ではありません。両者を結ぶ1本の関係式がルジャンドルの関係式です。証明は、<InlineMath math="\zeta" /> を基本周期平行四辺形の周に沿って積分するだけです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">格子を決めると、周期2個と擬周期2個の計4個の数が定まります。格子を指定する自由度は2つですから、4個の数の間には何か関係があってもおかしくありません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">関係式の証明</h2>

            <ContentBox type="theorem" title="Theorem 4.2-1 (ルジャンドルの関係式)">
                <p><InlineMath math="\mathrm{Im}(\omega_2/\omega_1) > 0" /> のとき、次が成り立つ。</p>
                <BlockMath math="\eta_1\omega_2 - \eta_2\omega_1 = 2\pi i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原点を内部に含む平行四辺形 <InlineMath math="P_a" /> をとる。向きの条件より、頂点 <InlineMath math="a, a + \omega_1, a + \omega_1 + \omega_2, a + \omega_2" /> の順は正の向きである。内部の極は <InlineMath math="0" /> だけなので <InlineMath math="\displaystyle \oint_{\partial P}\zeta\,dz = 2\pi i" /> である。向かい合う辺をまとめると、下と上の辺の寄与は</p>
                <BlockMath math="\int_a^{a+\omega_1}\bigl(\zeta(z) - \zeta(z + \omega_2)\bigr)dz = -\eta_2\omega_1" />
                <p>である。右と左の辺の寄与は同様に <InlineMath math="\eta_1\omega_2" /> となる。和をとれば結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明では、向かい合う辺の積分を組にします。<InlineMath math="\zeta" /> は周期的でないので打ち消し合わず、擬周期の分だけが残ります。それが留数定理の値と等しくなるのです。</p>

            <p className="leading-relaxed">右辺が格子の形によらない定数であることが、この関係式の要点です。</p>

            <ContentBox type="example" title="Example 4.2-1 (正方格子の擬周期)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + i\mathbb{Z}" /> では Example 4.1-2 より <InlineMath math="\eta_2 = -i\eta_1" /> である。関係式に代入すると <InlineMath math="2i\eta_1 = 2\pi i" /> となる。したがって次を得る。</p>
                <BlockMath math="\eta_1 = \pi, \quad \eta_2 = -i\pi" />
            </ContentBox>
            <p className="leading-relaxed">超越的な級数の値が、対称性と関係式だけから求まりました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関係式の右辺は <InlineMath math="0" /> でないので、左辺の4つの数には制約がつきます。ここから直ちにわかることを取り出します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">帰結</h2>

            <ContentBox type="corollary" title="Corollary 4.2-1 (擬周期の非自明性)">
                <p><InlineMath math="\eta_1" /> と <InlineMath math="\eta_2" /> が同時に <InlineMath math="0" /> になることはない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同時に <InlineMath math="0" /> なら、関係式の左辺が <InlineMath math="0" /> となり矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">格子の基底の取り方には自由度がありました。関係式がその自由度と両立することは、結果が基底でなく格子に付随する情報であることを示します。</p>

            <p className="leading-relaxed">基底を取り替えても、関係式は形を変えません。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (基底の取り替え)">
                <p><InlineMath math="\omega_2' = a\omega_2 + b\omega_1" />、<InlineMath math="\omega_1' = c\omega_2 + d\omega_1" />（<InlineMath math="ad - bc = 1" />）のとき、対応する擬周期 <InlineMath math="\eta_j'" /> について次が成り立つ。</p>
                <BlockMath math="\eta_1'\omega_2' - \eta_2'\omega_1' = \eta_1\omega_2 - \eta_2\omega_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>擬周期は周期について加法的なので、<InlineMath math="\eta_2' = a\eta_2 + b\eta_1" />、<InlineMath math="\eta_1' = c\eta_2 + d\eta_1" /> である。行列式の積の公式より、左辺は右辺の <InlineMath math="ad - bc = 1" /> 倍である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、<InlineMath math="(\omega, \eta)" /> の2つの組は、同じ変換を受けます。</p>

            <ContentBox type="example" title="Example 4.2-2 (六角格子の擬周期)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + \rho\mathbb{Z}" />（<InlineMath math="\rho = e^{2\pi i/3}" />）では <InlineMath math="\rho\Lambda = \Lambda" /> より <InlineMath math="\eta_2 = \rho^{-1}\eta_1" /> である。関係式は <InlineMath math="\eta_1(\rho - \rho^{-1}) = 2\pi i" />、すなわち <InlineMath math="\eta_1\cdot i\sqrt3 = 2\pi i" /> となり、<InlineMath math="\eta_1 = 2\pi/\sqrt3" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">実際の計算では、4つの量のうち3つがわかれば、残りの1つは関係式から決まります。数値計算の検算にも使える便利な式です。向きの条件を逆にすると、右辺の符号が変わることに注意してください。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円積分の関係式との対応">
                <p><InlineMath math="\omega_j" /> は第一種、<InlineMath math="\eta_j" /> は第二種の完全楕円積分で表せます。その言葉に直すと、本節の定理は第1章のルジャンドルの関係式（Theorem 1.2-3）になります。母数に関する微分の計算で示した恒等式が、ここでは留数定理の1行で説明されます。</p>
            </ContentBox>
            <p className="leading-relaxed">1本の簡単な恒等式が、超越的な4つの量を結びつけています。対称な格子では、この式だけで擬周期の値まで決まりました。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\eta_1\omega_2 - \eta_2\omega_1 = 2\pi i" /> が成り立つ（Theorem 4.2-1）。</li>
                    <li>対称な格子では、この関係式から擬周期が求まる。</li>
                    <li>関係式は <InlineMath math="\mathrm{SL}_2(\mathbb{Z})" /> の基底変換で不変である（Proposition 4.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
