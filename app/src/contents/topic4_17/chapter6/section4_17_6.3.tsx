import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuousTimeChains() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">時間が連続に流れる場合、次の移動がいつ起こるかも偶然です。待っている客の数は、客が来たときや、対応が終わったときに変化し、その時刻はばらばらです。このような過程で、将来が現在の状態だけで決まるものが、連続時間マルコフ連鎖です。</p>

            <p className="leading-relaxed">「1回の移動の確率」はもう使えません。代わりに、単位時間あたりの移りやすさである生成行列を使います。この節では、ポアソン過程を時計にした構成を使うことで、離散時間の結果をそのまま活用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">遷移半群と生成行列</h2>

            <p className="leading-relaxed">移動の速さを表す行列を定めます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (生成行列)">
                <p><InlineMath math="S" /> 上の行列 <InlineMath math="Q = (q(x,y))" /> で、<InlineMath math="x \neq y" /> では <InlineMath math="q(x,y) \geq 0" />、各行の和が <InlineMath math="0" /> のものを<b>生成行列</b>（generator matrix）、または <InlineMath math="Q" /> 行列という。<InlineMath math="q(x) = -q(x,x)" /> を状態 <InlineMath math="x" /> を離れる<b>速さ</b>という。このコースでは <InlineMath math="q(x) \leq \Lambda" /> となる定数 <InlineMath math="\Lambda" /> があるとする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (2状態の生成行列)">
                <p>稼働 <InlineMath math="0" /> と故障 <InlineMath math="1" /> の間を、故障の速さ <InlineMath math="a" />、修理の速さ <InlineMath math="b" /> で移る生成行列は次のとおりである。</p>
                <BlockMath math="Q = \begin{pmatrix} -a & a \\ b & -b \end{pmatrix}" />
            </ContentBox>

            <p className="leading-relaxed">速さに上限があると、有限の時間内に無限回跳ぶことが起こりません。<InlineMath math="R = I + Q/\Lambda" /> は確率行列になります。強度 <InlineMath math="\Lambda" /> のポアソン過程 <InlineMath math="N(t)" /> と、遷移確率行列 <InlineMath math="R" /> の連鎖 <InlineMath math="(Y_n)" /> を独立にとり、<InlineMath math="X_t = Y_{N(t)}" /> と定めます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (遷移半群)">
                <p>次の行列を定める。</p>
                <BlockMath math="P(t) = \sum_{n=0}^{\infty} e^{-\Lambda t} \frac{(\Lambda t)^n}{n!} R^n" />
                <p className="mt-2"><InlineMath math="X" /> は、時刻 <InlineMath math="0 = t_0 < t_1 < \cdots < t_m" /> の値の確率が、初期分布と <InlineMath math="P(t_i - t_{i-1})" /> の成分の積になる。また <InlineMath math="P(s+t) = P(s) P(t)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重ならない区間の跳びの回数は独立なポアソン分布に従う。回数が <InlineMath math="k_1, \ldots, k_m" /> のとき、<InlineMath math="Y" /> のマルコフ性より、値の確率は <InlineMath math="R^{k_i}" /> の成分の積になる。<InlineMath math="k_i" /> についての和は因子ごとに分かれ、<InlineMath math="P(t_i - t_{i-1})" /> の成分の積になる。半群の性質は、時刻 <InlineMath math="0, s, s+t" /> の式で中間の値について和をとるか、級数の積を計算すれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この過程を、<InlineMath math="Q" /> を生成行列とする<b>連続時間マルコフ連鎖</b>といいます。<InlineMath math="P(t)" /> を遷移半群といいます。行列の指数関数を使うと <InlineMath math="P(t) = e^{tQ}" /> と書けます。</p>

            <ContentBox type="example" title="Example 6.3-2 (2状態の遷移確率)">
                <p>2状態の場合は次のとおりである。</p>
                <BlockMath math="p_{00}(t) = \frac{b}{a+b} + \frac{a}{a+b} e^{-(a+b) t}" />
            </ContentBox>

            <p className="leading-relaxed">半群を時刻で微分すると、生成行列が現れます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (後退方程式と前進方程式)">
                <p><InlineMath math="P(0) = I" /> で、次が成り立つ。</p>
                <BlockMath math="P'(t) = Q P(t) = P(t) Q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle P(t) = \sum_n t^n Q^n / n!" /> である。<InlineMath math="Q" /> は有界な作用素なので、級数は一様に収束し、項ごとに微分できる。微分した級数から、<InlineMath math="Q" /> を左にも右にもくくり出せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="QP" /> の形を後退方程式、<InlineMath math="PQ" /> の形を前進方程式といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">保持時間とジャンプ</h2>

            <p className="leading-relaxed">過程の経路を、滞在する時間と移る先に分けて見ます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (保持時間と移動先)">
                <p><InlineMath math="q(x) > 0" /> とする。状態 <InlineMath math="x" /> にいるとき、そこを離れるまでの時間は強度 <InlineMath math="q(x)" /> の指数分布に従う。移動先は時間と独立で、<InlineMath math="y \neq x" /> になる確率は <InlineMath math="q(x,y)/q(x)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> にいる間、ポアソン過程の各到着で、独立に確率 <InlineMath math="q(x)/\Lambda" /> で実際に移動し、そうでなければ留まる。Theorem 6.1-3 より、移動が起こる到着は強度 <InlineMath math="q(x)" /> のポアソン過程である。その最初の到着時刻は指数分布に従い、残りの到着と独立である。移動するという条件のもとで、行き先の確率は <InlineMath math="q(x,y)/q(x)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、過程は、指数分布の時間だけ待って跳ぶ、という手順で模擬できます。</p>

            <ContentBox type="example" title="Example 6.3-3 (故障と修理の経路)">
                <p>2状態の模型では、稼働が平均 <InlineMath math="1/a" />、修理が平均 <InlineMath math="1/b" /> の指数分布の時間で交互に続く。Theorem 6.2-2 より、稼働の割合は <InlineMath math="b/(a+b)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、長時間の振る舞いをまとめます。分布 <InlineMath math="\pi" /> がすべての <InlineMath math="t" /> で <InlineMath math="\pi P(t) = \pi" /> を満たすとき、定常分布といいます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-4 (定常分布と収束)">
                <p>(1) <InlineMath math="\pi" /> が定常分布であることと <InlineMath math="\pi Q = 0" /> は同値である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> が既約（<InlineMath math="R" /> が既約）で定常分布 <InlineMath math="\pi" /> があれば、<InlineMath math="d(p_t(x, \cdot), \pi) \to 0" /> である。<InlineMath math="p_t" /> は <InlineMath math="P(t)" /> の成分を表す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\pi Q = 0" /> と <InlineMath math="\pi R = \pi" /> は同値である。<InlineMath math="\pi R = \pi" /> ならば <InlineMath math="\pi P(t) = \pi" /> である。逆は <InlineMath math="t = 0" /> で微分すればよい。</p>
                <p className="mt-2">(2) <InlineMath math="\Lambda" /> は <InlineMath math="q(x)" /> の上限より大きくとれ、<InlineMath math="R" /> の対角成分は正だから非周期的である。<InlineMath math="\Lambda" /> を変えても <InlineMath math="P(t) = e^{tQ}" /> は変わらない。Theorem 3.4-1 より <InlineMath math="R^n" /> の行は <InlineMath math="\pi" /> に収束する。<InlineMath math="t \to \infty" /> でポアソン分布の重みは大きい <InlineMath math="n" /> に移るので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">連続時間では、周期性の問題が起こりません。跳ぶ時刻がばらつくので、偶数回と奇数回の区別が消えるからです。</p>

            <ContentBox type="example" title="Example 6.3-4 (2状態の定常分布)">
                <p><InlineMath math="\pi Q = 0" /> は <InlineMath math="a \pi(0) = b \pi(1)" /> だから、<InlineMath math="\pi = (b, a)/(a+b)" /> である。<InlineMath math="p_{00}(t)" /> の極限と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">離散時間の連鎖の知識がそのまま使えることが、この構成の利点です。既約性は行列 <InlineMath math="R" /> の矢印の有無で判定でき、定常分布は <InlineMath math="\pi Q = 0" /> という連立方程式で求まります。実際の模型では、遷移確率ではなく速さを直接書き下せるので、生成行列から出発するのが自然です。</p>

            <ContentBox type="remark" title="爆発">
                <p>離れる速さに上限がないと、有限の時間内に無限回跳んでしまうことがあります。これを爆発といいます。そのような場合には、後退方程式の解が一つに定まらず、過程の定義に注意が必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">生成行列が与えられれば、保持時間と移動先の分布が決まり、経路を模擬できます。化学反応の確率的な模擬で使われるガレスピーの方法は、この手順そのものです。反応の種類ごとの速さを足して待ち時間を決め、速さの比で起こる反応を選びます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>生成行列は、単位時間あたりの移りやすさを表す。</li>
                    <li>遷移半群は <InlineMath math="e^{tQ}" /> で、後退方程式と前進方程式を満たす。</li>
                    <li>保持時間は指数分布に従い、定常分布は <InlineMath math="\pi Q = 0" /> で定まる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
