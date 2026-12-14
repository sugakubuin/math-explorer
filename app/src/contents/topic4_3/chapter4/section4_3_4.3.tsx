import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeierstrassSigmaFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\zeta" /> の原始関数を指数関数の肩に乗せると、格子点に1位の零点をもつ整関数が得られます。これが <InlineMath math="\sigma" /> 関数です。多項式の因数 <InlineMath math="z - a" /> にあたる役割を、楕円関数の世界で果たします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">有理関数の部品は1次式 <InlineMath math="z - a" /> でした。周期的な世界で同じ役割を果たすには、格子点すべてに零点をもつ整関数が必要です。零点を与えた整関数の作り方は、ワイエルシュトラスの無限積でした。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>

            <ContentBox type="definition" title={<span>Definition 4.3-1 (ワイエルシュトラスの <InlineMath math="\sigma" /> 関数)</span>}>
                <p>格子 <InlineMath math="\Lambda" /> に対し、次の無限積で定まる関数を<b>ワイエルシュトラスの <InlineMath math="\sigma" /> 関数</b>という。</p>
                <BlockMath math="\sigma(z) = z\,{\prod}' \left(1 - \frac{z}{\omega}\right) \exp\left(\frac{z}{\omega} + \frac{z^2}{2\omega^2}\right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (原点の近く)">
                <p>各因子の対数は <InlineMath math="-z^3/(3\omega^3) - \cdots" /> で、2次以下の項がない。さらに <InlineMath math="\omega" /> と <InlineMath math="-\omega" /> の3次の項は打ち消し合う。よって <InlineMath math="\sigma(z) = z + O(z^5)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">指数の因子は、積を収束させるためのもので、零点を増やしません。原点の近くでは、この関数はほとんど <InlineMath math="z" /> そのものです。</p>

            <p className="leading-relaxed">収束と基本性質を確認します。</p>

            <ContentBox type="theorem" title={<span>Theorem 4.3-1 (<InlineMath math="\sigma" /> の性質)</span>}>
                <p><InlineMath math="\sigma" /> は奇の整関数で、零点は格子点だけであり、すべて1位である。また次が成り立つ。</p>
                <BlockMath math="\frac{\sigma'(z)}{\sigma(z)} = \zeta(z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>因子はワイエルシュトラスの基本因子（4-2 複素解析II の Definition 7.2-1）の種数 <InlineMath math="2" /> のもので、<InlineMath math="\displaystyle \sum'|\omega|^{-3} < \infty" /> より積はコンパクト集合上で一様に絶対収束する。4-2 複素解析II の Theorem 7.1-3 より整関数で、零点は因子の零点と一致する。対数微分を項別にとると <InlineMath math="\zeta" /> の級数になる。奇関数であることは <InlineMath math="\omega" /> を <InlineMath math="-\omega" /> に置き換えればわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">整関数は二重周期をもてないので、周期のずれは避けられません。ただし、そのずれは指数関数という簡単な形をしています。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">擬周期性</h2>

            <ContentBox type="theorem" title={<span>Theorem 4.3-2 (<InlineMath math="\sigma" /> の擬周期性)</span>}>
                <p><InlineMath math="j = 1, 2" /> に対して次が成り立つ。</p>
                <BlockMath math="\sigma(z + \omega_j) = -e^{\eta_j(z + \omega_j/2)}\,\sigma(z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\log(\sigma(z + \omega_j)/\sigma(z))" /> の導関数は <InlineMath math="\zeta(z + \omega_j) - \zeta(z) = \eta_j" /> である。よって <InlineMath math="\sigma(z + \omega_j) = Ce^{\eta_jz}\sigma(z)" /> となる。<InlineMath math="z = -\omega_j/2" /> を代入すると、<InlineMath math="\sigma" /> は奇で <InlineMath math="\sigma(\omega_j/2) \ne 0" /> だから <InlineMath math="C = -e^{\eta_j\omega_j/2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">周期を足すと、<InlineMath math="\sigma" /> には指数関数の因子がつきます。この因子は零点をもたないので、零点の配置は周期的です。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (一般の周期)">
                <p><InlineMath math="\omega = m\omega_1 + n\omega_2" />、<InlineMath math="\eta = m\eta_1 + n\eta_2" /> とすると、次が成り立つ。</p>
                <BlockMath math="\sigma(z + \omega) = \varepsilon\,e^{\eta(z + \omega/2)}\,\sigma(z)" />
                <p>ここで <InlineMath math="\omega/2 \in \Lambda" /> なら <InlineMath math="\varepsilon = 1" />、そうでなければ <InlineMath math="\varepsilon = -1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-2 の証明と同じく <InlineMath math="\sigma(z + \omega) = Ce^{\eta z}\sigma(z)" /> である。<InlineMath math="\omega/2 \notin \Lambda" /> なら <InlineMath math="z = -\omega/2" /> を代入して <InlineMath math="C = -e^{\eta\omega/2}" /> を得る。<InlineMath math="\omega/2 \in \Lambda" /> なら <InlineMath math="\sigma(\pm\omega/2) = 0" /> なので、<InlineMath math="z \to -\omega/2" /> の極限をとる。<InlineMath math="\sigma'" /> は偶関数だから比の極限は <InlineMath math="1" /> となり、<InlineMath math="C = e^{\eta\omega/2}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この指数因子の形を知っていれば、いくつかの <InlineMath math="\sigma" /> の積や商が周期的になる条件を書き下せます。次節で、その条件を使います。</p>

            <p className="leading-relaxed">退化した場合には、<InlineMath math="\sigma" /> は初等関数になります。</p>

            <ContentBox type="example" title="Example 4.3-2 (正方格子の場合)">
                <p><InlineMath math="\Lambda = \mathbb{Z} + i\mathbb{Z}" /> では <InlineMath math="\eta_1 = \pi" />、<InlineMath math="\eta_2 = -i\pi" /> である（Example 4.2-1）。したがって次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sigma(z + 1) &= -e^{\pi(z + 1/2)}\,\sigma(z) \\ \sigma(z + i) &= -e^{-i\pi(z + i/2)}\,\sigma(z) \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\zeta" /> は <InlineMath math="\sigma" /> の対数微分、<InlineMath math="\wp" /> は <InlineMath math="\zeta" /> の導関数に符号をつけたものです。したがって <InlineMath math="\sigma" /> がわかれば、残りの2つは微分だけで求まります。3つの中で最も基本的な関数は <InlineMath math="\sigma" /> だと言えます。</p>
            <p className="leading-relaxed">定義の積は一見複雑ですが、使うときには性質だけを知っていれば十分です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="三角関数との対応">
                <p><InlineMath math="\sigma, \zeta, \wp" /> は、それぞれ <InlineMath math="\sin z" />、<InlineMath math="\cot z" />、<InlineMath math="\sin^{-2}z" /> の類似です。対数微分で <InlineMath math="\zeta" /> が、もう一度微分して符号を変えると <InlineMath math="\wp" /> が得られる関係も同じです。周期が1つの三角関数の理論を、周期2つへ広げたものと考えると見通しがよくなります。実際、<InlineMath math="\omega_2 \to i\infty" /> の極限で格子が <InlineMath math="\pi\mathbb{Z}" /> に退化すると、<InlineMath math="\sigma(z)" /> は <InlineMath math="\sin z\cdot e^{z^2/6}" /> に近づきます。</p>
            </ContentBox>
            <p className="leading-relaxed">3種類のワイエルシュトラスの関数は、対数微分でつながった一族です。整関数、1位の極をもつ関数、2位の極をもつ楕円関数という順に並んでいます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" /> は格子点に1位の零点をもつ奇の整関数である（Definition 4.3-1、Theorem 4.3-1）。</li>
                    <li><InlineMath math="\sigma'/\sigma = \zeta" /> である。</li>
                    <li>周期を足すと <InlineMath math="\pm" /> と指数関数の因子がつく（Theorem 4.3-2、Proposition 4.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
