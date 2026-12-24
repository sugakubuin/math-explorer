import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigPropagationChaos } from '../figures/Figures';

export default function MeanFieldSPDEAndMcKeanVlasov() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">多数の粒子が、互いに影響を及ぼしながら、ノイズを受けて動く系を考えます。粒子の数 <InlineMath math="N" /> を無限大にすると、1 つの粒子は、他の粒子たちが作る平均的な場（経験分布）の中で動き、他の粒子との個別の相関は消えます。この極限の方程式が、マッキーン＝ヴラソフ方程式で、粒子の分布の発展は、偏微分方程式になります。粒子が、共通のノイズも受ける場合は、極限の分布が確率的に動き、確率的偏微分方程式が現れます。</p>

            <p className="leading-relaxed">この節では、平均への引力をもつ、厳密に解ける粒子系を例に、極限の方程式と、粒子と極限の差を評価する伝播的カオスを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">粒子系とマッキーン＝ヴラソフ方程式</h2>

            <p className="leading-relaxed">多数の粒子が、互いの平均的な位置を通して相互作用する系を、平均場の粒子系といいます。粒子の数 <InlineMath math="N" /> が大きいとき、各粒子の挙動は、他の粒子の影響を平均の分布で置き換えた方程式に近づきます。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (平均場の粒子系)">
                <p><InlineMath math="N" /> 個の粒子 <InlineMath math="X^1, \ldots, X^N" /> が、次の方程式に従うとする。ここで、<InlineMath math="\displaystyle m_N(t) = \dfrac{1}{N}\displaystyle\sum_{j=1}^NX^j(t)" /> は粒子の平均で、<InlineMath math="B^1, \ldots, B^N" /> は独立なブラウン運動、初期値 <InlineMath math="X^i(0)" /> は独立同分布（平均 <InlineMath math="m_0" />、分散 <InlineMath math="v_0" />）で、<InlineMath math="B^i" /> と独立である。</p>
                <BlockMath math="dX^i = -\bigl(X^i - m_N\bigr)\,dt + \sigma\,dB^i \qquad (i = 1, \ldots, N)" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (平均の動き)">
                <p>全粒子の平均は、<InlineMath math="\displaystyle dm_N = \dfrac{1}{N}\displaystyle\sum_i\bigl(-(X^i - m_N)\bigr)dt + \sigma\,d\bar{B}" /> で、<InlineMath math="\displaystyle\sum_i(X^i - m_N) = 0" /> なので、ドリフトが消え、<InlineMath math="dm_N = \sigma\,d\bar{B}" />（<InlineMath math="\displaystyle \bar{B} = \frac{1}{N}\sum_jB^j" />）となる。<InlineMath math="\bar{B}(t)" /> の分散は <InlineMath math="t/N" /> なので、<InlineMath math="E|m_N(t) - m_0|^2 = \dfrac{v_0 + \sigma^2t}{N}" /> である。<InlineMath math="v_0 = \sigma = 1" />、<InlineMath math="t = 1" /> のとき、<InlineMath math="N = 10,\ 100,\ 1000" /> で、<InlineMath math="0.2,\ 0.02,\ 0.002" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="N \to \infty" /> で、平均 <InlineMath math="m_N" /> は、定数 <InlineMath math="m_0" /> に近づきます。このとき、各粒子は、次の方程式に近づきます。</p>

            <ContentBox type="definition" title="Definition 7.3-2 (マッキーン＝ヴラソフ方程式)">
                <p>粒子 <InlineMath math="\tilde{X}" /> が、自分自身の分布の平均 <InlineMath math="E[\tilde{X}(t)]" /> を使う、次の方程式を、<b>マッキーン＝ヴラソフ方程式</b>（McKean–Vlasov equation）という。</p>
                <BlockMath math="d\tilde{X} = -\bigl(\tilde{X} - E[\tilde{X}(t)]\bigr)\,dt + \sigma\,dB" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (マッキーン＝ヴラソフ方程式の解)">
                <p>平均 <InlineMath math="\tilde{m}(t) = E[\tilde{X}(t)]" /> は、<InlineMath math="\dfrac{d\tilde{m}}{dt} = -(\tilde{m} - \tilde{m}) = 0" /> を満たし、<InlineMath math="\tilde{m}(t) = m_0" /> である。したがって、<InlineMath math="\tilde{X}" /> は、<InlineMath math="d\tilde{X} = -(\tilde{X} - m_0)\,dt + \sigma\,dB" /> の、オルンシュタイン＝ウーレンベック過程で、分散は <InlineMath math="v(t) = \dfrac{\sigma^2}{2} + \left(v_0 - \dfrac{\sigma^2}{2}\right)e^{-2t}" /> である。<InlineMath math="v_0 = \sigma = 1" /> のとき、<InlineMath math="t = 0.5,\ 1,\ 2" /> で、約 <InlineMath math="0.6839,\ 0.5677,\ 0.5092" /> で、<InlineMath math="\dfrac{\sigma^2}{2} = 0.5" /> に収束する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">伝播的カオス</h2>

            <p className="leading-relaxed">粒子系の 1 つの粒子が、極限の過程に近いことを、同じブラウン運動で駆動した連成（カップリング）で示します。</p>

            <p className="leading-relaxed">この近似の精度を測るのが、伝播的カオスです。粒子系の解と、マッキーン＝ヴラソフ方程式の解を、同じブラウン運動で駆動して比べ、差の 2 乗平均を <InlineMath math="1/N" /> の速さで評価します。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (伝播的カオス)">
                <p><InlineMath math="\tilde{X}^i" /> を、同じ初期値 <InlineMath math="X^i(0)" /> と同じブラウン運動 <InlineMath math="B^i" /> で駆動した、マッキーン＝ヴラソフ方程式の解とする。このとき、すべての <InlineMath math="i" /> と <InlineMath math="t \ge 0" /> について、次が成り立つ。</p>
                <BlockMath math="E\bigl|X^i(t) - \tilde{X}^i(t)\bigr|^2 \le \frac{(v_0 + \sigma^2t)\,(1 - e^{-t})^2}{N}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>差 <InlineMath math="D^i = X^i - \tilde{X}^i" /> は、<InlineMath math="dD^i = -(X^i - m_N)\,dt + (\tilde{X}^i - m_0)\,dt = -D^i\,dt + (m_N - m_0)\,dt" />、<InlineMath math="D^i(0) = 0" /> を満たす（ブラウン運動の項は、共通なので消える）。解は、<InlineMath math="\displaystyle D^i(t) = \displaystyle\int_0^te^{-(t-s)}(m_N(s) - m_0)\,ds" /> である。<InlineMath math="L^2(\Omega)" /> のノルムに、ミンコフスキーの不等式を使うと、Example 7.3-1 から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \bigl(E|D^i(t)|^2\bigr)^{1/2} &\le \int_0^te^{-(t-s)}\sqrt{\frac{v_0 + \sigma^2s}{N}}\,ds \\ &\le \sqrt{\frac{v_0 + \sigma^2t}{N}}\,(1 - e^{-t}) \end{aligned}" />
                <p>両辺を 2 乗して、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.3-1 の主張が実際にどう働くかを、「誤差の数値」で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-3 (誤差の数値)">
                <p><InlineMath math="v_0 = \sigma = 1" />、<InlineMath math="t = 1" /> のとき、右辺は <InlineMath math="\dfrac{2 \times (1 - e^{-1})^2}{N} \approx \dfrac{0.7992}{N}" /> で、<InlineMath math="N = 10,\ 100,\ 1000" /> のとき、<InlineMath math="0.0799,\ 0.00799,\ 0.000799" /> である。誤差は、<InlineMath math="N" /> に反比例して小さくなる。<InlineMath math="k" /> 個の粒子の組については、各粒子の誤差の和で、<InlineMath math="\dfrac{0.7992k}{N}" /> 以下である。極限の粒子 <InlineMath math="\tilde{X}^1, \ldots, \tilde{X}^k" /> は、独立同分布なので、<InlineMath math="k" /> 個の粒子の同時分布は、<InlineMath math="N \to \infty" /> で、積測度に近づく。これが、伝播的カオスである。</p>
            </ContentBox>

            <Figure label="Figure 7.3-1" caption={<>Example 7.3-3 の誤差の上界 <InlineMath math="0.7992/N" /> を、粒子数 <InlineMath math="N" /> の関数として描いた図（両対数）。傾き <InlineMath math="-1" /> の直線で、<InlineMath math="N = 10,\ 100,\ 1000" /> の値 <InlineMath math="0.0799,\ 0.00799,\ 0.000799" /> を点で示した。</>}>
                <FigPropagationChaos />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共通ノイズと確率的偏微分方程式</h2>

            <p className="leading-relaxed">すべての粒子が、共通のノイズ <InlineMath math="W" /> も受けると、極限の分布は、決定論的でなくなります。</p>

            <ContentBox type="example" title="Example 7.3-4 (共通ノイズ)">
                <p><InlineMath math="dX^i = -(X^i - m_N)\,dt + \sigma\,dB^i + \eta\,dW" /> とする。平均は <InlineMath math="dm_N = \sigma\,d\bar{B} + \eta\,dW" /> で、<InlineMath math="N \to \infty" /> で <InlineMath math="\sigma\,d\bar{B}" /> が消え、<InlineMath math="m(t) = m_0 + \eta W(t)" /> となる。極限の分布は、<InlineMath math="W" /> を与えると、平均 <InlineMath math="m(t)" />、分散 <InlineMath math="v(t)" />（Example 7.3-2 と同じ）のガウス分布 <InlineMath math="N(m(t), v(t))" /> で、確率的に動く。Theorem 7.3-1 と同じ連成で、誤差は同じ評価（<InlineMath math="\eta" /> は連成の差に現れない）で抑えられる。<InlineMath math="\eta = 0.5" />、<InlineMath math="t = 1" /> では、<InlineMath math="m(1)" /> は、平均 <InlineMath math="m_0" />、分散 <InlineMath math="0.25" /> の正規分布に従う。</p>
            </ContentBox>

            <p className="leading-relaxed">この極限の分布の密度は、確率的偏微分方程式を満たします。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (平均場の確率的偏微分方程式)">
                <p>Example 7.3-4 の密度 <InlineMath math="\rho_t(x)" /> は、次のマッキーン＝ヴラソフ型の確率的偏微分方程式の弱い形で書いたモーメントの方程式（平均と分散）を満たす。ここで、<InlineMath math="m_t = \displaystyle\int x\rho_t(x)\,dx" /> である。</p>
                <BlockMath math="\begin{aligned} &d\rho \\ &= \left[\frac{\sigma^2 + \eta^2}{2}\,\partial_x^2\rho + \partial_x\bigl((x - m_t)\rho\bigr)\right]dt \\ &\quad - \eta\,\partial_x\rho\,dW \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>テスト関数 <InlineMath math="f" /> について、<InlineMath math="\mu_t(f) = \displaystyle\int f\rho_t\,dx" /> とおくと、方程式から、<InlineMath math="d\mu_t(f) = \mu_t\left(\dfrac{\sigma^2 + \eta^2}{2}f'' - (x - m_t)f'\right)dt + \eta\,\mu_t(f')\,dW" /> である。<InlineMath math="f(x) = x" /> を代入すると、<InlineMath math="dm_t = \eta\,dW" /> で、<InlineMath math="m(t) = m_0 + \eta W(t)" /> と一致する。<InlineMath math="f(x) = x^2" /> では、<InlineMath math="d\mu_t(x^2) = \bigl((\sigma^2 + \eta^2) - 2v_t\bigr)dt + 2\eta m_t\,dW" /> である（<InlineMath math="\mu_t((x - m_t)x) = v_t" />）。<InlineMath math="d(m_t^2) = 2\eta m_t\,dW + \eta^2\,dt" /> を引いて、<InlineMath math="dv_t = (\sigma^2 - 2v_t)\,dt" /> が得られ、これは、Example 7.3-2 の <InlineMath math="v(t)" /> の方程式と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここで、Proposition 7.3-1 の仮定と結論の関係について、注意を述べておきます。</p>

            <ContentBox type="remark" title="平均場の理論の広がり">
                <p>ここで扱った例は、平均への線型な引力で、厳密に解けましたが、一般のマッキーン＝ヴラソフ方程式は、粒子間の相互作用が非線形（たとえば、粒子が互いに反発する）で、分布の方程式は、非線形な偏微分方程式になります。このとき、極限の分布の存在や、伝播的カオスの証明には、より強い評価が必要です。共通ノイズがある場合の、粒子系の極限と確率的偏微分方程式の関係も、研究が続いています。</p>
                <p>最後の節では、確率的偏微分方程式が、数理ファイナンスで自然に現れる例として、金利の期間構造のモデルを扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「平均場の理論の広がり」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平均場の粒子系 <InlineMath math="dX^i = -(X^i - m_N)\,dt + \sigma\,dB^i" /> では、平均 <InlineMath math="m_N" /> はドリフトなしで動き、<InlineMath math="E|m_N(t) - m_0|^2 = (v_0 + \sigma^2t)/N" /> である。</li>
                    <li>極限のマッキーン＝ヴラソフ方程式は、平均が一定で、分散 <InlineMath math="v(t) = \sigma^2/2 + (v_0 - \sigma^2/2)e^{-2t}" /> のオルンシュタイン＝ウーレンベック過程である。</li>
                    <li>伝播的カオス: <InlineMath math="E|X^i - \tilde{X}^i|^2 \le (v_0 + \sigma^2t)(1 - e^{-t})^2/N" />。共通ノイズ <InlineMath math="\eta\,dW" /> があると、極限の分布は平均 <InlineMath math="m_0 + \eta W(t)" /> のガウス分布で、密度は確率的偏微分方程式を満たす。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
