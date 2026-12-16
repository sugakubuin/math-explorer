import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HeatMaximumPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                熱源のない棒では、内部で新たに温度の最高点が生まれることはありません。最高温度は、初期の温度か端の温度のどちらかで決まるはずです。この節では、この直観を最大値原理として証明し、解の一意性と安定性を導きます。級数解の形を使わないので、一般の初期値や境界値に使えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解の式がわからなくても、解がとりうる値の範囲は知ることができます。この種の評価は、解の一意性や、数値計算の誤差が増えないことを保証するうえで欠かせません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最大値原理</h2>

            <p className="leading-relaxed">
                まず、最大値をとりうる場所を定めます。
            </p>

            <ContentBox type="definition" title="Definition 7.5-1 (放物的境界)">
                <p><InlineMath math="Q_T = (0, L) \times (0, T]" /> とし、その閉包を <InlineMath math="\bar{Q}_T = [0, L] \times [0, T]" /> とする。</p>
                <BlockMath math="\begin{aligned} \Gamma_T &= \bar{Q}_T \setminus Q_T \\ &= ([0, L] \times \{0\}) \cup (\{0, L\} \times [0, T]) \end{aligned}" />
                <p>を <InlineMath math="Q_T" /> の<b>放物的境界</b>という。底辺と両側面からなり、上辺の内部 <InlineMath math="(0, L) \times \{T\}" /> は含まない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-1 (放物的境界の確認)">
                <p><InlineMath math="L = 1" /> とすると、<InlineMath math="\Gamma_T" /> は底辺 <InlineMath math="\{(x, 0) : 0 \le x \le 1\}" /> と、側面 <InlineMath math="\{(0, t)\}" />、<InlineMath math="\{(1, t)\}" />（<InlineMath math="0 \le t \le T" />）である。点 <InlineMath math="(1/2, T)" /> は長方形の境界上にあるが、<InlineMath math="\Gamma_T" /> には含まれない。上辺の値は初期値と境界値から熱方程式で決まる「結果」であり、データではないからである。時間の向きがあるため、上辺は内部の点と同じように扱われる。</p>
            </ContentBox>

            <p className="leading-relaxed">物理的には、熱源がなければ内部に新しい高温の場所は生まれない、という主張です。</p>

            <p className="leading-relaxed">
                最大値原理は、熱が湧き出さない（<InlineMath math="u_t - \kappa u_{xx} \le 0" />）ならば最大値は放物的境界でとられる、と主張します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (弱最大値原理)">
                <p><InlineMath math="u" /> を <InlineMath math="\bar{Q}_T" /> で連続、<InlineMath math="Q_T" /> で <InlineMath math="u_t" />、<InlineMath math="u_{xx}" /> が連続な関数とし、<InlineMath math="Q_T" /> で <InlineMath math="u_t - \kappa u_{xx} \le 0" /> とする。このとき</p>
                <BlockMath math="\max_{\bar{Q}_T}u = \max_{\Gamma_T}u" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（狭義の場合）</b> まず <InlineMath math="v" /> が <InlineMath math="Q_T" /> で <InlineMath math="v_t - \kappa v_{xx} < 0" /> を満たすとする。<InlineMath math="v" /> が <InlineMath math="\bar{Q}_T" /> での最大値を <InlineMath math="(x_1, t_1) \in Q_T" /> でとったと仮定する。<InlineMath math="0 < x_1 < L" /> なので、<InlineMath math="x" /> の関数として内部の最大点であり <InlineMath math="v_{xx}(x_1, t_1) \le 0" /> である。<InlineMath math="t_1 < T" /> なら <InlineMath math="v_t = 0" />、<InlineMath math="t_1 = T" /> なら左からの差分商が 0 以上なので <InlineMath math="v_t \ge 0" /> である。いずれにせよ <InlineMath math="v_t - \kappa v_{xx} \ge 0" /> となり矛盾する。よって最大値は <InlineMath math="\Gamma_T" /> でとられる。</p>
                <p><b>Step 2（一般の場合）</b> <InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="v = u + \varepsilon x^2" /> とおくと</p>
                <BlockMath math="v_t - \kappa v_{xx} = u_t - \kappa u_{xx} - 2\kappa\varepsilon < 0" />
                <p>である。Step 1 から</p>
                <BlockMath math="\max_{\bar{Q}_T}u \le \max_{\bar{Q}_T}v = \max_{\Gamma_T}v \le \max_{\Gamma_T}u + \varepsilon L^2" />
                <p>であり、<InlineMath math="\varepsilon \to 0" /> とすると <InlineMath math="\displaystyle \max_{\bar{Q}_T}u \le \max_{\Gamma_T}u" /> を得る。逆の不等式は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="-u" /> に適用すると、<InlineMath math="u_t - \kappa u_{xx} \ge 0" /> なら最小値が <InlineMath math="\Gamma_T" /> でとられることもわかります。仮定の必要性を例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.5-2 (最大値原理の確認と反例)">
                <p>(1) <InlineMath math="u = e^{-\pi^2t}\sin\pi x" />（<InlineMath math="\kappa = L = 1" />）は熱方程式の解で、<InlineMath math="\Gamma_T" /> 上の値は底辺で <InlineMath math="\sin\pi x \le 1" />、側面で 0 である。よって <InlineMath math="\bar{Q}_T" /> 全体で <InlineMath math="u \le 1" /> であり、実際 <InlineMath math="e^{-\pi^2t} \le 1" /> から確かに成り立つ。</p>
                <p>(2) <InlineMath math="u = t + x(1 - x)" /> は <InlineMath math="u_t - u_{xx} = 1 + 2 = 3 > 0" /> を満たす。<InlineMath math="\Gamma_T" /> 上では底辺で <InlineMath math="x(1 - x) \le 1/4" />、側面で <InlineMath math="t \le T" /> なので最大値は <InlineMath math="\max(T, 1/4)" /> だが、上辺の内部の点 <InlineMath math="(1/2, T)" /> では <InlineMath math="T + 1/4" /> とそれより大きい。熱源があると内部で最高温度が生まれるので、<InlineMath math="u_t - \kappa u_{xx} \le 0" /> の仮定は外せない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最大値原理は不等式の形の主張ですが、2つの解の差に適用すると、解の個数や差の大きさについての結論が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と安定性</h2>

            <p className="leading-relaxed">
                最大値原理から、初期境界値問題の解の一意性がただちに従います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.5-2 (初期境界値問題の解の一意性)">
                <p><InlineMath math="u_1, u_2" /> を Theorem 7.5-1 の正則性をもつ関数とし、どちらも <InlineMath math="Q_T" /> で <InlineMath math="u_t = \kappa u_{xx} + h" />、<InlineMath math="\Gamma_T" /> 上で同じ値（初期値と境界値）をとるとする。このとき <InlineMath math="u_1 = u_2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> は <InlineMath math="w_t - \kappa w_{xx} = 0" /> を満たし、<InlineMath math="\Gamma_T" /> 上で 0 である。Theorem 7.5-1 を <InlineMath math="w" /> と <InlineMath math="-w" /> に使うと <InlineMath math="w \le 0" /> かつ <InlineMath math="-w \le 0" /> なので <InlineMath math="w = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">誤差の伝わり方も、この原理で評価できます。</p>

            <p className="leading-relaxed">
                同じ議論で、データの差が小さければ解の差も小さいことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.5-1 (安定性)">
                <p><InlineMath math="u_1, u_2" /> を Theorem 7.5-2 と同じ仮定のもとで同じ方程式の解とし、<InlineMath math="\Gamma_T" /> 上の値は異なってもよいとする。このとき</p>
                <BlockMath math="\max_{\bar{Q}_T}|u_1 - u_2| = \max_{\Gamma_T}|u_1 - u_2|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w = u_1 - u_2" /> と <InlineMath math="-w" /> は熱方程式を満たす。<InlineMath math="\displaystyle m = \max_{\Gamma_T}|w|" /> とすると、Theorem 7.5-1 から <InlineMath math="\displaystyle w \le \max_{\Gamma_T}w \le m" />、<InlineMath math="-w \le m" /> である。よって <InlineMath math="|w| \le m" /> であり、逆の不等式は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な数値と、符号に関する応用を見ます。
            </p>

            <ContentBox type="example" title="Example 7.5-3 (データの摂動と比較原理)">
                <p>(1) 両端を 0 に保ち、初期温度を <InlineMath math="f" /> から <InlineMath math="f + 0.01" /> に変えると、<InlineMath math="\Gamma_T" /> 上の差の最大値は 0.01 なので、すべての時刻で解の差は 0.01 以下である。解を級数で求めなくても、この評価が得られる。</p>
                <p>(2) 初期値と境界値がすべて 0 以上なら、<InlineMath math="-u" /> に Theorem 7.5-1 を使って <InlineMath math="-u \le 0" />、つまり <InlineMath math="u \ge 0" /> である。より一般に、データが <InlineMath math="f_1 \le f_2" /> なら解も <InlineMath math="u_1 \le u_2" /> である（比較原理）。温度が負にならないという物理的要請と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">証明で使ったのは、最大値をとる点では時間微分と2階の空間微分の符号が定まるという、初等的な事実でした。同じ着想は、ほかの方程式にも応用できます。</p>

            <p className="leading-relaxed">
                最大値原理は、熱方程式以外にも広く成り立つ原理です。
            </p>

            <ContentBox type="remark" title="最大値原理の広がり">
                <p>ラプラス方程式の解（調和関数）にも、最大値が境界でとられるという同様の原理があります（§8.2）。また全直線上の初期値問題では、境界がないため一意性に追加の条件が必要です。実際、<InlineMath math="e^{x^2}" /> よりも速く増大する解を許すと、初期値が 0 でも 0 でない解が存在します（チホノフの例）。<InlineMath math="|u| \le Ae^{Bx^2}" /> の増大度条件のもとでは一意性が成り立ちます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「最大値原理と一意性」について見てきました。最後に、要点をまとめておきます。次の第8章では「ラプラス方程式とポアソン方程式」を学びます。
            </p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>放物的境界 <InlineMath math="\Gamma_T" /> は底辺と両側面からなり、上辺の内部は含まない。</li>
                    <li><InlineMath math="u_t - \kappa u_{xx} \le 0" /> なら、最大値は放物的境界でとられる（弱最大値原理）。</li>
                    <li>最大値原理から、有界区間の初期境界値問題の解は一意である。</li>
                    <li>解の差の最大値はデータの差の最大値以下であり（安定性）、データの大小関係は解に保たれる（比較原理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
