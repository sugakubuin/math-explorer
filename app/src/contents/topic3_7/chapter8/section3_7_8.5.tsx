import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonteCarloApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                大数の法則は、期待値を乱数の平均で近似できることを保証します。積分は一様分布に関する期待値として書けるので、乱数を使って積分を計算できます。これがモンテカルロ法で、物理学・金融工学・機械学習などで広く使われています。この節では、モンテカルロ推定量の収束と誤差を大数の法則と分散の計算で評価し、高次元で威力を発揮する理由を説明します。最後に、同じ計算量で誤差を小さくする分散低減法の例として、対称変量法を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モンテカルロ積分</h2>

            <p className="leading-relaxed">
                <InlineMath math="U" /> が <InlineMath math="d" /> 次元単位立方体 <InlineMath math="[0, 1]^d" /> 上の一様分布に従うなら、変数変換公式（Theorem 3.1-1）より <InlineMath math="\displaystyle E[f(U)] = \int_{[0,1]^d} f(x)\,dx" /> です。そこで、一様乱数での関数値の平均で積分を推定します。
            </p>

            <ContentBox type="definition" title="Definition 8.5-1 (モンテカルロ推定量)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, 1]^d" /> 上の可積分関数とし、<InlineMath math="\displaystyle I = \int_{[0,1]^d} f(x)\,dx" /> とする。<InlineMath math="U_1, U_2, \ldots" /> を <InlineMath math="[0, 1]^d" /> 上の一様分布の i.i.d. 列として</p>
                <BlockMath math="\hat{I}_n = \frac{1}{n}\sum_{i=1}^n f(U_i)" />
                <p>を <InlineMath math="I" /> の<b>モンテカルロ推定量</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 8.5-1 (<InlineMath math="\pi" /> の推定)</span>}>
                <p><InlineMath math="d = 2" /> とし、<InlineMath math="f" /> を四分円 <InlineMath math="\{x^2 + y^2 \le 1\}" /> の指示関数とすると、<InlineMath math="I = \pi/4" /> である。単位正方形に一様に点を打ち、四分円に入った点の割合 <InlineMath math="\hat{I}_n" /> を 4 倍すれば、<InlineMath math="\pi" /> の推定値 <InlineMath math="4\hat{I}_n" /> が得られる。たとえば 1000 点中 786 点が四分円に入れば、推定値は 3.144 である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                モンテカルロ推定量の基本的な性質は、これまでの定理からすぐに従います。
            </p>

            <ContentBox type="proposition" title="Proposition 8.5-1 (モンテカルロ推定量の性質)">
                <p>(1) <InlineMath math="E[\hat{I}_n] = I" />（不偏性）。</p>
                <p>(2) <InlineMath math="\hat{I}_n \to I" /> a.s.（強一致性）。</p>
                <p>(3) <InlineMath math="f" /> が 2 乗可積分なら、<InlineMath math="\sigma_f^2 = \int f^2\,dx - I^2" /> について <InlineMath math="\mathrm{Var}(\hat{I}_n) = \sigma_f^2/n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(U_1), f(U_2), \ldots" /> は i.i.d. で（Proposition 4.2-2）、<InlineMath math="E[f(U_i)] = I" />、<InlineMath math="\mathrm{Var}(f(U_i)) = \sigma_f^2" /> である。(1) は期待値の線形性、(2) はコルモゴロフの強大数の法則（Theorem 8.3-2）、(3) はビエネメの等式（Theorem 4.3-2）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な積分で、推定量のばらつきを計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.5-2 (<InlineMath math="\int_0^1 e^x\,dx" /> の推定)</span>}>
                <p><InlineMath math="f(x) = e^x" /> とすると <InlineMath math="I = e - 1 \approx 1.7183" /> である。<InlineMath math="\displaystyle \int_0^1 e^{2x}\,dx = (e^2 - 1)/2 \approx 3.1945" /> なので</p>
                <BlockMath math="\sigma_f^2 = \frac{e^2 - 1}{2} - (e - 1)^2 \approx 0.2420" />
                <p>である。<InlineMath math="n = 10^4" /> 個の乱数を使うと、推定量の標準偏差は <InlineMath math="\sqrt{0.2420/10^4} \approx 0.0049" /> で、小数第 2 位程度まで信頼できる。標準偏差は <InlineMath math="1/\sqrt{n}" /> に比例するので、精度を 1 桁上げるには乱数を 100 倍にする必要がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誤差評価</h2>

            <p className="leading-relaxed">
                実用上は、「誤差が <InlineMath math="\varepsilon" /> を超える確率を <InlineMath math="\delta" /> 以下にするには、何個の乱数が必要か」を知りたくなります。チェビシェフの不等式を使えば、分布について何も仮定せずに答えられます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.5-2 (チェビシェフの不等式による試行回数)">
                <p><InlineMath math="f" /> が 2 乗可積分で、<InlineMath math="\varepsilon > 0" />、<InlineMath math="0 < \delta < 1" /> とする。</p>
                <BlockMath math="n \ge \frac{\sigma_f^2}{\delta\varepsilon^2}" />
                <p>なら <InlineMath math="P(|\hat{I}_n - I| \ge \varepsilon) \le \delta" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>チェビシェフの不等式と Proposition 8.5-1 (3) より <InlineMath math="P(|\hat{I}_n - I| \ge \varepsilon) \le \sigma_f^2/(n\varepsilon^2)" /> であり、仮定より右辺は <InlineMath math="\delta" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                チェビシェフの不等式はどんな分布にも使える代わりに、評価が粗くなります。中心極限定理（第 9 章）による正規近似と比べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 8.5-3 (<InlineMath math="\pi" /> の推定に必要な点の数)</span>}>
                <p>Example 8.5-1 で、推定値 <InlineMath math="4\hat{I}_n" /> の誤差を 0.01 以内に、確率 0.95 以上で収めたい。<InlineMath math="4f" /> の分散は</p>
                <BlockMath math="16 \cdot \frac{\pi}{4}\Big(1 - \frac{\pi}{4}\Big) \approx 16 \times 0.16855 \approx 2.6968" />
                <p>である（<InlineMath math="f" /> は <InlineMath math="\mathrm{Ber}(\pi/4)" /> に従う）。</p>
                <p>(1) Proposition 8.5-2 で <InlineMath math="\varepsilon = 0.01" />、<InlineMath math="\delta = 0.05" /> とすると、<InlineMath math="n \ge 2.6968/(0.05 \times 10^{-4}) \approx 539{,}353" />、すなわち約 54 万点が必要になる。</p>
                <p>(2) 中心極限定理により <InlineMath math="4\hat{I}_n" /> を正規分布で近似すると、<InlineMath math="1.96\sqrt{2.6968/n} \le 0.01" /> となればよく、<InlineMath math="n \ge 1.96^2 \times 2.6968 \times 10^4 \approx 103{,}599" />、すなわち約 10 万点で足りる。</p>
                <p>どちらの場合も、<InlineMath math="n = 10^4" /> では推定値の標準偏差は <InlineMath math="\sqrt{2.6968/10^4} \approx 0.0164" /> であり、小数第 2 位を確定させるには足りない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                モンテカルロ法の誤差 <InlineMath math="\sigma_f/\sqrt{n}" /> は収束が遅いように見えますが、決定的な利点があります。
            </p>

            <ContentBox type="remark" title="次元の呪いとモンテカルロ法">
                <p>台形公式のような格子点による数値積分では、各座標軸に <InlineMath math="m" /> 個の点をとると、<InlineMath math="d" /> 次元では <InlineMath math="m^d" /> 個の点が必要になります。<InlineMath math="d = 100" /> なら、<InlineMath math="m = 2" /> でも <InlineMath math="2^{100} \approx 10^{30}" /> 点で、実行不可能です。これを次元の呪いといいます。一方、モンテカルロ法の標準偏差 <InlineMath math="\sigma_f/\sqrt{n}" /> は次元 <InlineMath math="d" /> に陽に依存しません。このため、金融派生商品の価格計算や統計物理など、高次元の積分ではモンテカルロ法が事実上唯一の方法になることがあります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分散低減法</h2>

            <p className="leading-relaxed">
                誤差は <InlineMath math="\sigma_f^2/n" /> で決まるので、<InlineMath math="n" /> を増やす代わりに、期待値が同じで分散の小さい確率変数を使う工夫ができます。<InlineMath math="U" /> と <InlineMath math="1 - U" /> はともに一様分布に従うので、<InlineMath math="(f(U) + f(1 - U))/2" /> も期待値 <InlineMath math="I" /> をもちます。<InlineMath math="f" /> が単調なら、<InlineMath math="f(U)" /> が大きいとき <InlineMath math="f(1 - U)" /> は小さいので、平均をとると誤差が打ち消し合います。
            </p>

            <ContentBox type="proposition" title="Proposition 8.5-3 (対称変量法)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, 1]" /> 上の単調な 2 乗可積分関数、<InlineMath math="U \sim U(0, 1)" /> とする。このとき <InlineMath math="\mathrm{Cov}(f(U), f(1 - U)) \le 0" /> であり</p>
                <BlockMath math="\mathrm{Var}\Big(\frac{f(U) + f(1 - U)}{2}\Big) \le \frac{\sigma_f^2}{2}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> は単調非減少としてよい（非増加なら <InlineMath math="-f" /> を考える）。<InlineMath math="g(x) = f(1 - x)" /> は単調非増加である。<InlineMath math="U" /> と独立に同じ分布をもつ <InlineMath math="V" /> をとる（<InlineMath math="[0, 1]^2" /> 上の一様分布の 2 成分）。<InlineMath math="f(U) - f(V)" /> と <InlineMath math="g(U) - g(V)" /> は常に逆符号（または 0）なので</p>
                <BlockMath math="E\big[(f(U) - f(V))(g(U) - g(V))\big] \le 0" />
                <p>である。左辺を展開し、<InlineMath math="U" /> と <InlineMath math="V" /> が独立で同分布であることを使うと、左辺は <InlineMath math="2E[f(U)g(U)] - 2E[f(U)]E[g(U)] = 2\mathrm{Cov}(f(U), f(1 - U))" /> となる。よって共分散は 0 以下である。<InlineMath math="f(1 - U)" /> の分散も <InlineMath math="\sigma_f^2" /> なので</p>
                <BlockMath math="\begin{aligned} &\mathrm{Var}\Big(\frac{f(U) + f(1 - U)}{2}\Big) \\ &= \frac{\sigma_f^2 + \mathrm{Cov}(f(U), f(1 - U))}{2} \le \frac{\sigma_f^2}{2} \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                右辺の <InlineMath math="\sigma_f^2/2" /> は、関数値を 2 回独立に計算して平均した場合の分散です。したがって、対称変量法は同じ計算量で少なくとも同等以上の精度を与えます。<InlineMath math="e^x" /> の例では、その効果は劇的です。
            </p>

            <ContentBox type="example" title={<span>Example 8.5-4 (<InlineMath math="e^x" /> の積分での分散低減)</span>}>
                <p><InlineMath math="f(x) = e^x" /> では <InlineMath math="f(U)f(1 - U) = e" /> は定数なので</p>
                <BlockMath math="\mathrm{Cov}(e^U, e^{1-U}) = e - (e - 1)^2 \approx -0.23421" />
                <p>である。Example 8.5-2 の <InlineMath math="\sigma_f^2 \approx 0.24204" /> と合わせると</p>
                <BlockMath math="\mathrm{Var}\Big(\frac{e^U + e^{1-U}}{2}\Big) \approx \frac{0.24204 - 0.23421}{2} \approx 0.0039" />
                <p>となる。1 回あたりの分散が 0.2420 から 0.0039 に、約 60 分の 1 に減った。関数値 2 回分の計算量を考慮しても、約 30 倍の効率化である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対称変量法のほかにも、モンテカルロ法を改良するさまざまな方法があります。
            </p>

            <ContentBox type="remark" title="その他の改良法">
                <p>重点サンプリングは、積分への寄与が大きい領域に多くの点を打つように別の分布から乱数を生成し、密度の比で重みを付けて補正する方法です。稀な事象の確率の計算で威力を発揮します。制御変量法は、期待値が既知の量との相関を利用します。準モンテカルロ法は、乱数の代わりに空間を一様に埋める決定的な点列（低食い違い量列）を使い、滑らかな関数では誤差を <InlineMath math="O(n^{-1/2})" /> からほぼ <InlineMath math="O(n^{-1})" /> に改善します。マルコフ連鎖を使って複雑な分布から乱数を生成するマルコフ連鎖モンテカルロ法（MCMC）は、ベイズ統計の計算の中心的な道具です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「応用：モンテカルロ法と数値積分」の内容を、次にまとめます。次の第9章では「中心極限定理」を学びます。
            </p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モンテカルロ推定量 <InlineMath math="\hat{I}_n = \frac{1}{n}\sum f(U_i)" /> は不偏で、強大数の法則により積分に概収束し、分散は <InlineMath math="\sigma_f^2/n" /> である。</li>
                    <li>チェビシェフの不等式から必要な試行回数 <InlineMath math="n \ge \sigma_f^2/(\delta\varepsilon^2)" /> が得られるが、正規近似の方がはるかに少ない回数で済む。</li>
                    <li>誤差 <InlineMath math="\sigma_f/\sqrt{n}" /> は次元によらないので、モンテカルロ法は高次元の積分で有効である。</li>
                    <li>対称変量法は、単調な関数について負の相関を利用して分散を半分以下にし、<InlineMath math="e^x" /> では分散を約 60 分の 1 にする。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
