import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NonHomogeneousLinearSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                外力を受ける振動子や入力のある電気回路は、非斉次の連立方程式 <InlineMath math="x' = Ax + f(t)" /> で表されます。この節では、1階や2階の方程式で使う定数変化法を行列の形に拡張し、解の公式を導きます。さらに、共鳴と有界性という対照的な現象を調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">外からの入力がある系では、解は初期状態の影響と入力の影響の両方を受けます。線形性のおかげで、この2つは分けて足し合わせることができます。まず、入力の影響を表す公式を作ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定数変化法と一般解の公式</h2>

            <p className="leading-relaxed">
                同次系の解 <InlineMath math="e^{At}c" /> の定数ベクトル <InlineMath math="c" /> を時間の関数 <InlineMath math="c(t)" /> に置き換えて、非斉次系の解を探します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (非斉次系の解の公式)">
                <p><InlineMath math="f" /> が連続なベクトル値関数のとき、初期値問題 <InlineMath math="x' = Ax + f(t)" />、<InlineMath math="x(0) = x_0" /> の解は</p>
                <BlockMath math="x(t) = e^{At}x_0 + \int_0^te^{A(t-s)}f(s)\,ds" />
                <p>であり、解はこれに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：<InlineMath math="x = e^{At}c(t)" /> とおくと、Theorem 2.1-1 から <InlineMath math="x' = Ae^{At}c + e^{At}c'" /> である。これが <InlineMath math="Ax + f = Ae^{At}c + f" /> に等しいための条件は <InlineMath math="c' = e^{-At}f" /> である。<InlineMath math="c(0) = x_0" /> として積分すると</p>
                <BlockMath math="c(t) = x_0 + \int_0^te^{-As}f(s)\,ds" />
                <p>であり、<InlineMath math="e^{At}e^{-As} = e^{A(t-s)}" /> から公式の <InlineMath math="x" /> を得る。逆にたどれば、この <InlineMath math="x" /> が方程式と初期条件を満たすことがわかる。</p>
                <p>一意性：2 つの解の差 <InlineMath math="w" /> は <InlineMath math="w' = Aw" />、<InlineMath math="w(0) = 0" /> を満たすので、Theorem 2.1-1 から <InlineMath math="w = e^{At}0 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                公式の第 1 項は初期値の影響、第 2 項は各時刻 <InlineMath math="s" /> に加えた入力 <InlineMath math="f(s)" /> が時間 <InlineMath math="t - s" /> だけ発展した影響の重ね合わせです。簡単な例で計算します。
            </p>

            <ContentBox type="example" title="Example 2.4-1 (一定の外力を受ける回転系)">
                <p><InlineMath math="A = \begin{pmatrix}0&1\\-1&0\end{pmatrix}" />、<InlineMath math="f = (0, 1)^T" />、<InlineMath math="x(0) = 0" /> とする。<InlineMath math="e^{A\tau} = \begin{pmatrix}\cos\tau&\sin\tau\\-\sin\tau&\cos\tau\end{pmatrix}" /> なので <InlineMath math="e^{A\tau}f = (\sin\tau, \cos\tau)^T" /> であり、<InlineMath math="\tau = t - s" /> と置換して</p>
                <BlockMath math="x(t) = \int_0^t\begin{pmatrix}\sin\tau\\\cos\tau\end{pmatrix}d\tau = \begin{pmatrix}1 - \cos t\\\sin t\end{pmatrix}" />
                <p>を得る。検算：<InlineMath math="x_1' = \sin t = x_2" />、<InlineMath math="x_2' = \cos t = -x_1 + 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">公式が得られたので、具体的な入力に対する応答を調べます。応答が時間とともにいくらでも大きくなるのか、一定の範囲にとどまるのかは、実際の系を設計するうえで重要な違いです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">共鳴現象と有界性</h2>

            <p className="leading-relaxed">
                減衰のない振動子 <InlineMath math="y'' + \omega^2y = g(t)" /> を <InlineMath math="x = (y, y')^T" /> で連立系にすると、<InlineMath math="A = \begin{pmatrix}0&1\\-\omega^2&0\end{pmatrix}" />、<InlineMath math="f = (0, g)^T" /> です。<InlineMath math="e^{A\tau}" /> の第 2 列は <InlineMath math="(\sin\omega\tau/\omega, \cos\omega\tau)^T" /> なので、<InlineMath math="y(0) = y'(0) = 0" /> の解は <InlineMath math="\displaystyle y(t) = \frac{1}{\omega}\int_0^t\sin\omega(t - s)\,g(s)\,ds" /> です。外力の振動数が固有振動数に一致するかどうかで、解の振る舞いが変わります。
            </p>

            <ContentBox type="example" title="Example 2.4-2 (共鳴)">
                <p><InlineMath math="g = \cos\omega t" /> とする。積和公式 <InlineMath math="\sin\omega(t - s)\cos\omega s = \frac{1}{2}(\sin\omega t + \sin\omega(t - 2s))" /> を使うと、第 2 項の積分は 0 なので</p>
                <BlockMath math="y(t) = \frac{1}{\omega}\cdot\frac{t\sin\omega t}{2} = \frac{t\sin\omega t}{2\omega}" />
                <p>である。振幅 <InlineMath math="t/(2\omega)" /> は時間に比例して限りなく大きくなる。これを<b>共鳴</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (非共鳴)">
                <p><InlineMath math="g = \cos\Omega t" />、<InlineMath math="\Omega \neq \omega" /> とする。同様に計算すると</p>
                <BlockMath math="y(t) = \frac{\cos\Omega t - \cos\omega t}{\omega^2 - \Omega^2}" />
                <p>である。実際、これは <InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 0" /> を満たし、<InlineMath math="y'' + \omega^2y = \frac{(\omega^2 - \Omega^2)\cos\Omega t}{\omega^2 - \Omega^2} = \cos\Omega t" /> である。<InlineMath math="|y| \le 2/|\omega^2 - \Omega^2|" /> で有界だが、<InlineMath math="\Omega \to \omega" /> では上界が大きくなり、極限で Example 2.4-2 の解に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">
                減衰がある系では、有界な入力に対して解は常に有界になります。これはすべての固有値の実部が負であることから従います。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (漸近安定な系の有界性)">
                <p><InlineMath math="A" /> のすべての固有値の実部が負ならば、ある <InlineMath math="K \ge 1" />、<InlineMath math="\alpha > 0" /> が存在して、<InlineMath math="t \ge 0" /> で</p>
                <BlockMath math="\|e^{At}\| \le Ke^{-\alpha t}" />
                <p>が成り立つ。このとき、<InlineMath math="\displaystyle \sup_{t\ge 0}|f(t)| = F < \infty" /> ならば、<InlineMath math="x' = Ax + f" /> の解は</p>
                <BlockMath math="|x(t)| \le K|x_0| + \frac{KF}{\alpha}" />
                <p>を満たし、有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>固有値の実部の最大値を <InlineMath math="-2\alpha" />（<InlineMath math="\alpha > 0" />）とする。§2.2 から <InlineMath math="e^{At}" /> の各成分は <InlineMath math="t^me^{\lambda t}" /> の線形結合であり、<InlineMath math="|t^me^{\lambda t}|e^{\alpha t} \le t^me^{-\alpha t}" /> は <InlineMath math="t \ge 0" /> で有界である。よって <InlineMath math="e^{\alpha t}\|e^{At}\|" /> は有界であり、その上界を <InlineMath math="K" /> とすればよい（<InlineMath math="t = 0" /> で <InlineMath math="\|I\| = 1" /> なので <InlineMath math="K \ge 1" />）。Theorem 2.4-1 から</p>
                <BlockMath math="\begin{aligned} |x(t)| &\le Ke^{-\alpha t}|x_0| + \int_0^tKe^{-\alpha(t-s)}F\,ds \\ &\le K|x_0| + \frac{KF}{\alpha} \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                減衰のある振動子では、長時間後に入力と同じ振動数の定常振動だけが残ります。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (減衰振動子の定常解)">
                <p><InlineMath math="y'' + 2y' + 2y = \cos t" /> の係数行列 <InlineMath math="\begin{pmatrix}0&1\\-2&-2\end{pmatrix}" /> の固有値は <InlineMath math="\lambda^2 + 2\lambda + 2 = 0" /> の根 <InlineMath math="-1 \pm i" /> で、実部は負である。特殊解を <InlineMath math="y_p = a\cos t + b\sin t" /> とおいて代入すると</p>
                <BlockMath math="(a + 2b)\cos t + (b - 2a)\sin t = \cos t" />
                <p>なので <InlineMath math="a = 1/5" />、<InlineMath math="b = 2/5" /> である。一般解は <InlineMath math="y_p" /> に同次解 <InlineMath math="e^{-t}(c_1\cos t + c_2\sin t)" /> を加えたもので、同次解は指数的に減衰する。よって初期値によらず、解は定常解</p>
                <BlockMath math="y_p = \frac{\cos t + 2\sin t}{5}" />
                <p>に近づく。Proposition 2.4-1 の通り、解は有界である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ方程式の形でも、外力の振動数や減衰の有無によって、解の性質はこれほど変わります。</p>

            <p className="leading-relaxed">
                共鳴と有界性は、工学的な設計で重要な役割を果たします。
            </p>

            <ContentBox type="remark" title="工学的意味">
                <p>共鳴は、橋や建物が外力の周期と固有振動数の一致によって大きく揺れる現象や、楽器の共鳴胴が音を増幅する仕組みに関わります。現実の系には減衰があるので振幅は無限大にはなりませんが、固有振動数の近くで大きくなります。線形系の入出力の関係は、Theorem 2.4-1 の積分核 <InlineMath math="e^{A(t-s)}" /> による畳み込みであり、ラプラス変換すると伝達関数 <InlineMath math="(sI - A)^{-1}" /> の積になります。正弦波入力への応答（周波数応答）はフーリエ解析の主題です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「非斉次連立ODEの解法」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第3章では「安定性理論」を学びます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非斉次系 <InlineMath math="x' = Ax + f" /> の解は <InlineMath math="\displaystyle e^{At}x_0 + \int_0^te^{A(t-s)}f(s)\,ds" /> である（定数変化法）。</li>
                    <li>減衰のない振動子に固有振動数の外力を加えると、振幅が時間に比例して増大する（共鳴）。</li>
                    <li>すべての固有値の実部が負なら <InlineMath math="\|e^{At}\| \le Ke^{-\alpha t}" /> であり、有界な入力に対して解は有界である。</li>
                    <li>減衰のある系の解は、長時間後に入力と同じ振動数の定常解に近づく。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
