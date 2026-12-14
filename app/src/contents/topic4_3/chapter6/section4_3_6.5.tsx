import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ThetaRepresentationOfEllipticFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">テータ関数とワイエルシュトラスの関数は、同じトーラスの理論を別の言葉で表したものです。本節では <InlineMath math="\sigma" /> と <InlineMath math="\wp" /> をテータ関数で書き、2つの流儀を結びます。以下、<InlineMath math="\tau = \omega_2/\omega_1 \in \mathbb{H}" />、<InlineMath math="v = z/\omega_1" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="\sigma" /> は格子点に1位の零点をもつ整関数で、<InlineMath math="\theta_1" /> も同じ位置に零点をもちます。したがって、2つは零点をもたない因子だけ違うはずです。その因子が指数関数の簡単な形になることを確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\sigma" /> 関数の表示</h2>

            <ContentBox type="theorem" title={<span>Theorem 6.5-1 (<InlineMath math="\sigma" /> のテータ表示)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="\sigma(z) = \frac{\omega_1}{\theta_1'(0)}\, \exp\left(\frac{\eta_1z^2}{2\omega_1}\right)\theta_1(v)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="f(z)" /> とする。<InlineMath math="f" /> の零点は <InlineMath math="\sigma" /> と同じく格子点で1位である。<InlineMath math="\theta_1(v + 1) = -\theta_1(v)" /> より <InlineMath math="f(z + \omega_1) = -e^{\eta_1(z + \omega_1/2)}f(z)" /> となる。<InlineMath math="z + \omega_2" /> では、<InlineMath math="\theta_1" /> の因子と指数関数の増分を合わせ、ルジャンドルの関係式 <InlineMath math="\eta_1\omega_2 - 2\pi i = \eta_2\omega_1" /> を使うと <InlineMath math="f(z + \omega_2) = -e^{\eta_2(z + \omega_2/2)}f(z)" /> となる。よって <InlineMath math="\sigma/f" /> は零点も極もない楕円関数で、定数である。<InlineMath math="z \to 0" /> で比は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">対数微分をとれば、<InlineMath math="\zeta" /> と <InlineMath math="\wp" /> の表示も得られます。</p>

            <ContentBox type="corollary" title={<span>Corollary 6.5-1 (<InlineMath math="\zeta" /> と <InlineMath math="\wp" /> のテータ表示)</span>}>
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \zeta(z) &= \frac{\eta_1z}{\omega_1} + \frac{1}{\omega_1}\,\frac{\theta_1'(v)}{\theta_1(v)} \\ \wp(z) &= -\frac{\eta_1}{\omega_1} - \frac{1}{\omega_1^2}\,\frac{d^2}{dv^2}\log\theta_1(v) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.5-1 の対数を <InlineMath math="z" /> で微分し、<InlineMath math="\sigma'/\sigma = \zeta" />、<InlineMath math="\zeta' = -\wp" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">数値計算や次の応用には、次の展開が役立ちます。</p>

            <ContentBox type="example" title={<span>Example 6.5-1 (<InlineMath math="q" /> 展開)</span>}>
                <p>無限積の対数を微分すると、<InlineMath math="|\mathrm{Im}\,v| < \mathrm{Im}\,\tau" /> で次の展開が得られる。</p>
                <BlockMath math="\begin{aligned} \wp(z) = -\frac{\eta_1}{\omega_1} &+ \frac{\pi^2}{\omega_1^2}\Bigl(\frac{1}{\sin^2\pi v} \\ &- 8\sum_{m \ge 1}\frac{mq^{2m}\cos 2\pi mv}{1 - q^{2m}}\Bigr) \end{aligned}" />
                <p><InlineMath math="q \to 0" /> では三角関数の部分だけが残る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">展開の形にすると、各量が <InlineMath math="q" /> の速く収束する級数で計算できます。格子の和として定義した量は収束が遅いので、数値計算では、この表示を使うのが実用的です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\wp - e_k" /> の平方根</h2>
            <p className="leading-relaxed">半周期の値を引くと、<InlineMath math="\wp" /> はテータ関数の比の2乗になります。半周期 <InlineMath math="\omega_1/2, \omega_2/2, (\omega_1+\omega_2)/2" /> は、それぞれ <InlineMath math="\theta_2, \theta_4, \theta_3" /> の零点にあたります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (平方根の表示)">
                <p><InlineMath math="(k, e) = (2, e_1), (4, e_2), (3, e_3)" /> のそれぞれについて次が成り立つ。</p>
                <BlockMath math="\wp(z) - e = \left(\frac{\theta_1'(0)\,\theta_k(v)} {\omega_1\,\theta_k\,\theta_1(v)}\right)^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺は準周期性の因子が打ち消し合うので楕円関数である。格子点に2位の極をもち、<InlineMath math="\theta_k" /> の零点にあたる半周期に2位の零点をもつ。左辺も同じ零点と極をもつので、比は定数である。<InlineMath math="z \to 0" /> で両辺はともに <InlineMath math="z^{-2}" /> の程度だから、定数は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">半周期を代入すると、<InlineMath math="e_j" /> の差がテータ定数で書けます。</p>

            <ContentBox type="corollary" title="Corollary 6.5-2 (半周期の値の差)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} e_1 - e_2 &= \frac{\pi^2}{\omega_1^2}\,\theta_3^4 \\ e_1 - e_3 &= \frac{\pi^2}{\omega_1^2}\,\theta_4^4 \\ e_3 - e_2 &= \frac{\pi^2}{\omega_1^2}\,\theta_2^4 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.5-2 に <InlineMath math="v = 1/2" /> を代入し、<InlineMath math="\theta_1(1/2) = \theta_2" />、<InlineMath math="\theta_3(1/2) = \theta_4" />、<InlineMath math="\theta_4(1/2) = \theta_3" /> と Corollary 6.4-2 を使うと、最初の2式を得る。第3式は差をとってヤコビの恒等式を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">半周期の値の差がテータ定数の4乗で書けることは、2つの理論を結ぶ辞書の中心です。3つの差の間には明らかな和の関係があり、それはヤコビの恒等式そのものになっています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">4平方和への応用</h2>
            <p className="leading-relaxed">2つの表示を比べると、数論の古典的な定理が証明できます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-3 (ヤコビの4平方定理)">
                <p><InlineMath math="N \ge 1" /> を4つの整数の2乗の和で表す方法の数は、次で与えられる。</p>
                <BlockMath math="r_4(N) = 8\sum_{d \mid N,\ 4 \nmid d}d" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.5-2 より <InlineMath math="\theta_3^4 = (\omega_1/\pi)^2(e_1 - e_2)" /> である。右辺を Example 6.5-1 の展開で <InlineMath math="v = 1/2" /> と <InlineMath math="v = \tau/2" /> について計算して整理すると</p>
                <BlockMath math="\theta_3^4 = 1 + 8\sum_{m=1}^\infty\frac{mq^m}{1 + (-q)^m}" />
                <p>となる。右辺の <InlineMath math="q^N" /> の係数は、約数 <InlineMath math="m \mid N" /> にわたる和で、<InlineMath math="m" /> が奇数なら <InlineMath math="m" />、偶数なら <InlineMath math="(-1)^{N/m - 1}m" /> を加えたものである。<InlineMath math="N" /> が奇数ならすべての約数の和となる。<InlineMath math="N = 2^aM" />（<InlineMath math="a \ge 1" />、<InlineMath math="M" /> は奇数）なら、<InlineMath math="M" /> の約数の和を <InlineMath math="s" /> として <InlineMath math="s + (2^a - (2^a - 2))s = 3s" /> となる。いずれも <InlineMath math="4" /> で割れない約数の和に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺には常に <InlineMath math="d = 1" /> が含まれるので、次の定理が従います。</p>

            <ContentBox type="corollary" title="Corollary 6.5-3 (ラグランジュの4平方定理)">
                <p>すべての正の整数は、4つの整数の2乗の和で表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r_4(N) \ge 8 > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">4平方和の定理は、同じ量をワイエルシュトラス流とヤコビ流の2通りに展開し、係数を比べることで得られました。解析的な恒等式から、すべての正の整数についての主張が出てくる点は、非常に印象的です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="2つの流儀">
                <p>ワイエルシュトラスの関数は格子そのものから定まり、基底の選び方によりません。理論の記述に向いています。テータ関数は基底を1つ固定する代わりに、収束が速く、計算と数論への応用に向いています。本節の公式は、この2つを自由に行き来するための辞書です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" /> は <InlineMath math="\theta_1" /> と指数関数の積である（Theorem 6.5-1、Corollary 6.5-1）。</li>
                    <li><InlineMath math="\wp - e_j" /> はテータ関数の比の2乗である（Theorem 6.5-2）。</li>
                    <li><InlineMath math="e_j" /> の差はテータ定数の4乗で表せる（Corollary 6.5-2）。</li>
                    <li>4平方和の個数の公式が得られる（Theorem 6.5-3、Corollary 6.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
