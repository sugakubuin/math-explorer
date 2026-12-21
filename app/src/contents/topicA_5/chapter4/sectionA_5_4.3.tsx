import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function GaussianRateDistortion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節までの率・歪関数は、記号が有限個の情報源が対象でした。音声や画像の信号のように、連続な値をとる情報源では、復元の品質を、二乗誤差で測るのが普通です。この節では、情報源が正規分布に従う場合に、二乗誤差歪みでの率・歪関数を、閉じた式で求めます。</p>

            <p className="leading-relaxed">結果は、きれいな形になります。分散 <InlineMath math="\sigma^2" /> のガウス情報源で、歪み <InlineMath math="D" /> を許すときの率は、<InlineMath math="\frac{1}{2}\log(\sigma^2/D)" /> ビットです。歪みを 4 分の 1 にするごとに、率が 1 ビットずつ増えます。さらに、独立な成分が複数並ぶときは、歪みの配分が問題になり、前の節の水の注ぎ込みと双対な、「逆水の注ぎ込み」が最適な配分を与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス情報源</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (ガウス情報源の率・歪関数)">
                <p><b>ガウス情報源</b>は、各時刻の値が独立に <InlineMath math="N(0, \sigma^2)" /> に従う情報源である。歪み尺度は二乗誤差 <InlineMath math="d(x, \hat{x}) = (x - \hat{x})^2" /> とし、率・歪関数を、次で定める。</p>
                <BlockMath math="R(D) = \inf_{f(\hat{x} \mid x):\ E[(X - \hat{X})^2] \le D} I(X; \hat{X})" />
                <p>ここで、<InlineMath math="I" /> は連続変数の相互情報量（Definition 1.4-2）で、下限（<InlineMath math="\inf" />）は、条件付き密度 <InlineMath math="f(\hat{x} \mid x)" /> のすべてにわたってとる。対数の底は 2 とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (分散 4 のガウス情報源)">
                <p><InlineMath math="\sigma^2 = 4" /> のとき、次の定理で求める値は、歪み <InlineMath math="D = 1" /> で <InlineMath math="\frac{1}{2} \log 4 = 1" /> ビット、歪み <InlineMath math="D = 0.25" /> で <InlineMath math="\frac{1}{2} \log 16 = 2" /> ビットである。歪みを 4 分の 1 にしたとき、率が 1 ビット増えている。<InlineMath math="D = 4" />（情報源の分散と同じ）では、率は 0 になる。復元を常に 0 と定めたときの二乗誤差が、ちょうど分散 <InlineMath math="\sigma^2 = 4" /> だからである。</p>
            </ContentBox>


            <p className="leading-relaxed">この例の結果を、一般の分散について述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ガウス情報源の率・歪関数)">
                <p>分散 <InlineMath math="\sigma^2" /> のガウス情報源の二乗誤差歪みでの率・歪関数は、次で与えられる。</p>
                <BlockMath math="R(D) = \max\left\{ 0,\ \frac{1}{2} \log \frac{\sigma^2}{D} \right\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下界：<InlineMath math="E[(X - \hat{X})^2] \le D" /> とする。<InlineMath math="h(X \mid \hat{X}) = h(X - \hat{X} \mid \hat{X})" />（Proposition 1.4-1、<InlineMath math="\hat{X}" /> を与えた平行移動）と、条件付けで微分エントロピーが増えないこと（Corollary 1.4-1）より、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(X; \hat{X}) &= h(X) - h(X - \hat{X} \mid \hat{X}) \\ &\ge h(X) - h(X - \hat{X}) \\ &\ge \frac{1}{2} \log (2\pi e \sigma^2) - \frac{1}{2} \log (2\pi e D) \end{aligned}" />
                <p>最後の行は、<InlineMath math="h(X) = \frac{1}{2} \log (2\pi e \sigma^2)" /> と、Theorem 1.4-2 を <InlineMath math="X - \hat{X}" /> に適用して得られる <InlineMath math="h(X - \hat{X}) \le \frac{1}{2} \log (2\pi e\, E[(X - \hat{X})^2]) \le \frac{1}{2} \log (2\pi e D)" /> による。よって、<InlineMath math="I(X; \hat{X}) \ge \frac{1}{2} \log (\sigma^2 / D)" /> である。</p>
                <p className="mt-2">上界：<InlineMath math="D < \sigma^2" /> のとき、<InlineMath math="\hat{X} \sim N(0, \sigma^2 - D)" /> と、これと独立な <InlineMath math="Z \sim N(0, D)" /> をとり、<InlineMath math="X = \hat{X} + Z" /> と定める（テスト通信路）。このとき <InlineMath math="X \sim N(0, \sigma^2)" /> で、<InlineMath math="E[(X - \hat{X})^2] = E[Z^2] = D" /> であり、相互情報量は、次のとおりである。</p>
                <BlockMath math="I(X; \hat{X}) = h(X) - h(X \mid \hat{X}) = h(X) - h(Z) = \frac{1}{2} \log \frac{\sigma^2}{D}" />
                <p><InlineMath math="D \ge \sigma^2" /> では、<InlineMath math="\hat{X} \equiv 0" /> とすれば、歪みは <InlineMath math="\sigma^2 \le D" /> で、<InlineMath math="I = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.3-1 の式は、歪み <InlineMath math="D" /> を、2 の累乗ずつ変えていくと、率の変化がわかりやすい形をしています。これは、1 ビット増やすごとに、誤差の振幅が半分になる、という、アナログ信号の量子化の経験則と一致します。</p>

            <ContentBox type="example" title="Example 4.3-2 (歪みを 4 分の 1 にする)">
                <p><InlineMath math="D" /> から <InlineMath math="D/4" /> にすると、率の差は <InlineMath math="\frac{1}{2} \log \frac{\sigma^2}{D/4} - \frac{1}{2} \log \frac{\sigma^2}{D} = \frac{1}{2} \log 4 = 1" /> ビットである。誤差の大きさ（標準偏差）は、<InlineMath math="\sqrt{D}" /> から <InlineMath math="\sqrt{D}/2" /> に半分になる。たとえば、<InlineMath math="\sigma^2 = 4" /> で、<InlineMath math="D = 1,\, 1/4,\, 1/16" /> と下げると、率は <InlineMath math="1,\, 2,\, 3" /> ビットと、1 ビットずつ増える。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">並列ガウス情報源と逆水の注ぎ込み</h2>

            <p className="leading-relaxed">実際の信号は、独立な成分に分解すると、成分ごとに分散が違うのが普通です。たとえば、画像を周波数成分に分けると、低周波の成分の分散が大きく、高周波の成分の分散は小さくなります。全体の歪み（二乗誤差の合計）を一定に抑えるとき、成分ごとの歪みを、どう配分すれば、必要な率が最小になるでしょうか。</p>

            <ContentBox type="definition" title="Definition 4.3-2 (並列ガウス情報源)">
                <p><b>並列ガウス情報源</b>は、独立な <InlineMath math="X_i \sim N(0, \sigma_i^2)" />（<InlineMath math="i = 1, \ldots, k" />）の組 <InlineMath math="X = (X_1, \ldots, X_k)" /> で、歪みは二乗誤差の合計とする。</p>
                <BlockMath math="d(x, \hat{x}) = \sum_{i=1}^{k} (x_i - \hat{x}_i)^2" />
                <p>率・歪関数 <InlineMath math="R(D)" /> は、Definition 4.3-1 と同様に、<InlineMath math="E[d(X, \hat{X})] \le D" /> のもとでの <InlineMath math="I(X; \hat{X})" /> の下限で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-3 (分散が 4、1、1/4 の 3 成分)">
                <p><InlineMath math="\sigma^2 = (4,\, 1,\, 1/4)" /> の 3 成分の情報源を考える。合計の歪み <InlineMath math="D = 3/2" /> を許す。成分ごとに歪みを等しく <InlineMath math="1/2" /> ずつ配ると、3 番目の成分の分散 <InlineMath math="1/4" /> は、歪み <InlineMath math="1/2" /> より小さいので、この成分には率が不要になる。そのぶんの歪みの余裕 <InlineMath math="1/2 - 1/4 = 1/4" /> を、他の成分に回すと、全体の率が下がる。最適な配分は、次の定理が与える。</p>
            </ContentBox>

            <p className="leading-relaxed">最適な配分は、各成分の歪みを、共通の「水位」<InlineMath math="\lambda" /> に、できるだけそろえるものです。ただし、分散が <InlineMath math="\lambda" /> より小さい成分は、情報を送らず、歪みが分散そのものになります。これを<b>逆水の注ぎ込み</b>（reverse water-filling）といいます。Theorem 3.4-3 の水の注ぎ込みが、電力を雑音の低い通信路へ配分したのに対し、こちらは、歪みを分散の大きい成分に配分します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (逆水の注ぎ込み)">
                <p>並列ガウス情報源で、<InlineMath math="\displaystyle 0 < D < \sum_i \sigma_i^2" /> とし、<InlineMath math="\lambda" /> を <InlineMath math="\displaystyle \sum_{i=1}^{k} \min(\lambda, \sigma_i^2) = D" /> を満たす数とする。<InlineMath math="D_i = \min(\lambda, \sigma_i^2)" /> とおくと、率・歪関数は次で与えられる。</p>
                <BlockMath math="R(D) = \sum_{i=1}^{k} \frac{1}{2} \log^+ \frac{\sigma_i^2}{D_i}" />
                <p>ここで <InlineMath math="\log^+ t = \max(\log t, 0)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> は、<InlineMath math="\displaystyle \lambda \mapsto \sum_i \min(\lambda, \sigma_i^2)" /> が、連続で、0 から <InlineMath math="\sum \sigma_i^2" /> まで単調に増えることから、一意に定まる。</p>
                <p className="mt-2">下界：<InlineMath math="E[d(X, \hat{X})] \le D" /> を満たす任意のテスト通信路をとり、<InlineMath math="D_i' = E[(X_i - \hat{X}_i)^2]" /> とおく。<InlineMath math="\displaystyle \sum_i D_i' \le D" /> である。<InlineMath math="X_i" /> が独立なので、Theorem 4.2-2 の証明と同じ変形で <InlineMath math="\displaystyle I(X; \hat{X}) \ge \sum_i I(X_i; \hat{X}_i)" /> であり、Theorem 4.3-1 より <InlineMath math="I(X_i; \hat{X}_i) \ge \frac{1}{2} \log^+ (\sigma_i^2 / D_i')" /> である。<InlineMath math="D_i' > \sigma_i^2" /> の成分は <InlineMath math="D_i' = \sigma_i^2" /> に置き換えても、右辺は 0 のままで、総和は小さくなるだけなので、<InlineMath math="D_i' \le \sigma_i^2" /> としてよい。</p>
                <p className="mt-2">次に、<InlineMath math="\displaystyle G(D') = \sum_i \frac{1}{2} \log^+ (\sigma_i^2 / D_i') \ge G(D) = \sum_i \frac{1}{2} \log^+ (\sigma_i^2 / D_i)" /> を示す。<InlineMath math="\ln y \ge 1 - 1/y" /> より、成分ごとに次を得る。</p>
                <p>(1) <InlineMath math="D_i = \lambda < \sigma_i^2" /> のとき：<InlineMath math="\ln \dfrac{\sigma_i^2}{D_i'} - \ln \dfrac{\sigma_i^2}{\lambda} = \ln \dfrac{\lambda}{D_i'} \ge \dfrac{\lambda - D_i'}{\lambda}" />。</p>
                <p>(2) <InlineMath math="D_i = \sigma_i^2 \le \lambda" /> のとき：<InlineMath math="\ln \dfrac{\sigma_i^2}{D_i'} \ge \dfrac{\sigma_i^2 - D_i'}{\sigma_i^2} \ge \dfrac{\sigma_i^2 - D_i'}{\lambda} \ge 0" />（<InlineMath math="D_i' \le \sigma_i^2" /> と <InlineMath math="\sigma_i^2 \le \lambda" /> による）。</p>
                <p className="mt-2">どちらも、<InlineMath math="\ln (\ldots) \ge (D_i - D_i')/\lambda" /> の形なので、足し合わせると、次が成り立つ。</p>
                <BlockMath math="G(D') - G(D) \ge \frac{1}{2\lambda} \sum_i (D_i - D_i') \cdot \log e = \frac{\log e}{2\lambda} \Bigl( D - \sum_i D_i' \Bigr) \ge 0" />
                <p>上界：各成分に、Theorem 4.3-1 のテスト通信路（歪み <InlineMath math="D_i" />）を独立に使えば、合計の歪みは <InlineMath math="\sum D_i = D" /> で、相互情報量は <InlineMath math="\displaystyle \sum_i \frac{1}{2} \log^+ (\sigma_i^2 / D_i)" /> となる。下界と上界が一致するので、定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">逆水の注ぎ込みを、具体的な数値で計算します。</p>

            <ContentBox type="example" title="Example 4.3-4 (分散 (4, 1, 1/4)、D = 3/2)">
                <p>Example 4.3-3 の情報源で、<InlineMath math="\lambda = 5/8" /> とすると、次のとおり <InlineMath math="\displaystyle \sum_i \min(\lambda, \sigma_i^2) = D" /> が成り立つ。</p>
                <BlockMath math="\frac{5}{8} + \frac{5}{8} + \frac{1}{4} = \frac{3}{2}" />
                <p>よって、<InlineMath math="D_i = (5/8,\, 5/8,\, 1/4)" /> である。3 番目の成分は <InlineMath math="\sigma_3^2 = 1/4 < \lambda" /> なので、情報を送らず、歪みは分散そのもの <InlineMath math="1/4" /> である。率は、次のとおりである。</p>
                <BlockMath math="R(D) = \frac{1}{2} \log \frac{4}{5/8} + \frac{1}{2} \log \frac{1}{5/8} = \frac{1}{2} \log 10.24 \approx 1.68" />
                <p>歪みを均等に配った場合（各 <InlineMath math="1/2" />、3 番目の成分は率 0）の率は <InlineMath math="\frac{1}{2} \log 8 + \frac{1}{2} \log 2 = 2" /> ビットで、最適な配分の方が、約 0.32 ビット小さい。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>Example 4.3-4 の逆水の注ぎ込み。棒の高さが分散 <InlineMath math="\sigma_i^2" />、青い部分が歪み <InlineMath math="D_i" />、点線が水位 <InlineMath math="\lambda = 5/8" /> である。</>}>
                <Fig4_3_1 />
            </Figure>

            <ContentBox type="remark" title="変換符号化と主成分分析との関係">
                <p>信号を圧縮するとき、成分が独立でないなら、まず、直交変換によって、独立（無相関）な成分に直します。これを<b>変換符号化</b>（transform coding）といいます。正規分布の信号なら、共分散行列の固有ベクトルの方向に座標を回すと、成分が独立になり、各成分の分散は固有値になります。この座標系が<b>主成分分析</b>で得られるものです。そのうえで、Theorem 4.3-2 のとおり、分散の小さい成分は捨て、分散の大きい成分に、同じ歪みを配って符号化するのが最適になります。JPEG の離散コサイン変換や、MP3 の変形離散コサイン変換は、この考え方を実用にしたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ガウス情報源の率・歪関数を求め、並列ガウス情報源では、逆水の注ぎ込みが最適な歪みの配分を与えることを示しました。次の節では、これまでの 2 つの理論、通信路符号化と率・歪理論を組み合わせます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウス情報源の二乗誤差歪みでは <InlineMath math="R(D) = \max\{0, \frac{1}{2} \log (\sigma^2/D)\}" /> で、歪みを 4 分の 1 にするごとに、率が 1 ビット増える（Theorem 4.3-1）。</li>
                    <li>並列ガウス情報源では、各成分の歪みを <InlineMath math="D_i = \min(\lambda, \sigma_i^2)" /> と配るのが最適で、<InlineMath math="R(D) = \sum \frac{1}{2} \log^+ (\sigma_i^2 / D_i)" />（Theorem 4.3-2）。</li>
                    <li>独立な成分に変換してから符号化する変換符号化は、この結果の実用化である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
