import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41913 } from '../figures/Figures';

export default function DonskerTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">中心極限定理は、独立な変数の和を <InlineMath math="\sqrt{n}" /> で割ると、もとの分布が何であっても正規分布に近づくという定理です。ランダムウォークの道全体を同じように縮めると、道はブラウン運動に近づきます。</p>

            <p className="leading-relaxed">この結果をドンスカーの不変原理といいます。「不変」とは、極限がもとの1歩の分布によらないという意味です。これにより、ブラウン運動で計算した量が、一般のランダムウォークの近似値になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">道の空間での分布収束</h2>

            <p className="leading-relaxed"><InlineMath math="[0,1]" /> 上の連続関数の空間 <InlineMath math="C[0,1]" /> に、最大値ノルムを入れます。連続な道をもつ過程は、この空間に値をとる確率変数とみなせます。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (連続関数の空間での分布収束)">
                <p><InlineMath math="C[0,1]" /> に値をとる確率変数 <InlineMath math="W_n, W" /> について、すべての有界連続な <InlineMath math="F : C[0,1] \to \mathbb{R}" /> で <InlineMath math="E F(W_n) \to E F(W)" /> が成り立つとき、<InlineMath math="W_n" /> は <InlineMath math="W" /> に<b>分布収束</b>（弱収束）するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (終点の値)">
                <p><InlineMath math="f" /> を有界連続な1変数関数とし、<InlineMath math="F(w) = f(w(1))" /> とする。<InlineMath math="F" /> は有界連続だから、道の分布収束は終点の値の分布収束を含む。中心極限定理は、この特別な場合に当たる。</p>
            </ContentBox>

            <p className="leading-relaxed">定義の関数 <InlineMath math="F" /> は扱いにくいので、リプシッツ連続なものに制限してよいことを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.6-1 (リプシッツ関数による判定)">
                <p>すべての有界なリプシッツ連続関数 <InlineMath math="F" /> で <InlineMath math="E F(W_n) \to E F(W)" /> ならば、<InlineMath math="W_n" /> は <InlineMath math="W" /> に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を有界連続とし、<InlineMath math="\displaystyle F_k(x) = \inf_y ( F(y) + k \| x - y \| )" /> とする。<InlineMath math="F_k" /> は有界でリプシッツ定数 <InlineMath math="k" /> をもち、<InlineMath math="k" /> について増加して <InlineMath math="F" /> に収束する。よって <InlineMath math="E F(W_n)" /> の下極限は <InlineMath math="E F_k(W)" /> 以上で、<InlineMath math="k \to \infty" /> として <InlineMath math="E F(W)" /> 以上となる。<InlineMath math="-F" /> にも適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、途中の最大値を終点の分布で抑える不等式を用意します。</p>

            <ContentBox type="lemma" title="Lemma 3.6-2 (オッタヴィアーニの不等式)">
                <p><InlineMath math="S_k" /> を独立な項の部分和とし、<InlineMath math="\displaystyle c = \max_{k \leq n} P(|S_n - S_k| > a) < 1" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="P(\max_{k \leq n} |S_k| > 2a) \leq \frac{P(|S_n| > a)}{1 - c}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tau" /> を <InlineMath math="|S_k| > 2a" /> となる最初の番号とする。<InlineMath math="\tau = k" /> かつ <InlineMath math="|S_n - S_k| \leq a" /> ならば <InlineMath math="|S_n| > a" /> である。2つの事象は独立だから <InlineMath math="\displaystyle P(|S_n| > a) \geq \sum_k P(\tau = k)(1 - c)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ドンスカーの不変原理</h2>

            <p className="leading-relaxed"><InlineMath math="\xi_1, \xi_2, \ldots" /> を、平均 <InlineMath math="0" />、分散 <InlineMath math="1" /> の独立同分布な変数とし、<InlineMath math="S_n" /> をその部分和とします。<InlineMath math="W_n" /> を、時刻 <InlineMath math="k/n" /> で値 <InlineMath math="S_k/\sqrt{n}" /> をとる折れ線とします。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (ドンスカーの不変原理)">
                <p><InlineMath math="W_n" /> は、<InlineMath math="C[0,1]" /> の上でブラウン運動 <InlineMath math="B" /> に分布収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> を有界でリプシッツ定数 <InlineMath math="K" /> の関数とする。<InlineMath math="\Pi_m w" /> を、点 <InlineMath math="j/m" /> で <InlineMath math="w" /> と一致する折れ線とする。</p>
                <p className="mt-2">まず、ブラウン運動については、道の一様連続性より <InlineMath math="\Pi_m B \to B" /> だから <InlineMath math="E F(\Pi_m B) \to E F(B)" /> である。</p>
                <p className="mt-2">次に <InlineMath math="m" /> を固定する。<InlineMath math="V_j = S_{\lfloor nj/m \rfloor} / \sqrt{n}" /> と <InlineMath math="W_n(j/m)" /> の差は確率収束で <InlineMath math="0" /> に近づく。<InlineMath math="V_j - V_{j-1}" /> は独立で、中心極限定理とスラツキーの定理より <InlineMath math="N(0, 1/m)" /> に分布収束する。スコロホッドの表現定理を成分ごとに使い直積空間で考えると、概収束する組にできる。よって <InlineMath math="E F(\Pi_m W_n) \to E F(\Pi_m B)" /> である。</p>
                <p className="mt-2">最後に <InlineMath math="\| W_n - \Pi_m W_n \|" /> を評価する。<InlineMath math="\ell = \lfloor n/m \rfloor + 3" /> とすると、この値は、各小区間の始点の番号から <InlineMath math="\ell" /> 歩以内の部分和の振れの最大値の <InlineMath math="4/\sqrt{n}" /> 倍以下である。オッタヴィアーニの不等式とチェビシェフの不等式、中心極限定理より、<InlineMath math="m" /> が大きいとき</p>
                <BlockMath math="\begin{aligned} &\limsup_n P(\| W_n - \Pi_m W_n \| > \varepsilon) \\ &\leq 2 m P\Big( |Z| > \frac{\varepsilon \sqrt{m}}{8} \Big) \end{aligned}" />
                <p className="mt-2">となる。右辺は <InlineMath math="m \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
                <p className="mt-2">3つの評価を組み合わせ、<InlineMath math="n \to \infty" />、続いて <InlineMath math="m \to \infty" /> とすると <InlineMath math="E F(W_n) \to E F(B)" /> を得る。Lemma 3.6-1 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.6-1" caption={<>歩数を増やして縮尺した3本のランダムウォーク。粗い道から、ブラウン運動の道に似た形になる。</>}>
                <Fig41913 />
            </Figure>

            <p className="leading-relaxed">定理の応用は、汎関数 <InlineMath math="G" /> を選ぶことで得られます。<InlineMath math="G" /> が連続ならば、有界連続な <InlineMath math="f" /> との合成も有界連続なので、<InlineMath math="G(W_n)" /> は <InlineMath math="G(B)" /> に分布収束します。</p>

            <ContentBox type="example" title="Example 3.6-2 (ランダムウォークの最大値)">
                <p><InlineMath math="G(w) = \max w" /> は連続である。よって <InlineMath math="\displaystyle \max_{k \leq n} S_k / \sqrt{n}" /> は <InlineMath math="M_1" /> に分布収束し、極限は <InlineMath math="|Z|" /> の分布である。<InlineMath math="n" /> が大きいとき、<InlineMath math="100" /> 歩の硬貨投げの最大値が <InlineMath math="10" /> を超える確率はおよそ <InlineMath math="0.32" /> と見積もれる。</p>
            </ContentBox>

            <p className="leading-relaxed">整数値の歩みでは、有限の歩数のときの端の扱いで誤差が出ます。それでも大きさの目安としては十分に使えます。</p>

            <ContentBox type="remark" title="不変原理の使い方">
                <p>極限がもとの分布によらないので、計算しやすい分布で量を求めてから、すべての場合の結論とすることもできます。逆に、ブラウン運動の性質を、ランダムウォークの組合せ的な計算から導くこともできます。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、離散的なランダムウォークと連続的なブラウン運動がつながりました。</p>

            <p className="leading-relaxed">この定理は、ブラウン運動が多くの離散的な模型の共通の極限であることを述べています。待ち行列の長さ、資産の変動、粒子の位置などを細かい時間で観察すると、個々の仕組みの違いは平均と分散に集約され、同じ形の道が現れます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>縮尺したランダムウォークは、ブラウン運動に分布収束する。</li>
                    <li>証明は、有限次元の収束と、部分和の振れの評価を組み合わせる。</li>
                    <li>連続な汎関数の極限分布は、ブラウン運動で計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
