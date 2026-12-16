import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GreensFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Example 5.3-3 では、定数変化法の結果が <InlineMath math="\displaystyle y_p = \int_{x_0}^x K(x, t)q(t)\,dt" /> という積分の形にまとまりました。本節では、このような積分表示を2階方程式について一般に考え、その核となる関数（グリーン関数）を導入します。グリーン関数は、「瞬間的な衝撃を加えたときの応答」として物理的に解釈でき、入力に対する出力を一つの積分で表す強力な道具です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1階方程式の場合</h2>

            <p>
                まず1階の場合で、特殊解を積分で表す考え方を見ます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (1階方程式の積分表示)">
                <p><InlineMath math="a" /> を定数とし、<InlineMath math="y' + ay = q(x)" />、<InlineMath math="y(x_0) = 0" /> を考える。積分因子 <InlineMath math="e^{ax}" /> を掛けると <InlineMath math="(e^{ax}y)' = e^{ax}q" /> であり、<InlineMath math="x_0" /> から <InlineMath math="x" /> まで積分して <InlineMath math="\displaystyle e^{ax}y(x) = \int_{x_0}^{x}e^{at}q(t)\,dt" /> を得る。よって</p>
                <BlockMath math="y(x) = \int_{x_0}^{x}e^{-a(x - t)}q(t)\,dt" />
                <p className="mt-2">である。検算すると、<InlineMath math="\displaystyle y = e^{-ax}\int_{x_0}^x e^{at}q(t)\,dt" /> を積の微分法で微分して</p>
                <BlockMath math="\begin{aligned} y' &= -ae^{-ax}\int_{x_0}^{x}e^{at}q(t)\,dt + e^{-ax}e^{ax}q(x) \\ &= -ay + q \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="y(x_0) = 0" /> もみたす。</p>

            </ContentBox>

            <p>
                この積分表示は、物理的に次のように読むことができます。
            </p>

            <ContentBox type="remark" title="入力の重ね合わせとしての解">
                <p><InlineMath math="a > 0" /> とし、<InlineMath math="x" /> を時刻と考えます。時刻 <InlineMath math="t" /> から <InlineMath math="t + dt" /> の間に加わった入力 <InlineMath math="q(t)\,dt" /> は、その後 <InlineMath math="e^{-a(x - t)}" /> 倍に減衰しながら時刻 <InlineMath math="x" /> の出力に寄与します。解 <InlineMath math="y(x)" /> は、過去のすべての時刻の入力の寄与を足し合わせたもの（重ね合わせ）です。§1.2 の RC 回路（Example 1.2-4）では <InlineMath math="a = 1/(RC)" /> であり、過去の入力ほど時定数 <InlineMath math="RC" /> に従って忘れられていきます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2階方程式のグリーン関数</h2>

            <p>
                2階の場合も、Theorem 3.3-2 の積分表示に現れた関数を取り出して名前をつけます。積分が <InlineMath math="x_0" /> から <InlineMath math="x" /> までなので、「<InlineMath math="t > x" /> では 0」とすることで、未来の入力が現在に影響しないこと（因果性）を表します。
            </p>

            <ContentBox type="definition" title="Definition 5.4-1 (初期値問題のグリーン関数)">
                <p>区間 <InlineMath math="I" /> 上の連続関数 <InlineMath math="p" />、<InlineMath math="q" /> について <InlineMath math="y'' + p(x)y' + q(x)y = 0" /> の基本解系を <InlineMath math="\{\phi_1, \phi_2\}" />、ロンスキアンを <InlineMath math="W" /> とする。<InlineMath math="x, t \in I" /> に対し</p>
                <BlockMath math="G(x, t) = \begin{cases} \dfrac{\phi_1(t)\phi_2(x) - \phi_1(x)\phi_2(t)}{W(t)} & (t \leq x) \\ 0 & (t > x) \end{cases}" />
                <p className="mt-2">と定め、これを初期値問題の<b>グリーン関数（Green's function）</b>または<b>因果的グリーン関数（causal Green's function）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (基本的な作用素のグリーン関数)">
                <p><InlineMath math="t \leq x" /> のとき、次のようになる。</p>
                <p className="mt-2">(1) <InlineMath math="y'' + y" />：<InlineMath math="\phi_1 = \cos x" />、<InlineMath math="\phi_2 = \sin x" />、<InlineMath math="W = 1" /> より <InlineMath math="G(x, t) = \cos t\sin x - \cos x\sin t = \sin(x - t)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="y'' - y" />：<InlineMath math="\phi_1 = \cosh x" />、<InlineMath math="\phi_2 = \sinh x" />、<InlineMath math="W = 1" /> より <InlineMath math="G(x, t) = \cosh t\sinh x - \cosh x\sinh t = \sinh(x - t)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="y''" />：<InlineMath math="\phi_1 = 1" />、<InlineMath math="\phi_2 = x" />、<InlineMath math="W = 1" /> より <InlineMath math="G(x, t) = x - t" /> である。</p>

            </ContentBox>

            <p>
                グリーン関数を使うと、ゼロの初期条件をもつ非斉次方程式の解が一つの積分で書けます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (グリーン関数による解の表示)">
                <p>Definition 5.4-1 の状況で、<InlineMath math="r" /> を <InlineMath math="I" /> 上の連続関数、<InlineMath math="x_0 \in I" /> とする。<InlineMath math="x \geq x_0" /> において</p>
                <BlockMath math="y(x) = \int_{x_0}^{x}G(x, t)\,r(t)\,dt" />
                <p className="mt-2">と表される関数は、<InlineMath math="y'' + p(x)y' + q(x)y = r(x)" />、<InlineMath math="y(x_0) = y'(x_0) = 0" /> の解であり、そのような解はただ一つである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \leq x" /> では <InlineMath math="G" /> は第1式で与えられるので、</p>
                <BlockMath math="\begin{aligned} y(x) &= \phi_2(x)\int_{x_0}^{x}\frac{\phi_1(t)r(t)}{W(t)}\,dt \\ &\quad - \phi_1(x)\int_{x_0}^{x}\frac{\phi_2(t)r(t)}{W(t)}\,dt \end{aligned}" />
                <p className="mt-2">と書ける。<InlineMath math="\displaystyle v_1(x) = -\int_{x_0}^x \phi_2r/W\,dt" />、<InlineMath math="\displaystyle v_2(x) = \int_{x_0}^x \phi_1r/W\,dt" /> とおくと <InlineMath math="y = v_1\phi_1 + v_2\phi_2" /> であり、<InlineMath math="v_1' = -\phi_2r/W" />、<InlineMath math="v_2' = \phi_1r/W" /> である。Theorem 3.3-2 より <InlineMath math="y" /> は方程式の解である（この式は <InlineMath math="x < x_0" /> でも解を与える）。</p>
                <p className="mt-2"><InlineMath math="x = x_0" /> では積分区間が退化するので <InlineMath math="v_1(x_0) = v_2(x_0) = 0" /> であり、<InlineMath math="y(x_0) = 0" /> である。また Theorem 3.3-2 の証明で示したとおり <InlineMath math="y' = v_1\phi_1' + v_2\phi_2'" /> であるから、<InlineMath math="y'(x_0) = 0" /> である。初期値問題の解がただ一つであることは Corollary 3.4-2 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                グリーン関数は基本解系の選び方によらないことに注意しておきます。<InlineMath math="t" /> を固定すると、<InlineMath math="x \mapsto G(x, t)" />（<InlineMath math="x \geq t" />）は斉次方程式の解で、<InlineMath math="G(t, t) = 0" />、<InlineMath math="\partial_xG(t, t) = (\phi_1\phi_2' - \phi_1'\phi_2)(t)/W(t) = 1" /> をみたします。この初期条件の解はただ一つなので、どの基本解系から作っても同じ関数になります。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (グリーン関数による計算)">
                <p><InlineMath math="y'' + y = x" />、<InlineMath math="y(0) = y'(0) = 0" /> を解く。Example 5.4-2 より <InlineMath math="G(x, t) = \sin(x - t)" /> であるから、<InlineMath math="x \geq 0" /> で</p>
                <BlockMath math="y(x) = \int_0^x \sin(x - t)\,t\,dt" />
                <p className="mt-2">である。部分積分すると</p>
                <BlockMath math="\begin{aligned} \int_0^x t\sin(x - t)\,dt &= \Bigl[t\cos(x - t)\Bigr]_0^x \\ &\quad - \int_0^x \cos(x - t)\,dt \\ &= x - \sin x \end{aligned}" />
                <p className="mt-2">となる。検算すると <InlineMath math="y = x - \sin x" /> について <InlineMath math="y'' + y = \sin x + x - \sin x = x" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 1 - 1 = 0" /> である。</p>

            </ContentBox>

            <p>
                Example 5.4-2 の三つのグリーン関数は、どれも <InlineMath math="x - t" /> だけの関数でした。これは係数が定数であることの帰結です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (定数係数のグリーン関数)">
                <p><InlineMath math="p" />、<InlineMath math="q" /> が定数のとき、<InlineMath math="g" /> を <InlineMath math="y'' + py' + qy = 0" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 1" /> の解とすると、<InlineMath math="t \leq x" /> で</p>
                <BlockMath math="G(x, t) = g(x - t)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t" /> を固定し、<InlineMath math="x" /> の関数として比べる。<InlineMath math="G(x, t)" /> は <InlineMath math="\phi_1(x)" /> と <InlineMath math="\phi_2(x)" /> の線形結合なので斉次方程式の解であり、上で述べたとおり <InlineMath math="G(t, t) = 0" />、<InlineMath math="\partial_xG(t, t) = 1" /> をみたす。一方、係数が定数なので <InlineMath math="x \mapsto g(x - t)" /> も斉次方程式の解であり、<InlineMath math="x = t" /> での値は <InlineMath math="g(0) = 0" />、導関数の値は <InlineMath math="g'(0) = 1" /> である。二つの関数は同じ初期値問題の解なので、Corollary 3.4-2 より一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定数係数の場合、グリーン関数を求めるには、特別な初期条件をもつ斉次方程式の解を一つ求めるだけで済みます。減衰のある振動の例で確かめましょう。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (減衰振動子のグリーン関数)">
                <p><InlineMath math="y'' + 2y' + 2y" /> を考える。特性根は <InlineMath math="-1 \pm i" /> なので <InlineMath math="e^{-s}\sin s" /> は斉次方程式の解であり（Theorem 4.3-1）、<InlineMath math="g(s) = e^{-s}\sin s" /> とすると <InlineMath math="g(0) = 0" />、<InlineMath math="g'(s) = e^{-s}(\cos s - \sin s)" /> より <InlineMath math="g'(0) = 1" /> である。Proposition 5.4-1 より <InlineMath math="G(x, t) = e^{-(x - t)}\sin(x - t)" />（<InlineMath math="t \leq x" />）であり、<InlineMath math="y'' + 2y' + 2y = r" />、<InlineMath math="y(x_0) = y'(x_0) = 0" /> の解は</p>
                <BlockMath math="y(x) = \int_{x_0}^{x}e^{-(x - t)}\sin(x - t)\,r(t)\,dt" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">インパルス応答との接続</h2>

            <p>
                定数係数の場合の関数 <InlineMath math="g" /> には、物理的に自然な意味があります。ごく短い時間だけ強い力を加えたときの応答を計算してみましょう。
            </p>

            <ContentBox type="example" title="Example 5.4-5 (矩形パルスに対する応答)">
                <p>定数係数の方程式 <InlineMath math="y'' + py' + qy = r" />、<InlineMath math="y(x_0) = y'(x_0) = 0" /> に、時刻 <InlineMath math="t_0 > x_0" /> から幅 <InlineMath math="\varepsilon > 0" /> の間だけ大きさ <InlineMath math="1/\varepsilon" /> の入力</p>
                <BlockMath math="r_\varepsilon(t) = \begin{cases} 1/\varepsilon & (t_0 \leq t \leq t_0 + \varepsilon) \\ 0 & (\text{それ以外}) \end{cases}" />
                <p className="mt-2">を加える（入力の総量は <InlineMath math="\int r_\varepsilon\,dt = 1" />）。<InlineMath math="r_\varepsilon" /> は不連続であるが、応答を Theorem 5.4-1 の積分で定める。<InlineMath math="x \geq t_0 + \varepsilon" /> のとき、Proposition 5.4-1 より</p>
                <BlockMath math="\begin{aligned} y_\varepsilon(x) &= \frac{1}{\varepsilon}\int_{t_0}^{t_0 + \varepsilon}g(x - t)\,dt \\ &= g(x - \tau_\varepsilon) \end{aligned}" />
                <p className="mt-2">となる <InlineMath math="\tau_\varepsilon \in [t_0, t_0 + \varepsilon]" /> が存在する（積分の平均値の定理）。<InlineMath math="\varepsilon \to 0" /> のとき <InlineMath math="\tau_\varepsilon \to t_0" /> であり、<InlineMath math="g" /> は連続なので、<InlineMath math="x > t_0" /> を固定すると <InlineMath math="y_\varepsilon(x) \to g(x - t_0)" /> である。たとえば <InlineMath math="y'' + y" /> では、応答は <InlineMath math="\sin(x - t_0)" /> に近づく。</p>

            </ContentBox>

            <p>
                Example 5.4-5 の極限の入力は、時刻 <InlineMath math="t_0" /> に集中した「総量 1 の衝撃」を表しています。このことを補足しておきます。
            </p>

            <ContentBox type="remark" title="ディラックのデルタ関数とインパルス応答">
                <p><InlineMath math="\varepsilon \to 0" /> の極限の入力は、物理ではディラックのデルタ関数 <InlineMath math="\delta(t - t_0)" /> と書かれ、時刻 <InlineMath math="t_0" /> に瞬間的に加わる単位の衝撃（インパルス）を表します。Example 5.4-5 は、グリーン関数 <InlineMath math="G(x, t_0) = g(x - t_0)" /> がその応答、すなわちインパルス応答であることを示しています。Theorem 5.4-1 の積分は、任意の入力を衝撃の重ね合わせとみて、各衝撃への応答を足し合わせたものと解釈できます。デルタ関数は普通の関数ではなく、超関数として厳密に扱われます。この扱いはフーリエ解析で、境界条件を課した問題のグリーン関数はより進んだ微分方程式論で学びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「グリーン関数の導入」の内容を、次にまとめます。次の第6章では「連立微分方程式」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1階方程式 <InlineMath math="y' + ay = q" />、<InlineMath math="y(x_0) = 0" /> の解は <InlineMath math="\displaystyle \int_{x_0}^x e^{-a(x - t)}q(t)\,dt" /> と書ける。</li>
                    <li>2階方程式のグリーン関数は、<InlineMath math="t \leq x" /> で <InlineMath math="(\phi_1(t)\phi_2(x) - \phi_1(x)\phi_2(t))/W(t)" />、<InlineMath math="t > x" /> で 0 と定める（Definition 5.4-1）。</li>
                    <li><InlineMath math="\displaystyle \int_{x_0}^x G(x, t)r(t)\,dt" /> は初期値 0 の非斉次方程式のただ一つの解である（Theorem 5.4-1）。</li>
                    <li>定数係数のとき <InlineMath math="G(x, t) = g(x - t)" /> であり、<InlineMath math="g" /> は <InlineMath math="g(0) = 0" />、<InlineMath math="g'(0) = 1" /> の斉次方程式の解である（Proposition 5.4-1）。</li>
                    <li><InlineMath math="g" /> は単位の衝撃に対する応答（インパルス応答）として解釈できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
