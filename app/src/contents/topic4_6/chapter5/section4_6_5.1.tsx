import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CotangentBundle() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数の変化率は、方向（接ベクトル）を与えると数を返します。この「接ベクトルを測る側」が余接ベクトルです。多重線形代数学の双対空間を、各点の接空間に適用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接ベクトルは動く方向を表すものでした。それに対して、方向を受け取って数を返すものも重要です。関数の勾配は、本来はこちらの側の対象です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">余接空間</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (余接空間)">
                <p>接空間 <InlineMath math="T_pM" /> の双対空間を <InlineMath math="p" /> における<b>余接空間（cotangent space）</b>といい、<InlineMath math="T_p^*M" /> と書く。その元を<b>余接ベクトル（cotangent vector）</b>、または余ベクトルという。座標ベクトル <InlineMath math="\partial/\partial x^i" /> の双対基底を <InlineMath math="dx^1, \ldots, dx^n" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (平面の余ベクトル)">
                <p><InlineMath math="\omega = 2\,dx - dy \in T_p^*\mathbb{R}^2" /> は、<InlineMath math="v = a\,\partial_x + b\,\partial_y" /> に <InlineMath math="\omega(v) = 2a - b" /> を対応させる。<InlineMath math="dx(\partial_x) = 1" />、<InlineMath math="dx(\partial_y) = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">多重線形代数学より、双対基底は双対空間の基底です。したがって余ベクトルは <InlineMath math="\displaystyle \omega = \sum\omega(\partial/\partial x^i)\,dx^i" /> と表されます。座標を取り替えると、基底の変換則は接ベクトルと逆の向きになります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (余ベクトルの変換則)">
                <p>2つの局所座標の重なりで、次が成り立つ。</p>
                <BlockMath math="dy^j = \sum_{i=1}^n\frac{\partial y^j}{\partial x^i}\,dx^i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺を <InlineMath math="\partial/\partial x^l" /> で評価する。右辺は <InlineMath math="\partial y^j/\partial x^l" /> である。左辺は、Corollary 2.2-1 より <InlineMath math="\displaystyle dy^j\bigl(\sum_m(\partial y^m/\partial x^l)\,\partial/\partial y^m\bigr) = \partial y^j/\partial x^l" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">余ベクトルの変換則は、接ベクトルのものと逆の形をしています。両者を組み合わせた値が座標によらないように、互いに打ち消し合う規則になるのです。</p>
            <p className="leading-relaxed">物理では、接ベクトルの成分を反変、余ベクトルの成分を共変と呼び分けます。添字の上下の位置は、この変換の違いを表しています。式の添字の位置を確かめると、誤りを防げます。</p>

            <p className="leading-relaxed">極座標で、この変換則を確かめます。</p>

            <ContentBox type="example" title="Example 5.1-2 (極座標の余ベクトル)">
                <p><InlineMath math="x = r\cos\theta" />、<InlineMath math="y = r\sin\theta" /> では、次のようになる。</p>
                <BlockMath math="\begin{aligned} dx &= \cos\theta\,dr - r\sin\theta\,d\theta, \\ dy &= \sin\theta\,dr + r\cos\theta\,d\theta \end{aligned}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接束と同じように、余接空間をすべて集めたものも多様体になります。違いは、座標変換の成分部分に、ヤコビ行列の逆の転置が現れることだけです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">余接束</h2>

            <ContentBox type="theorem" title="Theorem 5.1-1 (余接束)">
                <p><InlineMath math="\displaystyle T^*M = \bigsqcup_pT_p^*M" /> は階数 <InlineMath math="n" /> のベクトル束である。これを<b>余接束（cotangent bundle）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チャートの上で、余ベクトルに <InlineMath math="dx^i" /> に関する成分を対応させる。Proposition 5.1-1 より、成分の変換行列は、ヤコビ行列の逆行列の転置で、点に滑らかに依存する。Theorem 4.1-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接ベクトルの成分はヤコビ行列で、余ベクトルの成分はその逆の転置で変換します。両者の組合せ <InlineMath math="\displaystyle \omega(v) = \sum\omega_iv^i" /> は、座標によらない数になります。物理で反変・共変と呼ぶ区別はこれです。</p>

            <ContentBox type="remark" title="解析力学の相空間">
                <p>力学で、位置 <InlineMath math="q" /> の空間を多様体 <InlineMath math="M" /> とすると、運動量 <InlineMath math="\displaystyle p = \sum p_i\,dq^i" /> は余ベクトルです。位置と運動量の組の全体は余接束 <InlineMath math="T^*M" /> で、これを相空間といいます。ハミルトン力学は、この余接束の上のベクトル場の理論として定式化されます。</p>
            </ContentBox>
            <p className="leading-relaxed">内積がなければ、余ベクトルと接ベクトルを同一視することはできません。次節では、余接束の切断である1次微分形式と、その積分を扱います。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>余接空間は接空間の双対で、<InlineMath math="dx^i" /> が基底をなす（Definition 5.1-1）。</li>
                    <li>余ベクトルの基底は、<InlineMath math="\displaystyle dy^j = \sum(\partial y^j/\partial x^i)\,dx^i" /> と変換する（Proposition 5.1-1）。</li>
                    <li>余接空間の全体はベクトル束になる（Theorem 5.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
