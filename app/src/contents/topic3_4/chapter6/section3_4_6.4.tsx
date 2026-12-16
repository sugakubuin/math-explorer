import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaplaceODESection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ラプラス変換の最も重要な応用は、定数係数線形常微分方程式の初期値問題です。微分法則によって微分方程式は <InlineMath math="s" /> の代数方程式に変わり、初期条件はその中に自動的に組み込まれます。代数方程式を解いて逆変換すれば、解が得られます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単一の ODE への適用</h2>

            <p className="leading-relaxed">
                ラプラス変換を使うためには、解とその導関数が指数位数であることを確かめておく必要があります。これは解の存在とは別の、増大度についての主張です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ラプラス変換による解法)">
                <p><InlineMath math="p(s) = s^n + a_{n-1}s^{n-1} + \cdots + a_0" />（<InlineMath math="a_j" /> は定数）とし、<InlineMath math="g" /> を区分的に連続で指数位数の関数とする。初期値問題</p>
                <BlockMath math="\begin{aligned} &y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0y = g(t), \\ &y^{(j)}(0) = y_j\ (0 \le j \le n-1) \end{aligned}" />
                <p>の解 <InlineMath math="y" />（<InlineMath math="y^{(n-1)}" /> まで連続で、<InlineMath math="y^{(n)}" /> は区分的に連続）について、<InlineMath math="y, y', \ldots, y^{(n)}" /> はすべて指数位数であり、その変換は</p>
                <BlockMath math="Y(s) = \frac{G(s) + q(s)}{p(s)}" />
                <p>で与えられる。ここで <InlineMath math="a_n = 1" /> として <InlineMath math="\displaystyle q(s) = \sum_{k=1}^{n}a_k\sum_{j=0}^{k-1}s^{k-1-j}y_j" /> は初期値で決まる多項式である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（指数位数）</b>：<InlineMath math="\mathbf{z} = (y, y', \ldots, y^{(n-1)})" /> とおくと、ある定数行列 <InlineMath math="A" /> について <InlineMath math="\mathbf{z}' = A\mathbf{z} + g\mathbf{e}_n" /> である。<InlineMath math="|g(t)| \le Me^{\alpha t}" />（<InlineMath math="\alpha > 0" /> としてよい）とし、<InlineMath math="k = \|A\|" /> とおく。積分形に直すと</p>
                <BlockMath math="|\mathbf{z}(t)| \le |\mathbf{z}(0)| + \frac{M}{\alpha}e^{\alpha t} + \int_0^tk|\mathbf{z}(\tau)|\,d\tau" />
                <p>であり、右辺の最初の2項は <InlineMath math="t" /> について単調増加なので、グロンウォールの不等式（微分方程式）より <InlineMath math="|\mathbf{z}(t)| \le \big(|\mathbf{z}(0)| + M/\alpha\big)e^{(\alpha + k)t}" /> である。<InlineMath math="\displaystyle y^{(n)} = g - \sum_{j<n}a_jy^{(j)}" /> も指数位数である。</p>
                <p><b>Step 2（変換）</b>：微分法則（Proposition 6.2-1）より <InlineMath math="\displaystyle \mathcal{L}[y^{(k)}] = s^kY - \sum_{j=0}^{k-1}s^{k-1-j}y_j" /> である。方程式の両辺を変換して <InlineMath math="a_k" /> を掛けて足すと <InlineMath math="p(s)Y(s) - q(s) = G(s)" /> となり、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                手順は「変換する、<InlineMath math="Y" /> について解く、逆変換する」の3段階です。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (1階の斉次方程式)">
                <p><InlineMath math="y' + 2y = 0" />、<InlineMath math="y(0) = 3" /> を変換すると <InlineMath math="sY - 3 + 2Y = 0" /> なので <InlineMath math="Y = 3/(s + 2)" /> であり、<InlineMath math="y(t) = 3e^{-2t}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-2 (2階の非斉次方程式)">
                <p><InlineMath math="y'' + 3y' + 2y = e^{-3t}" />、<InlineMath math="y(0) = 1" />、<InlineMath math="y'(0) = 0" /> を変換すると</p>
                <BlockMath math="(s^2Y - s) + 3(sY - 1) + 2Y = \frac{1}{s + 3}" />
                <p>なので</p>
                <BlockMath math="Y = \frac{s + 3}{(s + 1)(s + 2)} + \frac{1}{(s + 1)(s + 2)(s + 3)}" />
                <p>である。第1項は Example 6.3-3 より <InlineMath math="2e^{-t} - e^{-2t}" /> の変換であり、第2項はヘヴィサイドの展開定理で <InlineMath math="\frac{1}{2}e^{-t} - e^{-2t} + \frac{1}{2}e^{-3t}" /> の変換である。よって</p>
                <BlockMath math="y(t) = \frac{5}{2}e^{-t} - 2e^{-2t} + \frac{1}{2}e^{-3t}" />
                <p>である。検算：<InlineMath math="y(0) = \frac{5}{2} - 2 + \frac{1}{2} = 1" />、<InlineMath math="y'(0) = -\frac{5}{2} + 4 - \frac{3}{2} = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                初期値がすべて 0 のとき、解は右辺 <InlineMath math="g" /> と、方程式だけで決まる1つの関数との畳み込みになります。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (インパルス応答と畳み込み)">
                <p>Theorem 6.4-1 で初期値がすべて 0 のとき、<InlineMath math="h" /> を <InlineMath math="\mathcal{L}[h] = 1/p(s)" /> を満たす連続関数（Proposition 6.3-1）とすると、解は次で与えられる。</p>
                <BlockMath math="y(t) = (h * g)(t) = \int_0^th(t - \tau)g(\tau)\,d\tau" />
                <p><InlineMath math="h" /> を<b>インパルス応答（impulse response）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>初期値がすべて 0 なので <InlineMath math="q = 0" /> であり、Theorem 6.4-1 より <InlineMath math="Y = G/p" /> である。畳み込み定理（Theorem 6.2-1）より <InlineMath math="\mathcal{L}[h * g] = G/p = Y" /> である。<InlineMath math="y" /> と <InlineMath math="h * g" /> はともに連続なので、レルヒの定理（Proposition 6.1-1）から <InlineMath math="y = h * g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                2階の典型的な方程式で、インパルス応答を具体的に求めます。
            </p>

            <ContentBox type="example" title="Example 6.4-3 (デュアメルの公式)">
                <p><InlineMath math="y'' + y = g(t)" />、<InlineMath math="y(0) = y'(0) = 0" /> では <InlineMath math="p(s) = s^2 + 1" /> なので <InlineMath math="h(t) = \sin t" /> であり、</p>
                <BlockMath math="y(t) = \int_0^t\sin(t - \tau)\,g(\tau)\,d\tau" />
                <p>である（デュアメルの公式）。外力 <InlineMath math="g" /> の各時刻での寄与が、ばねの自由振動 <InlineMath math="\sin(t - \tau)" /> として重ね合わされる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共鳴・不連続入力・連立 ODE</h2>

            <p className="leading-relaxed">
                ラプラス変換では、共鳴や不連続な入力も特別な工夫なしに扱えます。
            </p>

            <ContentBox type="example" title="Example 6.4-4 (共鳴)">
                <p><InlineMath math="y'' + y = \sin t" />、<InlineMath math="y(0) = y'(0) = 0" /> では <InlineMath math="Y = \frac{1}{(s^2 + 1)^2}" /> であり、<InlineMath math="\pm i" /> が2位の極になる。Theorem 6.1-1 より <InlineMath math="\mathcal{L}[t\cos t] = -\frac{d}{ds}\frac{s}{s^2 + 1} = \frac{s^2 - 1}{(s^2 + 1)^2}" /> なので</p>
                <BlockMath math="\mathcal{L}[\sin t - t\cos t] = \frac{1}{s^2 + 1} - \frac{s^2 - 1}{(s^2 + 1)^2} = \frac{2}{(s^2 + 1)^2}" />
                <p>であり、<InlineMath math="y(t) = \frac{1}{2}(\sin t - t\cos t)" /> である。外力の振動数が固有振動数に一致するため極が重なり、振幅が <InlineMath math="t" /> に比例して増大する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-5 (不連続な入力)">
                <p><InlineMath math="y' + y = H(t - 1)" />、<InlineMath math="y(0) = 0" /> を変換すると <InlineMath math="(s + 1)Y = e^{-s}/s" /> なので <InlineMath math="Y = e^{-s}\Big(\frac{1}{s} - \frac{1}{s + 1}\Big)" /> である。<InlineMath math="1/s - 1/(s + 1)" /> は <InlineMath math="1 - e^{-t}" /> の変換なので、遅延の推移法則（Proposition 6.2-3 (2)）より</p>
                <BlockMath math="y(t) = H(t - 1)\big(1 - e^{-(t-1)}\big)" />
                <p>である。<InlineMath math="y" /> は連続だが、<InlineMath math="y'" /> は <InlineMath math="t = 1" /> で跳ぶ。区間ごとに解をつなぐ必要がない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                連立方程式 <InlineMath math="\mathbf{y}' = A\mathbf{y}" /> の解は行列指数関数 <InlineMath math="e^{At}\mathbf{y}(0)" /> です（微分方程式）。そのラプラス変換は、逆行列で表されます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (連立 ODE と行列指数関数)">
                <p><InlineMath math="A" /> を <InlineMath math="n" /> 次正方行列とし、<InlineMath math="\|A\|" /> をその作用素ノルムとする。</p>
                <p>(1) <InlineMath math="\mathrm{Re}\,s > \|A\|" /> で <InlineMath math="\mathcal{L}[e^{At}] = (sI - A)^{-1}" /> である（成分ごとの変換）。</p>
                <p>(2) <InlineMath math="\mathbf{g}" /> が区分的に連続で指数位数ならば、<InlineMath math="\mathbf{y}' = A\mathbf{y} + \mathbf{g}" /> の解の変換は <InlineMath math="\mathbf{Y}(s) = (sI - A)^{-1}\big(\mathbf{y}(0) + \mathbf{G}(s)\big)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\|e^{At}\| \le e^{\|A\|t}" /> なので、<InlineMath math="\mathrm{Re}\,s > \|A\|" /> で積分は絶対収束する。<InlineMath math="e^{At}e^{-st} = e^{(A - sI)t}" /> であり、<InlineMath math="\frac{d}{dt}e^{(A - sI)t} = (A - sI)e^{(A - sI)t}" /> なので</p>
                <BlockMath math="(A - sI)\int_0^Te^{(A - sI)t}\,dt = e^{(A - sI)T} - I" />
                <p>である。<InlineMath math="\|e^{(A - sI)T}\| \le e^{(\|A\| - \mathrm{Re}\,s)T} \to 0" /> なので、<InlineMath math="T \to \infty" /> として <InlineMath math="(A - sI)\mathcal{L}[e^{At}] = -I" />、すなわち <InlineMath math="\mathcal{L}[e^{At}] = (sI - A)^{-1}" /> を得る。</p>
                <p>(2) Theorem 6.4-1 の Step 1 と同じくグロンウォールの不等式から <InlineMath math="\mathbf{y}" />、<InlineMath math="\mathbf{y}'" /> は指数位数である。各成分に微分法則を使うと <InlineMath math="s\mathbf{Y} - \mathbf{y}(0) = A\mathbf{Y} + \mathbf{G}" /> であり、十分大きな <InlineMath math="\mathrm{Re}\,s" /> で <InlineMath math="sI - A" /> は正則なので主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題を使うと、行列指数関数を部分分数分解だけで計算できます。
            </p>

            <ContentBox type="example" title="Example 6.4-6 (行列指数関数の計算)">
                <p><InlineMath math="A = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}" /> とする。<InlineMath math="\det(sI - A) = s^2 + 3s + 2 = (s + 1)(s + 2)" /> であり</p>
                <BlockMath math="(sI - A)^{-1} = \frac{1}{(s + 1)(s + 2)}\begin{pmatrix} s + 3 & 1 \\ -2 & s \end{pmatrix}" />
                <p>である。各成分を部分分数分解して逆変換すると</p>
                <BlockMath math="e^{At} = \begin{pmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t} \end{pmatrix}" />
                <p>を得る。<InlineMath math="t = 0" /> で単位行列になること、第1行が <InlineMath math="y'' + 3y' + 2y = 0" /> の解になっていることが確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの例から、ラプラス変換による解法の特徴をまとめておきます。
            </p>

            <ContentBox type="remark" title="ラプラス変換による解法の特徴">
                <p>特性方程式を解いて一般解を作り、初期条件から定数を決めるという従来の手順と比べると、ラプラス変換では初期条件が最初から式に組み込まれ、定数を後で決める必要がありません。また、ステップ関数のような不連続な入力、遅延のある入力、§4.2 のデルタ関数（インパルス、変換は 1）による入力も、すべて同じ手順で扱えます。一方、変数係数の方程式には一般には適用できません。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ODE・連立ODEへの応用」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §6.5 では「制御システムへの応用」を扱います。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定数係数線形 ODE の解は指数位数であり、変換は <InlineMath math="Y = (G + q)/p" />（<InlineMath math="q" /> は初期値で決まる多項式）で与えられる。</li>
                    <li>初期値が 0 のとき、解はインパルス応答 <InlineMath math="h = \mathcal{L}^{-1}[1/p]" /> と右辺の畳み込みである。</li>
                    <li>共鳴は重複した極として、不連続な入力は <InlineMath math="e^{-as}" /> の因子として自然に扱える。</li>
                    <li><InlineMath math="\mathcal{L}[e^{At}] = (sI - A)^{-1}" /> であり、行列指数関数は部分分数分解で計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
