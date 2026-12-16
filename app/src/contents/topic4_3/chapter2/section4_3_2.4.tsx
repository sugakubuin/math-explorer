import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LiouvilleTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円関数は、周期性のために強い制約を受けます。リウヴィルは、この制約を4つの定理にまとめました。以下の4定理は、第3章以降のすべての証明の基本道具です。</p>

            <p className="leading-relaxed">順に見ていきます。前の定理を使って次の定理を示す場面にも注目してください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">楕円関数は基本領域の上の振る舞いで完全に決まります。そのため、基本領域の境界で積分をすると、向かい合う辺の寄与が打ち消し合います。この単純な事実から、4つの定理がすべて導かれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">第1定理と第2定理</h2>

            <ContentBox type="theorem" title="Theorem 2.4-1 (リウヴィルの第1定理)">
                <p>極をもたない楕円関数は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が整関数なら、<InlineMath math="P_0" /> の閉包で有界である。周期性より <InlineMath math="\mathbb{C}" /> 全体で有界となり、リウヴィルの定理から定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、2つの楕円関数の差や比が定数であることを示すのに使います。</p>

            <ContentBox type="example" title="Example 2.4-1 (主要部で決まること)">
                <p>2つの楕円関数 <InlineMath math="f, g" /> が同じ極をもち、各極で主要部が一致するとする。<InlineMath math="f - g" /> は極をもたないので定数である。</p>
            </ContentBox>
            <p className="leading-relaxed">以下、<InlineMath math="f" /> の零点と極が境界に乗らないように <InlineMath math="a" /> を選び、<InlineMath math="P = P_a" /> の境界を正の向きに回ります。</p>

            <p className="leading-relaxed">境界を一周する積分では、向かい合う辺を逆向きにたどります。関数が周期的なので、2つの辺の寄与は大きさが等しく符号が反対になります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (リウヴィルの第2定理)">
                <p>楕円関数の、基本周期平行四辺形内の留数の和は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>留数定理より、留数の和は <InlineMath math="\displaystyle \frac{1}{2\pi i}\oint_{\partial P}f\,dz" /> である。向かい合う辺では <InlineMath math="f" /> の値が等しく、積分の向きが逆なので、積分は打ち消し合う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、極の様子に直ちに制限がつきます。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (1位の極1つの不可能性)">
                <p>基本周期平行四辺形内にただ1つの1位の極をもつ楕円関数は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような極の留数は <InlineMath math="0" /> でないので、Theorem 2.4-2 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、定数でない楕円関数は、重複度を込めて2個以上の極をもちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">留数についての制限がわかりました。次は、零点の側の情報です。対数微分を使うと、同じ積分の方法で零点と極を数えられます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">第3定理と第4定理</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (楕円関数の位数)">
                <p>定数でない楕円関数 <InlineMath math="f" /> の、基本周期平行四辺形内の極の個数（重複度を込める）を <InlineMath math="f" /> の<b>位数（order）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (sn の位数)">
                <p><InlineMath math="\mathrm{sn}" /> は格子 <InlineMath math="4K\mathbb{Z} + 2iK'\mathbb{Z}" /> に関して、基本平行四辺形内に2個の1位の極をもち、位数は <InlineMath math="2" /> である。極の位置は第7章で確認する。</p>
            </ContentBox>
            <p className="leading-relaxed">零点と極の個数は一致します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-3 (リウヴィルの第3定理)">
                <p>定数でない楕円関数 <InlineMath math="f" /> の位数を <InlineMath math="n" /> とすると、任意の <InlineMath math="c \in \mathbb{C}" /> に対し、<InlineMath math="f(z) = c" /> の解は基本周期平行四辺形内に重複度を込めて <InlineMath math="n" /> 個ある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f'/(f - c)" /> は楕円関数である。Theorem 2.4-2 より、その留数の和は <InlineMath math="0" /> である。偏角の原理より、この和は <InlineMath math="f - c" /> の零点の個数から極の個数を引いたものである。<InlineMath math="f - c" /> の極の個数は <InlineMath math="n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">最後の定理は、零点と極の位置そのものを制限します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-4 (リウヴィルの第4定理)">
                <p>定数でない楕円関数の、基本周期平行四辺形内の零点を <InlineMath math="a_1, \ldots, a_n" />、極を <InlineMath math="b_1, \ldots, b_n" />（重複度を込める）とすると、次が成り立つ。</p>
                <BlockMath math="\sum_{k=1}^na_k \equiv \sum_{k=1}^nb_k \pmod{\Lambda}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>留数定理より、両辺の差は <InlineMath math="\displaystyle I = \frac{1}{2\pi i}\oint_{\partial P}zf'/f\,dz" /> である。辺 <InlineMath math="[a, a + \omega_1]" /> と向かい合う辺をまとめると、<InlineMath math="z" /> の値が <InlineMath math="\omega_2" /> だけ異なるので</p>
                <BlockMath math="-\frac{\omega_2}{2\pi i}\int_a^{a + \omega_1}\frac{f'(z)}{f(z)}\,dz" />
                <p>となる。<InlineMath math="f(a + \omega_1) = f(a)" /> より、この積分は <InlineMath math="2\pi i" /> の整数倍である。残りの2辺からは <InlineMath math="\omega_1" /> の整数倍が現れる。よって <InlineMath math="I \in \Lambda" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、零点と極の位置が自由には選べないことを示しています。</p>

            <ContentBox type="example" title="Example 2.4-3 (位数2の楕円関数)">
                <p>位数 <InlineMath math="2" /> の楕円関数 <InlineMath math="f" /> が <InlineMath math="0" /> に2位の極をもつとする。<InlineMath math="f(z) = c" /> の2解 <InlineMath math="a_1, a_2" /> は <InlineMath math="a_1 + a_2 \equiv 0" /> を満たす。つまり解は <InlineMath math="\pm a" /> の組で現れる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="アーベルの定理との一致">
                <p>Theorem 2.4-4 は、4-2 複素解析II の Theorem 9.6-2（アーベルの定理）を種数 <InlineMath math="1" /> に適用した必要性の部分です。逆に、この条件を満たす零点と極をもつ楕円関数が存在することは、第4章で <InlineMath math="\sigma" /> 関数を使って具体的に示します。</p>
            </ContentBox>
            <p className="leading-relaxed">4つの定理は、楕円関数の存在する形を強く制限します。何を作れないかがわかったので、次章では、制限を満たす最も簡単な関数を実際に構成します。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極のない楕円関数は定数で、留数の和は <InlineMath math="0" /> である（Theorem 2.4-1、Theorem 2.4-2）。</li>
                    <li>位数 <InlineMath math="n" /> の楕円関数は、各値をちょうど <InlineMath math="n" /> 回とる（Definition 2.4-1、Theorem 2.4-3）。</li>
                    <li>零点の和と極の和は、格子を法として一致する（Theorem 2.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
