import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41914 } from '../figures/Figures';

export default function ItoIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">株価の変化が、ブラウン運動の小さな増分に保有量を掛けたものの積み重ねであるとすると、損益は「ブラウン運動に関する積分」になります。雑音を受ける物理系の運動方程式にも、同じ形の積分が現れます。</p>

            <p className="leading-relaxed">ところが§3.2で見たように、ブラウン運動の道は長さが無限大です。道ごとに、ふつうの意味で積分を定義することはできません。伊藤清は、被積分過程が将来を先取りしないという条件のもとで、2乗平均の意味の極限として積分を定義しました。この節では、その構成を順に行います。以下、<InlineMath math="B" /> は <InlineMath math="(\mathcal{F}_t)" /> ブラウン運動で、<InlineMath math="\mathcal{F}_0" /> はすべての零集合を含むとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単純過程の積分</h2>

            <p className="leading-relaxed">最初は、区間ごとに一定の値をとる過程を考えます。値は、区間の始まりの時点で決まっていなければなりません。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (単純過程とその積分)">
                <p><InlineMath math="0 = t_0 < t_1 < \cdots < t_n = T" /> と、有界な <InlineMath math="\mathcal{F}_{t_i}" /> 可測変数 <InlineMath math="h_i" /> により</p>
                <BlockMath math="H_t = \sum_{i=0}^{n-1} h_i 1_{(t_i, t_{i+1}]}(t)" />
                <p className="mt-2">と表される過程を<b>単純過程</b>という。その積分を次で定める。</p>
                <BlockMath math="\int_0^t H \, dB = \sum_{i=0}^{n-1} h_i (B_{\min(t, t_{i+1})} - B_{\min(t, t_i)})" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (2期間の取引)">
                <p><InlineMath math="t_1 = 1" />、<InlineMath math="T = 2" /> とし、<InlineMath math="h_0 = 1" />、<InlineMath math="h_1 = 1_{\{ B_1 > 0 \}}" /> とする。最初の期間は1単位を保有し、価格が上がっていれば次の期間も保有する戦略である。時刻 <InlineMath math="2" /> の損益は <InlineMath math="B_1 + 1_{\{ B_1 > 0 \}} (B_2 - B_1)" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>単純過程は、区間の始まりで決まった値を区間の間保つ階段状の過程である。</>}>
                <Fig41914 />
            </Figure>

            <p className="leading-relaxed">始点で値を決めることは、将来を見ないで取引するという条件です。これがあるために、次の性質が成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (単純過程の等長性)">
                <p>単純過程 <InlineMath math="H" /> の積分 <InlineMath math="\displaystyle I_t = \int_0^t H \, dB" /> は連続なマルチンゲールで、次が成り立つ。</p>
                <BlockMath math="E[I_t^2] = E\Big[ \int_0^t H_s^2 \, ds \Big]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B" /> の増分 <InlineMath math="\Delta_i" /> は <InlineMath math="\mathcal{F}_{t_i}" /> と独立で平均 <InlineMath math="0" /> だから <InlineMath math="E[h_i \Delta_i \mid \mathcal{F}_{t_i}] = 0" /> であり、マルチンゲール性が従う。2乗を展開すると、異なる区間の積の期待値は、後の区間の始点で条件づけて <InlineMath math="0" /> になる。残る項は <InlineMath math="E[h_i^2 \Delta_i^2] = E[h_i^2] (t_{i+1} - t_i)" /> である。途中の時刻 <InlineMath math="t" /> では、区間を <InlineMath math="t" /> で切ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の被積分過程</h2>

            <p className="leading-relaxed">積分できる過程の範囲を広げます。各時刻 <InlineMath math="t" /> について、<InlineMath math="[0,t] \times \Omega" /> 上の関数として <InlineMath math="\mathcal{B}([0,t]) \times \mathcal{F}_t" /> 可測な過程を<b>発展的可測</b>といいます。適合した連続過程は発展的可測です。発展的可測で <InlineMath math="\displaystyle E \int_0^T H_s^2 \, ds < \infty" /> を満たす過程の全体を <InlineMath math="L_T^2" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (単純過程の稠密性)">
                <p>任意の <InlineMath math="H \in L_T^2" /> に対して、単純過程の列 <InlineMath math="H^n" /> で <InlineMath math="\displaystyle E \int_0^T (H^n - H)^2 \, ds \to 0" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>打ち切りにより <InlineMath math="H" /> は有界としてよい。<InlineMath math="(A_n H)_t" /> を、区間 <InlineMath math="[\max(t - 1/n, 0), t]" /> の上の <InlineMath math="H" /> の積分の <InlineMath math="n" /> 倍とする。これは適合した連続過程である。イェンセンの不等式より、<InlineMath math="A_n" /> は <InlineMath math="L^2(0,T)" /> のノルムを増やさない。連続関数 <InlineMath math="g" /> では <InlineMath math="A_n g \to g" /> が成り立ち、連続関数は <InlineMath math="L^2(0,T)" /> で稠密だから、各 <InlineMath math="\omega" /> で <InlineMath math="A_n H \to H" /> が <InlineMath math="L^2" /> の意味で成り立つ。有界収束定理より、期待値をとっても収束する。</p>
                <p className="mt-2">有界な連続適合過程 <InlineMath math="Y" /> は、<InlineMath math="(i T/m, (i+1)T/m]" /> で値 <InlineMath math="Y_{iT/m}" /> をとる単純過程で近似できる。2段階の近似を組み合わせる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">稠密性と等長性がそろったので、積分を一般の被積分過程へ拡張できます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (伊藤積分の構成)">
                <p><InlineMath math="H \in L_T^2" /> に対して、連続なマルチンゲール <InlineMath math="\displaystyle I_t = \int_0^t H \, dB" /> (<InlineMath math="0 \leq t \leq T" />) が区別できない違いを除いてただ1つ定まる。単純過程では前の定義と一致し、<InlineMath math="H" /> について線形で、次が成り立つ。</p>
                <BlockMath math="E[I_t^2] = E\Big[ \int_0^t H_s^2 \, ds \Big]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単純過程 <InlineMath math="H^n" /> を <InlineMath math="\displaystyle E \int_0^T (H^n - H)^2 ds \leq 8^{-n}" /> となるようにとり、その積分を <InlineMath math="I^n" /> とする。<InlineMath math="I^n - I^{n+1}" /> はマルチンゲールだから、ドゥーブの不等式と等長性より、<InlineMath math="[0,T]" /> 上の上限が <InlineMath math="2^{-n}" /> を超える確率は <InlineMath math="4^n \cdot E (I_T^n - I_T^{n+1})^2" /> 以下で、和は有限である。ボレル・カンテリの補題より <InlineMath math="I^n" /> はほとんど確実に一様収束する。極限は連続で、各時刻で <InlineMath math="L^2" /> 収束もするので、マルチンゲール性と等長性が保たれる。別の近似列をとっても、等長性より極限は同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この積分を<b>伊藤積分</b>（確率積分、Itô integral、stochastic integral）といいます。最も簡単な非自明な例を計算します。</p>

            <ContentBox type="example" title="Example 4.1-2 (ブラウン運動のブラウン運動に関する積分)">
                <p>分割点の値 <InlineMath math="B_{s_j}" /> を使った単純過程の積分は、恒等式 <InlineMath math="2a(b-a) = b^2 - a^2 - (b-a)^2" /> より、<InlineMath math="B_t^2" /> から増分の2乗和を引いたものの半分になる。値が有界でない点は、打ち切って <InlineMath math="L^2" /> の極限をとればよい。二次変動の定理より</p>
                <BlockMath math="\int_0^t B \, dB = \frac{B_t^2 - t}{2}" />
                <p className="mt-2">を得る。滑らかな関数の場合の <InlineMath math="B_t^2 / 2" /> に、<InlineMath math="-t/2" /> が加わる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">停止と局所化</h2>

            <p className="leading-relaxed">被積分過程の2乗積分の期待値が有限でない場合にも、停止時刻で打ち切れば積分を定義できます。そのために、停止と積分の関係を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (積分の停止)">
                <p><InlineMath math="H \in L_T^2" />、<InlineMath math="\tau" /> を停止時刻とすると、すべての <InlineMath math="t \leq T" /> で同時に次が成り立つ。</p>
                <BlockMath math="\int_0^{\min(t, \tau)} H \, dB = \int_0^t H 1_{(0, \tau]} \, dB" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単純過程と有限個の値をとる停止時刻では、<InlineMath math="H 1_{(0, \tau]}" /> も単純過程で、定義の式から直接分かる。一般の <InlineMath math="\tau" /> は、2進の値をとる停止時刻 <InlineMath math="\tau_n \downarrow \tau" /> で近似する。右辺は被積分過程の <InlineMath math="L^2" /> 収束により収束し、左辺は道の連続性により収束する。一般の <InlineMath math="H" /> は単純過程で近似し、ドゥーブの不等式で道の一様収束を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\displaystyle \int_0^T H_s^2 \, ds < \infty" /> がほとんど確実に成り立つだけの過程についても、この積分が <InlineMath math="n" /> を超える最初の時刻を <InlineMath math="\tau_n" /> として打ち切れば、積分を定義できます。停止の性質により、異なる <InlineMath math="n" /> の定義は共通の範囲で一致します。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (局所マルチンゲール)">
                <p>適合した連続過程 <InlineMath math="M" /> に対して、<InlineMath math="\infty" /> に増加する停止時刻の列 <InlineMath math="\tau_n" /> があり、各 <InlineMath math="n" /> で <InlineMath math="M_{\min(t, \tau_n)} - M_0" /> がマルチンゲールとなるとき、<InlineMath math="M" /> を<b>局所マルチンゲール</b>（local martingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (局所化した伊藤積分)">
                <p><InlineMath math="H_t = \exp(B_t^2)" /> は道が連続だから <InlineMath math="\displaystyle \int_0^T H^2 ds < \infty" /> だが、<InlineMath math="s \geq 1/4" /> では <InlineMath math="E[H_s^2] = \infty" /> である。積分 <InlineMath math="\displaystyle \int H \, dB" /> は定義でき、局所マルチンゲールになる。</p>
            </ContentBox>

            <p className="leading-relaxed">局所マルチンゲールは、有界ならばマルチンゲールになります。有界でない場合には、平均が保たれないことがあるので注意が必要です。</p>

            <ContentBox type="remark" title="ストラトノヴィッチ積分">
                <p>区間の始点の代わりに中点の値を使うと、別の積分が得られます。こちらは通常の連鎖律が成り立つ代わりに、マルチンゲール性がありません。物理では後者が使われることもあり、どちらを採るかはモデルの意味で決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、ブラウン運動に関する積分が使えるようになりました。次の節では、積分を含む式の計算規則を導きます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>伊藤積分は、単純過程の積分を等長性で拡張して定義する。</li>
                    <li>2乗可積分な被積分過程に対して、積分は連続なマルチンゲールである。</li>
                    <li>停止時刻による局所化で、積分できる範囲が広がる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
