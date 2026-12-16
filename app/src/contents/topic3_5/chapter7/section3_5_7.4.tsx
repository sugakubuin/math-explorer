import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HeatBoundaryValueProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                長さ <InlineMath math="L" /> の棒では、端での条件を課す必要があります。端の温度を指定するのがディリクレ条件、端を断熱して熱の出入りをなくすのがノイマン条件です。この節では、分離変数法（§5.1）で級数解を構成し、その性質と長時間の振る舞いを調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実際の棒には長さがあり、端でどのように熱をやりとりするかが温度の変化を左右します。全直線の場合の熱核に代わって、ここでは区間の形と端の条件に合った固有関数が主役になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレ境界条件での解</h2>

            <p className="leading-relaxed">
                両端の温度を 0 に保つ問題 <InlineMath math="u(0, t) = u(L, t) = 0" />、<InlineMath math="u(x, 0) = f(x)" /> を考えます。固有関数 <InlineMath math="\sin(n\pi x/L)" /> で展開すると、解は
            </p>

            <BlockMath math="\begin{aligned} u(x, t) &= \sum_{n=1}^\infty b_ne^{-\kappa(n\pi/L)^2t}\sin\frac{n\pi x}{L}, \\ b_n &= \frac{2}{L}\int_0^Lf(x)\sin\frac{n\pi x}{L}\,dx \end{aligned}" />

            <p className="leading-relaxed">
                となります。具体的な例で計算します。
            </p>

            <ContentBox type="example" title="Example 7.4-1 (一様な初期温度の冷却)">
                <p><InlineMath math="\kappa = L = 1" />、初期温度 <InlineMath math="f = 100" /> とし、両端を 0 に保つ。係数は</p>
                <BlockMath math="b_n = 200\int_0^1\sin n\pi x\,dx = \frac{200(1 - (-1)^n)}{n\pi}" />
                <p>で、<InlineMath math="n" /> が奇数のとき <InlineMath math="400/(n\pi)" />、偶数のとき 0 である。中央 <InlineMath math="x = 1/2" />、時刻 <InlineMath math="t = 0.1" /> では</p>
                <BlockMath math="\begin{aligned} u\Big(\frac{1}{2}, 0.1\Big) &= \frac{400}{\pi}e^{-0.1\pi^2} - \frac{400}{3\pi}e^{-0.9\pi^2} + \cdots \\ &\approx 47.45 - 0.006 \approx 47.4 \end{aligned}" />
                <p>である。第 2 項以降はきわめて小さく、第 1 項だけでよい近似になっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例のように、<InlineMath math="t > 0" /> では高次の項が指数的に小さくなります。これを一般的に述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (級数解の性質)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, L]" /> 上の可積分関数とし、<InlineMath math="u" /> を上の正弦級数で定める。このとき次が成り立つ。</p>
                <p>(1) <InlineMath math="u" /> は <InlineMath math="[0, L] \times (0, \infty)" /> で <InlineMath math="C^\infty" /> 級であり、熱方程式と境界条件 <InlineMath math="u(0, t) = u(L, t) = 0" /> を満たす。</p>
                <p>(2) 任意の <InlineMath math="t_0 > 0" /> に対し、定数 <InlineMath math="C" /> があって、<InlineMath math="t \ge t_0" /> で</p>
                <BlockMath math="\sup_{0\le x\le L}|u(x, t)| \le Ce^{-\kappa\pi^2t/L^2}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle |b_n| \le \frac{2}{L}\int_0^L|f|\,dx =: M" /> である。<InlineMath math="\lambda_n = \kappa(n\pi/L)^2" /> とおく。第 <InlineMath math="n" /> 項を <InlineMath math="t" /> で <InlineMath math="j" /> 回、<InlineMath math="x" /> で <InlineMath math="k" /> 回微分したものは、<InlineMath math="t \ge t_0" /> で</p>
                <BlockMath math="M\lambda_n^j\Big(\frac{n\pi}{L}\Big)^ke^{-\lambda_nt_0}" />
                <p>以下である。指数因子が <InlineMath math="n" /> の多項式より速く減少するので、これは <InlineMath math="n" /> について和が収束する。ワイエルシュトラスの M 判定法から、項別に微分した級数は <InlineMath math="t \ge t_0" /> で一様収束し、項別微分が許される。各項は熱方程式と境界条件を満たすので、和も満たす。<InlineMath math="t_0 > 0" /> は任意である。</p>
                <p>(2) <InlineMath math="t \ge t_0" /> で <InlineMath math="e^{-\lambda_nt} = e^{-\lambda_1t}e^{-(\lambda_n - \lambda_1)t} \le e^{-\lambda_1t}e^{-(\lambda_n - \lambda_1)t_0}" /> なので</p>
                <BlockMath math="|u(x, t)| \le e^{-\lambda_1t}\sum_{n=1}^\infty Me^{-(\lambda_n - \lambda_1)t_0}" />
                <p>である。右辺の和は収束するので、これを <InlineMath math="C" /> とすればよい。<InlineMath math="\lambda_1 = \kappa\pi^2/L^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="f" /> が不連続でも、<InlineMath math="t > 0" /> の解は無限回微分可能です。これは熱方程式の平滑化作用の表れです。
            </p>

            <ContentBox type="remark" title="長時間挙動">
                <p>第 <InlineMath math="n" /> モードは <InlineMath math="e^{-\kappa n^2\pi^2t/L^2}" /> で減衰し、周波数が高いほど速く消えます。第 2 モードは第 1 モードより <InlineMath math="e^{-3\kappa\pi^2t/L^2}" /> 倍速く減衰するので、時間がたつと解は <InlineMath math="b_1e^{-\kappa\pi^2t/L^2}\sin(\pi x/L)" /> でよく近似されます（<InlineMath math="b_1 \ne 0" /> の場合）。温度分布は初期の形によらず、やがて正弦波の形になって 0 に近づきます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">端の温度を固定した場合を調べたので、次は端を断熱した場合を扱います。境界条件を変えると、固有関数も長時間後の状態も変わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ノイマン境界条件での解</h2>

            <p className="leading-relaxed">
                両端を断熱すると、境界条件は熱流束が 0、つまり <InlineMath math="u_x(0, t) = u_x(L, t) = 0" /> になります。このときの固有関数は余弦関数です。
            </p>

            <ContentBox type="example" title="Example 7.4-2 (断熱された棒)">
                <p><InlineMath math="X'' = -\lambda X" />、<InlineMath math="X'(0) = X'(L) = 0" /> の固有関数は <InlineMath math="\cos(n\pi x/L)" />（<InlineMath math="n = 0, 1, 2, \ldots" />）なので、解は</p>
                <BlockMath math="u = a_0 + \sum_{n=1}^\infty a_ne^{-\kappa(n\pi/L)^2t}\cos\frac{n\pi x}{L}" />
                <p>で、<InlineMath math="\displaystyle a_0 = \frac{1}{L}\int_0^Lf\,dx" />、<InlineMath math="\displaystyle a_n = \frac{2}{L}\int_0^Lf\cos\frac{n\pi x}{L}\,dx" /> である。<InlineMath math="L = 1" />、<InlineMath math="f = x" /> では、部分積分により</p>
                <BlockMath math="a_0 = \frac{1}{2}, \qquad a_n = \frac{2((-1)^n - 1)}{(n\pi)^2}" />
                <p>であり、<InlineMath math="n" /> が奇数のとき <InlineMath math="a_n = -4/(n\pi)^2" />、偶数のとき 0 である。<InlineMath math="t \to \infty" /> で <InlineMath math="u \to 1/2" />、つまり初期温度の平均値に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極限が平均値になるのは、断熱された棒では熱量が保存されるからです。
            </p>

            <ContentBox type="proposition" title="Proposition 7.4-1 (熱量の保存)">
                <p><InlineMath math="u" /> を <InlineMath math="[0, L] \times [0, T]" /> で <InlineMath math="u, u_x, u_{xx}, u_t" /> が連続な熱方程式の解とし、<InlineMath math="u_x(0, t) = u_x(L, t) = 0" /> とする。このとき <InlineMath math="\displaystyle \int_0^Lu(x, t)\,dx" /> は <InlineMath math="t" /> によらず一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積分記号下で微分して方程式を使うと</p>
                <BlockMath math="\frac{d}{dt}\int_0^Lu\,dx = \kappa\int_0^Lu_{xx}\,dx = \kappa\Big[u_x\Big]_0^L = 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                端の温度が 0 でない一定値の場合は、定常解を引いて斉次の問題に帰着させます。
            </p>

            <ContentBox type="example" title="Example 7.4-3 (非斉次ディリクレ条件)">
                <p><InlineMath math="u(0, t) = T_0" />、<InlineMath math="u(L, t) = T_1" />、<InlineMath math="u(x, 0) = f(x)" /> とする。定常解 <InlineMath math="U(x) = T_0 + (T_1 - T_0)x/L" /> は <InlineMath math="U'' = 0" /> で境界条件を満たす。<InlineMath math="w = u - U" /> とおくと、<InlineMath math="w" /> は熱方程式と <InlineMath math="w(0, t) = w(L, t) = 0" />、<InlineMath math="w(x, 0) = f - U" /> を満たすので、正弦級数で解ける。Theorem 7.4-1 (2) から <InlineMath math="w \to 0" /> で、<InlineMath math="u" /> は直線的な温度分布 <InlineMath math="U" /> に近づく。たとえば <InlineMath math="T_0 = 0" />、<InlineMath math="T_1 = 100" />、<InlineMath math="f = 0" /> なら、<InlineMath math="w(x, 0) = -100x/L" /> の正弦級数の係数は <InlineMath math="200(-1)^n/(n\pi)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの場合を比べると、境界条件が解の性格を決めていることがよくわかります。次節では、級数の表示に頼らずに、解の大きさを評価する方法を学びます。</p>

            <p className="leading-relaxed">
                2 つの境界条件では、長時間後の状態が異なります。
            </p>

            <ContentBox type="remark" title="ディリクレとノイマンの違い">
                <p>ディリクレ条件では端の温度が固定され、熱は端を通って出入りします。解は端の値で決まる定常解に近づき、初期の熱量は保存されません。ノイマン条件では熱が逃げないので、熱量が保存され、解は初期温度の平均値に近づきます。数学的には、ノイマン条件では固有値 0（定数の固有関数）があることが違いの源です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「境界値問題と分離変数」を学びました。大切な点を次に整理します。続く §7.5 では「最大値原理と一意性」に進みます。
            </p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディリクレ条件の解は正弦級数で表され、第 <InlineMath math="n" /> モードは <InlineMath math="e^{-\kappa(n\pi/L)^2t}" /> で減衰する。</li>
                    <li>可積分な初期値でも、<InlineMath math="t > 0" /> の級数解は無限回微分可能で、指数的に 0 に近づく。</li>
                    <li>ノイマン条件の解は余弦級数で表され、熱量が保存されて初期温度の平均値に近づく。</li>
                    <li>非斉次の境界条件は、定常解を引いて斉次の問題に帰着させる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
