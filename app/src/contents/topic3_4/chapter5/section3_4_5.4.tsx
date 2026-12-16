import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_4_1 } from '../figures/Figures';

export default function FFTApplicationsSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                FFT の応用は多岐にわたりますが、この節では2つの話題を取り上げます。1つは循環畳み込み定理を使った多項式や整数の高速な乗算、もう1つは連続な信号を標本化したときに何が失われ、何が保たれるかという問題（エイリアシングとサンプリング定理）です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式の高速乗算</h2>

            <p className="leading-relaxed">
                多項式 <InlineMath math="\displaystyle a(x) = \sum_{j=0}^pa_jx^j" /> と <InlineMath math="\displaystyle b(x) = \sum_{j=0}^qb_jx^j" /> の積の係数は <InlineMath math="\displaystyle c_n = \sum_ma_mb_{n-m}" /> であり、通常の（線形な）畳み込みです。循環畳み込みとの違いは添字の折り返しですが、十分な長さまで 0 を詰めれば折り返しは起きません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (ゼロ詰めによる線形畳み込み)">
                <p><InlineMath math="N \ge p + q + 1" /> とし、長さ <InlineMath math="N" /> の列 <InlineMath math="\tilde{a} = (a_0, \ldots, a_p, 0, \ldots, 0)" />、<InlineMath math="\tilde{b} = (b_0, \ldots, b_q, 0, \ldots, 0)" /> を作る。このとき、<InlineMath math="0 \le n \le N-1" /> について <InlineMath math="(\tilde{a} \circledast \tilde{b})_n" /> は積 <InlineMath math="a(x)b(x)" /> の <InlineMath math="x^n" /> の係数 <InlineMath math="c_n" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle (\tilde{a} \circledast \tilde{b})_n = \sum_{m=0}^{p}a_m\tilde{b}_{(n-m) \bmod N}" /> である。<InlineMath math="m \le n" /> の項では添字は <InlineMath math="n - m" /> であり、<InlineMath math="c_n" /> の項 <InlineMath math="a_mb_{n-m}" /> に一致する（<InlineMath math="n - m > q" /> なら両方 0）。<InlineMath math="m > n" /> の項では添字は <InlineMath math="n - m + N" /> であり、</p>
                <BlockMath math="n - m + N \ge N - p \ge q + 1" />
                <p>なので <InlineMath math="\tilde{b}_{n-m+N} = 0" /> である。一方 <InlineMath math="c_n" /> にも <InlineMath math="m > n" /> の項はない。よって両者は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                長さが足りないと何が起きるかも含めて、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-1 (多項式の積と折り返し)">
                <p><InlineMath math="(1 + 2x + 3x^2)(4 + 5x + 6x^2)" /> の係数は</p>
                <BlockMath math="\begin{aligned} c &= (4,\ 5 + 8,\ 6 + 10 + 12,\ 12 + 15,\ 18) \\ &= (4, 13, 28, 27, 18) \end{aligned}" />
                <p>であり、積は <InlineMath math="4 + 13x + 28x^2 + 27x^3 + 18x^4" /> である。<InlineMath math="p = q = 2" /> なので <InlineMath math="N \ge 5" /> が必要であり、たとえば <InlineMath math="N = 8" /> でゼロ詰めすれば循環畳み込みはこの係数列（に 0 を3つ続けたもの）になる。</p>
                <p><InlineMath math="N = 4" /> で計算すると、<InlineMath math="x^4" /> の係数 18 が添字 <InlineMath math="4 \equiv 0" /> に折り返して定数項に加わり、<InlineMath math="(22, 13, 28, 27)" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                循環畳み込み定理（Theorem 5.2-1）と FFT を組み合わせると、多項式の積が高速に求まります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (高速乗算の計算量)">
                <p>次数が <InlineMath math="n" /> 未満の2つの多項式の積の係数は、<InlineMath math="O(n\log n)" /> 回の複素演算で求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> を <InlineMath math="2n" /> 以上の最小の2の冪とすると <InlineMath math="2n \le N < 4n" /> であり、<InlineMath math="N \ge 2n - 1" /> なので Proposition 5.4-1 が使える。2つの係数列の FFT（2回）、成分ごとの積（<InlineMath math="N" /> 回）、逆 FFT（1回、Proposition 5.3-1）を行えば、Theorem 5.2-1 と Theorem 5.1-1 により積の係数が得られる。Theorem 5.3-2 より演算回数は <InlineMath math="3\cdot\frac{3}{2}N\log_2N + O(N) = O(n\log n)" /> である。直接計算の <InlineMath math="n^2" /> 回と比べて、<InlineMath math="n" /> が大きいとき大幅に少ない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整数は「<InlineMath math="x = 10" /> を代入した多項式」とみなせるので、同じ方法で掛け算ができます。巨大な整数の乗算や円周率の多桁計算で実際に使われている考え方です。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (整数の乗算)">
                <p><InlineMath math="123 = 3 + 2\cdot 10 + 1\cdot 10^2" />、<InlineMath math="456 = 6 + 5\cdot 10 + 4\cdot 10^2" /> とみて、係数列 <InlineMath math="(3, 2, 1)" /> と <InlineMath math="(6, 5, 4)" /> の畳み込みを計算すると</p>
                <BlockMath math="\begin{aligned} &(18,\ 15 + 12,\ 12 + 10 + 6,\ 8 + 5,\ 4) \\ &\quad= (18, 27, 28, 13, 4) \end{aligned}" />
                <p>である。下の桁から繰り上がりを処理すると、<InlineMath math="18 \to 8" />（繰り上がり 1）、<InlineMath math="28 \to 8" />（2）、<InlineMath math="30 \to 0" />（3）、<InlineMath math="16 \to 6" />（1）、<InlineMath math="5" /> となり、<InlineMath math="123 \times 456 = 56088" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エイリアシングとサンプリング定理</h2>

            <p className="leading-relaxed">
                §5.1 の Remark で、標本列の DFT はフーリエ係数の近似であると述べました。その誤差の正確な形が次の公式です。
            </p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (エイリアシング公式)">
                <p><InlineMath math="\displaystyle f(x) = \sum_{m\in\mathbb{Z}}c_me^{imx}" /> で、<InlineMath math="\displaystyle \sum_m|c_m| < \infty" /> とする。<InlineMath math="x_n = f(2\pi n/N)" />（<InlineMath math="n = 0, \ldots, N-1" />）の DFT を <InlineMath math="X" /> とすると、すべての <InlineMath math="k" /> について次が成り立つ。</p>
                <BlockMath math="\frac{X_k}{N} = \sum_{j\in\mathbb{Z}}c_{k+jN}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{im\cdot 2\pi n/N} = \omega_N^{-mn}" /> なので <InlineMath math="\displaystyle x_n = \sum_mc_m\omega_N^{-mn}" /> である。<InlineMath math="n" /> についての和は有限和なので、和の順序を交換して</p>
                <BlockMath math="X_k = \sum_mc_m\sum_{n=0}^{N-1}\omega_N^{n(k-m)}" />
                <p>となる。Lemma 5.1-1 より内側の和は、<InlineMath math="m \equiv k \pmod N" /> のとき <InlineMath math="N" />、それ以外は 0 である。<InlineMath math="m = k + jN" /> と書けばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この公式は、標本化によって周波数 <InlineMath math="k" /> と <InlineMath math="k + jN" /> の成分が区別できなくなることを示しています。この現象を<b>エイリアシング（aliasing）</b>といいます。
            </p>

            <ContentBox type="example" title="Example 5.4-3 (区別できない2つの余弦波)">
                <p><InlineMath math="N = 4" /> で <InlineMath math="\cos 3x" /> を標本化すると <InlineMath math="x_n = \cos(3\pi n/2) = (1, 0, -1, 0)" /> であり、<InlineMath math="\cos x" /> の標本 <InlineMath math="\cos(\pi n/2) = (1, 0, -1, 0)" /> と全く同じになる。エイリアシング公式では、<InlineMath math="\cos 3x" /> の係数 <InlineMath math="c_{\pm 3} = 1/2" /> が <InlineMath math="k = 1" />（<InlineMath math="-3 + 4 = 1" />）と <InlineMath math="k = 3" /> に現れ、<InlineMath math="X/4 = (0, 1/2, 0, 1/2)" /> となる。これは Example 5.2-5 の結果と一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>エイリアシング。<InlineMath math="N=4" /> で <InlineMath math="\cos x" /> と <InlineMath math="\cos 3x" /> を標本化すると、標本はどちらも <InlineMath math="(1,0,-1,0)" /> になる。</>}>
                <Fig5_4_1 />
            </Figure>

            <p className="leading-relaxed">
                逆に、関数の周波数が限られていて標本化が十分に細かければ、標本値から関数全体を完全に復元できます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (シャノンのサンプリング定理)">
                <p><InlineMath math="\Omega > 0" /> とし、<InlineMath math="f \in L^2(\mathbb{R})" /> の変換 <InlineMath math="\mathcal{F}f" /> が <InlineMath math="[-\Omega, \Omega]" /> の外でほとんど至るところ 0 であるとする。このとき <InlineMath math="f" /> は連続関数とほとんど至るところ等しく、その連続関数（同じく <InlineMath math="f" /> と書く）について</p>
                <BlockMath math="f(x) = \sum_{n\in\mathbb{Z}}f\Big(\frac{n\pi}{\Omega}\Big)\frac{\sin(\Omega x - n\pi)}{\Omega x - n\pi}" />
                <p>が成り立つ（<InlineMath math="\Omega x = n\pi" /> では分数を 1 と読む）。級数の対称部分和 <InlineMath math="\displaystyle \sum_{|n|\le K}" /> は <InlineMath math="\mathbb{R}" /> 上で一様に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>Step 1（連続性）</b>：<InlineMath math="g = \mathcal{F}f" /> とおく。<InlineMath math="g" /> は <InlineMath math="[-\Omega, \Omega]" /> の外で 0 の <InlineMath math="L^2" /> 関数なので、コーシー＝シュワルツの不等式より可積分でもある。プランシュレルの定理（Theorem 3.4-2 (3)）より <InlineMath math="f = \mathcal{F}^{-1}g = \check{g}" /> なので、ほとんど至るところ</p>
                <BlockMath math="f(x) = \frac{1}{2\pi}\int_{-\Omega}^{\Omega}g(\xi)e^{ix\xi}\,d\xi" />
                <p>であり、右辺は <InlineMath math="x" /> の連続関数である。</p>
                <p><b>Step 2（フーリエ級数展開）</b>：<InlineMath math="g" /> を区間 <InlineMath math="[-\Omega, \Omega]" /> 上で周期 <InlineMath math="2\Omega" /> のフーリエ級数に展開する（§2.1）。関数系 <InlineMath math="e^{-in\pi\xi/\Omega}" />（<InlineMath math="n \in \mathbb{Z}" />）に関する係数は、Step 1 の式から</p>
                <BlockMath math="a_n = \frac{1}{2\Omega}\int_{-\Omega}^{\Omega}g(\xi)e^{in\pi\xi/\Omega}\,d\xi = \frac{\pi}{\Omega}f\Big(\frac{n\pi}{\Omega}\Big)" />
                <p>となり、標本値で表される。Theorem 1.3-1（を区間 <InlineMath math="[-\Omega, \Omega]" /> に変換したもの）より、<InlineMath math="\displaystyle g_K = \sum_{|n|\le K}a_ne^{-in\pi\xi/\Omega}" /> は <InlineMath math="L^2([-\Omega, \Omega])" /> で <InlineMath math="g" /> に収束する。</p>
                <p><b>Step 3（項別積分）</b>：<InlineMath math="\displaystyle f_K(x) = \frac{1}{2\pi}\int_{-\Omega}^{\Omega}g_K(\xi)e^{ix\xi}d\xi" /> とおくと、コーシー＝シュワルツの不等式より</p>
                <BlockMath math="|f(x) - f_K(x)| \le \frac{1}{2\pi}\|g - g_K\|_{L^2[-\Omega,\Omega]}\sqrt{2\Omega}" />
                <p>であり、右辺は <InlineMath math="x" /> によらず 0 に収束する。<InlineMath math="f_K" /> の各項は</p>
                <BlockMath math="\begin{aligned} &\frac{a_n}{2\pi}\int_{-\Omega}^{\Omega}e^{i(x - n\pi/\Omega)\xi}\,d\xi \\ &\quad= \frac{a_n}{2\pi}\cdot\frac{2\sin(\Omega x - n\pi)}{x - n\pi/\Omega} \end{aligned}" />
                <p>であり、<InlineMath math="a_n" /> を代入すると主張の級数の項 <InlineMath math="f(n\pi/\Omega)\frac{\sin(\Omega x - n\pi)}{\Omega x - n\pi}" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理の条件を、時間 <InlineMath math="t" />（秒）と周波数（Hz）の言葉で言い換えます。最高周波数が <InlineMath math="F" /> Hz のとき <InlineMath math="\Omega = 2\pi F" /> であり、標本化の間隔 <InlineMath math="\pi/\Omega = 1/(2F)" /> 秒、すなわち毎秒 <InlineMath math="2F" /> 回（ナイキスト周波数）以上で標本化すれば復元できます。この条件を満たさないと、エイリアシングが起きます。
            </p>

            <ContentBox type="example" title="Example 5.4-4 (標本化が粗すぎる場合)">
                <p>周波数 3 Hz の正弦波 <InlineMath math="\sin(2\pi\cdot 3t)" /> を毎秒 4 回（<InlineMath math="t = n/4" />）標本化すると</p>
                <BlockMath math="\sin\Big(\frac{3\pi n}{2}\Big) = \sin\Big(2\pi n - \frac{\pi n}{2}\Big) = -\sin\Big(2\pi\cdot 1\cdot\frac{n}{4}\Big)" />
                <p>となり、符号を反転した 1 Hz の正弦波と全く同じ標本列になる。3 Hz の信号を復元するには毎秒 6 回より多い標本化が必要であり、毎秒 4 回では 3 Hz の成分が <InlineMath math="3 - 4 = -1" /> Hz の成分に化けて見える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                実際の信号処理では、これらの結果を踏まえて標本化の手順が設計されます。
            </p>

            <ContentBox type="remark" title="実用上の注意と応用">
                <p>現実の信号は厳密に帯域制限されていないので、標本化の前に<b>アンチエイリアスフィルタ</b>（ローパスフィルタ）で高い周波数の成分を除いてから標本化します。たとえば CD の音声は毎秒 44100 回で標本化されており、人の可聴域（約 20 kHz まで）を復元できるように選ばれています。標本化した信号の FFT によるスペクトル解析は、音声認識、地震波の解析、MRI の画像再構成（2次元・3次元の FFT）など、多くの分野で使われています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「FFTの応用」の内容を、次にまとめます。次の第6章では「ラプラス変換」を学びます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次数 <InlineMath math="p" />、<InlineMath math="q" /> の多項式の係数列を長さ <InlineMath math="N \ge p + q + 1" /> にゼロ詰めすると、循環畳み込みが積の係数に一致し、FFT により <InlineMath math="O(n\log n)" /> で積が求まる。</li>
                    <li>標本列の DFT を <InlineMath math="N" /> で割ると、<InlineMath math="N" /> ずつ離れたフーリエ係数の和 <InlineMath math="\displaystyle \sum_jc_{k+jN}" /> になる（エイリアシング）。</li>
                    <li>変換が <InlineMath math="[-\Omega, \Omega]" /> に台を持つ <InlineMath math="L^2" /> 関数は、間隔 <InlineMath math="\pi/\Omega" /> の標本値から sinc 関数の級数で一様に復元される（サンプリング定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
