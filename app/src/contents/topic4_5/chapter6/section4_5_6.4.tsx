import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function KKTConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">主問題と双対問題の解が同時に満たす条件を書き下すと、最適性の条件が連立の式になります。微分できない関数では、勾配を劣微分に置き換えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは、最適値どうしの関係を調べました。実際に解を求めるには、解が満たす方程式や不等式が必要です。鞍点という考え方が、主と双対の条件を1つにまとめます。</p>
            <p className="leading-relaxed">凸でない問題では、鞍点が存在するとは限りません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">鞍点条件</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (ラグランジュ関数の鞍点)">
                <p><InlineMath math="\bar{\lambda} \ge 0" /> をもつ <InlineMath math="(\bar{x}, \bar{\lambda}, \bar{\nu})" /> が、すべての <InlineMath math="x" />、<InlineMath math="\lambda \ge 0" />、<InlineMath math="\nu" /> で</p>
                <BlockMath math="L(\bar{x}, \lambda, \nu) \le L(\bar{x}, \bar{\lambda}, \bar{\nu}) \le L(x, \bar{\lambda}, \bar{\nu})" />
                <p>を満たすとき、<InlineMath math="L" /> の<b>鞍点（saddle point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (1変数の鞍点)">
                <p><InlineMath math="x \ge 1" /> のもとで <InlineMath math="x^2" /> を最小化する。<InlineMath math="f_1 = 1 - x" /> で <InlineMath math="L = x^2 + \lambda(1 - x)" /> である。<InlineMath math="(\bar{x}, \bar{\lambda}) = (1, 2)" /> では、<InlineMath math="L(1, \lambda) = 1" />、<InlineMath math="L(x, 2) = (x-1)^2 + 1 \ge 1" /> となり、鞍点である。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>ラグランジュ関数の鞍点。</>}>
                <Fig6_4_1 />
            </Figure>
            <p className="leading-relaxed">鞍点は、主と双対の解の組にほかなりません。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (鞍点定理)">
                <p><InlineMath math="(\bar{x}, \bar{\lambda}, \bar{\nu})" /> が鞍点であることは、<InlineMath math="\bar{x}" /> が主問題の最適解、<InlineMath math="(\bar{\lambda}, \bar{\nu})" /> が双対問題の最適解で、<InlineMath math="f_0(\bar{x}) = q(\bar{\lambda}, \bar{\nu})" /> となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sup_{\lambda\ge0,\nu}L(\bar{x}, \lambda, \nu)" /> は、<InlineMath math="\bar{x}" /> が実行可能ならば <InlineMath math="f_0(\bar{x})" />、そうでなければ <InlineMath math="+\infty" /> である。鞍点ならば第1の不等式よりこの上限は有限なので、<InlineMath math="\bar{x}" /> は実行可能で</p>
                <BlockMath math="f_0(\bar{x}) = L(\bar{x}, \bar{\lambda}, \bar{\nu}) = q(\bar{\lambda}, \bar{\nu})" />
                <p>となる（第2の不等式が右の等号を与える）。弱双対性より両者は最適である。逆に条件を仮定すると</p>
                <BlockMath math="q(\bar{\lambda},\bar{\nu}) \le L(\bar{x},\bar{\lambda},\bar{\nu}) \le f_0(\bar{x})" />
                <p>がすべて等号になり、鞍点の2つの不等式が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">鞍点では、主の変数について最小で、乗数について最大になっています。双方がこれ以上動かしても得をしない、釣り合いの状態です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">KKT条件</h2>
            <p className="leading-relaxed">鞍点の条件を、各変数の最適性の式に分解します。</p>

            <ContentBox type="definition" title="Definition 6.4-2 (KKT条件)">
                <p>次の4つを、<b>カルーシュ＝キューン＝タッカー条件（Karush-Kuhn-Tucker conditions、KKT条件）</b>という。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>主実行可能性：<InlineMath math="f_i(\bar{x}) \le 0" />、<InlineMath math="B\bar{x} = c" /></li>
                    <li>双対実行可能性：<InlineMath math="\bar{\lambda} \ge 0" /></li>
                    <li>相補性（相補スラック性）：<InlineMath math="\bar{\lambda}_if_i(\bar{x}) = 0" /></li>
                    <li>停留性：次の包含が成り立つ。</li>
                </ul>
                <BlockMath math="0 \in \partial f_0(\bar{x}) + \sum_i\bar{\lambda}_i\partial f_i(\bar{x}) + B^\top\bar{\nu}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (半平面への射影)">
                <p><InlineMath math="x_1 + x_2 \ge 2" /> のもとで <InlineMath math="\|x\|^2" /> を最小にする。停留性は <InlineMath math="2x - \lambda(1,1) = 0" /> で <InlineMath math="x_1 = x_2 = \lambda/2" /> となる。<InlineMath math="\lambda = 0" /> なら <InlineMath math="x = 0" /> で実行可能でないので、相補性より制約は等号になり、<InlineMath math="x = (1,1)" />、<InlineMath math="\lambda = 2" /> を得る。</p>
            </ContentBox>
            <p className="leading-relaxed">射影の例では、条件の式を解くことで解が直接求まりました。制約が有効かどうかで場合を分け、乗数の符号が正しいかを確かめる、という手順がよく使われます。</p>

            <p className="leading-relaxed">凸計画では、KKT条件が最適性の必要十分条件になります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (KKT定理)">
                <p>(1) KKT条件を満たす <InlineMath math="(\bar{x}, \bar{\lambda}, \bar{\nu})" /> があれば、<InlineMath math="\bar{x}" /> は最適解である。</p>
                <p>(2) スレーターの条件が成り立ち、<InlineMath math="\bar{x}" /> が最適解ならば、KKT条件を満たす <InlineMath math="(\bar{\lambda}, \bar{\nu})" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての関数は有限なので、Theorem 4.3-1 と Theorem 4.4-1 より、停留性は <InlineMath math="0 \in \partial_x L(\bar{x}, \bar{\lambda}, \bar{\nu})" /> と同じで、<InlineMath math="\bar{x}" /> が <InlineMath math="L(\cdot, \bar{\lambda}, \bar{\nu})" /> を最小にすることを意味する。</p>
                <p>(1) 相補性と実行可能性より <InlineMath math="L(\bar{x},\bar{\lambda},\bar{\nu}) = f_0(\bar{x})" /> なので、<InlineMath math="q(\bar{\lambda},\bar{\nu}) = f_0(\bar{x})" /> である。弱双対性より <InlineMath math="\bar{x}" /> は最適である。</p>
                <p>(2) Corollary 6.3-1 より、<InlineMath math="q(\bar{\lambda},\bar{\nu}) = f_0(\bar{x})" /> となる乗数がある。Theorem 6.4-1 より鞍点なので、<InlineMath math="\bar{x}" /> は <InlineMath math="L" /> を最小にする。また <InlineMath math="L(\bar{x},\bar{\lambda},\bar{\nu}) = f_0(\bar{x})" /> より <InlineMath math="\displaystyle \sum\bar{\lambda}_if_i(\bar{x}) = 0" /> で、各項は <InlineMath math="0" /> 以下なので相補性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">相補性は、余裕のある制約の価格が <InlineMath math="0" /> になることを意味します。使い切っていない資源には価値がない、という経済学の解釈もできます。</p>
            <p className="leading-relaxed">注水定理の名前は、深さの異なる器に水を注ぐと、水面の高さがそろうという図に由来します。解の形を図で思い浮かべると、どの成分が正になるかが理解しやすくなります。</p>

            <p className="leading-relaxed">乗数の相補性が働く、少し進んだ例を見ます。</p>

            <ContentBox type="example" title="Example 6.4-3 (注水定理)">
                <p><InlineMath math="x \ge 0" />、<InlineMath math="\displaystyle \sum x_i = 1" /> のもとで <InlineMath math="\displaystyle -\sum\log(a_i + x_i)" />（<InlineMath math="a_i > 0" />）を最小にする。KKT条件を解くと、定数 <InlineMath math="\kappa" /> により</p>
                <BlockMath math="x_i = \max(\kappa - a_i, 0)" />
                <p>となり、<InlineMath math="\kappa" /> は <InlineMath math="\displaystyle \sum x_i = 1" /> で定まる。深さ <InlineMath math="a_i" /> の底をもつ容器に水を注ぐ形で、通信路の電力配分に現れる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="非凸の場合との違い">
                <p>滑らかな非凸問題でも、KKT条件は適切な制約想定のもとで必要条件になります。しかし十分条件ではありません。凸性があるからこそ、式を解くだけで大域的な最適解が得られます。</p>
            </ContentBox>
            <p className="leading-relaxed">KKT条件は、凸でスレーターの条件があれば、解の必要十分条件です。次節では、鞍点の考え方を、2人のゲームの問題に広げます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鞍点は、主と双対の最適解で値が一致する組である（Theorem 6.4-1）。</li>
                    <li>KKT条件は、実行可能性、相補性、停留性からなる（Definition 6.4-2）。</li>
                    <li>凸計画では、KKT条件は十分で、スレーターの条件のもとで必要である（Theorem 6.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
