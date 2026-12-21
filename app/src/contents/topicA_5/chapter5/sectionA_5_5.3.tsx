import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function BroadcastAndInterferenceChannels() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、通信路に複数の端がある、さらに 2 つの設定を調べます。1 つ目は、1 人の送り手が、2 人の受け手に、それぞれ別のメッセージを送る<b>放送通信路</b>です。ラジオ放送のように、同じ電波を、受信状態の違う受け手が受け取ります。電波の弱い受け手と強い受け手では、受け取れる情報量が違います。2 つ目は、2 組の送り手と受け手が、同じ周波数帯で同時に通信し、互いに混信する<b>干渉通信路</b>です。</p>

            <p className="leading-relaxed">放送通信路は、劣化型という、重要な特別な場合に、容量領域が完全にわかります。それを達成するのは、メッセージを重ねて符号化する「重ね合わせ符号化」です。一方、干渉通信路は、半世紀以上たった今も、容量領域が一般には求まっていない、情報理論の大きな未解決問題です。ここでは、時間共有による達成可能性と、各組の単独の容量による上界を示すにとどめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">放送通信路</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (放送通信路)">
                <p>有限集合 <InlineMath math="\mathcal{X}, \mathcal{Y}_1, \mathcal{Y}_2" /> と、遷移確率 <InlineMath math="p(y_1, y_2 \mid x)" /> の組を、<b>離散無記憶の放送通信路</b>（broadcast channel）という。送り手が <InlineMath math="x" /> を送ると、受け手 1 が <InlineMath math="y_1" />、受け手 2 が <InlineMath math="y_2" /> を受け取る。</p>
                <p className="mt-2"><InlineMath math="(2^{nR_1}, 2^{nR_2}, n)" /> 符号は、次の組である。</p>
                <p>(1) 符号化：独立なメッセージ <InlineMath math="(w_1, w_2)" /> から <InlineMath math="x^n(w_1, w_2)" /> を決める 1 つの符号器。</p>
                <p>(2) 復号：受け手 1 が <InlineMath math="\hat{w}_1 = g_1(y_1^n)" />、受け手 2 が <InlineMath math="\hat{w}_2 = g_2(y_2^n)" />。</p>
                <p className="mt-2">誤り確率を <InlineMath math="P_e^{(n)} = P\bigl( (\hat{W}_1, \hat{W}_2) \ne (W_1, W_2) \bigr)" /> とし、達成可能な率の組と容量領域は、Definition 5.1-1 と同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (受信状態の違う 2 人)">
                <p>同じ入力 <InlineMath math="x \in \{0, 1\}" /> に対して、受け手 1 は、誤り率 0.1 の BSC を通した出力を、受け手 2 は、誤り率 0.2 の BSC を通した出力を受け取るとする。それぞれ単独の容量は、<InlineMath math="C_1 = 1 - h(0.1) \approx 0.531" /> ビット、<InlineMath math="C_2 = 1 - h(0.2) \approx 0.278" /> ビットである。送り手が、受け手 1 だけに送れば <InlineMath math="(R_1, R_2) = (0.531, 0)" />、受け手 2 だけなら <InlineMath math="(0, 0.278)" /> が達成できる。2 人に同時に送るとき、どんな組が達成できるかが、問題である。</p>
            </ContentBox>

            <p className="leading-relaxed">Example 5.3-1 のように、一方の受け手が、他方より良い（雑音が少ない）受信状態にあるとき、良い受け手は、悪い受け手が受け取る情報を、すべて受け取れるはずです。この状況を、「劣化」という概念で表します。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (物理的に劣化した放送通信路)">
                <p>放送通信路が、次の形に書けるとき、<b>物理的に劣化している</b>（physically degraded）という。</p>
                <BlockMath math="p(y_1, y_2 \mid x) = p(y_1 \mid x)\, p(y_2 \mid y_1)" />
                <p>すなわち、<InlineMath math="X \to Y_1 \to Y_2" /> がマルコフ連鎖で、受け手 2 の出力は、受け手 1 の出力に、さらに雑音を加えたものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (2 つの BSC)">
                <p>受け手 1 が <InlineMath math="Y_1 = X \oplus N_1" />（<InlineMath math="N_1 \sim \mathrm{Bernoulli}(0.1)" />）を受け取り、受け手 2 が <InlineMath math="Y_2 = Y_1 \oplus N_2" />（<InlineMath math="N_2 \sim \mathrm{Bernoulli}(0.125)" />、<InlineMath math="N_1, N_2" /> は独立）を受け取るとする。Proposition 3.1-1 により、<InlineMath math="X \to Y_2" /> の誤り率は <InlineMath math="0.1 * 0.125 = 0.1 \times 0.875 + 0.9 \times 0.125 = 0.2" /> である。</p>
                <p className="mt-2">したがって、<InlineMath math="Y_2" /> は、誤り率 0.2 の BSC を通した出力と、周辺分布が同じである。放送通信路では、各受け手は、自分の出力だけで復号するので、容量領域は、周辺の遷移確率 <InlineMath math="p(y_1 \mid x)" />、<InlineMath math="p(y_2 \mid x)" /> だけで決まる。よって、Example 5.3-1 の通信路の容量領域は、この物理的に劣化した通信路の容量領域に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">劣化型の放送通信路の容量領域は、補助的な確率変数 <InlineMath math="U" /> を使って表されます。<InlineMath math="U" /> は、送り手が、悪い受け手のメッセージ <InlineMath math="w_2" /> を表すために使う「大まかな信号」（雲の中心）です。この大まかな信号に、良い受け手のメッセージ <InlineMath math="w_1" /> を、「細かい修飾」（衛星）として重ねて送ります。これを<b>重ね合わせ符号化</b>（superposition coding）といいます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (劣化型放送通信路の容量領域)">
                <p>物理的に劣化した放送通信路の容量領域は、<InlineMath math="U \to X \to Y_1 \to Y_2" /> がマルコフ連鎖になる分布 <InlineMath math="p(u) p(x \mid u)" /> のそれぞれについて、次の 2 つの不等式を満たす組 <InlineMath math="(R_1, R_2)" /> の集合の和集合の閉包である。</p>
                <BlockMath math="R_2 \le I(U; Y_2), \qquad R_1 \le I(X; Y_1 \mid U)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><b>順</b>（重ね合わせ符号化）：<InlineMath math="p(u) p(x \mid u)" /> を固定する。各 <InlineMath math="w_2" /> に、<InlineMath math="p(u)" /> に従って、雲の中心 <InlineMath math="u^n(w_2)" /> を独立に選ぶ。各 <InlineMath math="(w_1, w_2)" /> に、<InlineMath math="p(x \mid u_i(w_2))" /> に従って、成分ごとに独立に、衛星 <InlineMath math="x^n(w_1, w_2)" /> を選ぶ。受け手 2 は、<InlineMath math="y_2^n" /> から、<InlineMath math="u^n(w_2)" /> と結合典型になる <InlineMath math="w_2" /> を探す。Theorem 3.3-2 と同様の評価により、<InlineMath math="R_2 < I(U; Y_2)" /> なら復号できる。受け手 1 は、まず、同じ方法で <InlineMath math="w_2" /> を復号する。データ処理不等式（Theorem 1.3-2）より <InlineMath math="I(U; Y_2) \le I(U; Y_1)" /> なので、<InlineMath math="R_2 < I(U; Y_2)" /> のとき、受け手 1 にも <InlineMath math="w_2" /> が復号できる。次に、<InlineMath math="u^n(w_2)" /> を知っているものとして、<InlineMath math="(x^n(w_1, w_2), y_1^n)" /> が結合典型になる <InlineMath math="w_1" /> を探す。<InlineMath math="R_1 < I(X; Y_1 \mid U)" /> なら復号できる。</p>
                <p className="mt-2"><b>逆</b>：<InlineMath math="W_1, W_2" /> を独立で一様とする。ファノの不等式（Theorem 1.3-3）より、<InlineMath math="nR_2 \le I(W_2; Y_2^n) + n\varepsilon_n" />、<InlineMath math="nR_1 \le I(W_1; Y_1^n \mid W_2) + n\varepsilon_n" /> である。補助変数を <InlineMath math="U_i = (W_2, Y_1^{i-1})" /> と定める。連鎖律と、劣化型であること（<InlineMath math="Y_2^{i-1}" /> が <InlineMath math="Y_1^{i-1}" /> から、独立な雑音を加えて作られる）から、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} I(W_2; Y_2^n) &= \sum_i I(W_2; Y_{2i} \mid Y_2^{i-1}) \\ &\le \sum_i I(W_2, Y_2^{i-1}; Y_{2i}) \\ &\le \sum_i I(W_2, Y_1^{i-1}; Y_{2i}) \\ &= \sum_i I(U_i; Y_{2i}) \end{aligned}" />
                <p>また、<InlineMath math="\displaystyle I(W_1; Y_1^n \mid W_2) = \sum_i I(W_1; Y_{1i} \mid W_2, Y_1^{i-1}) \le \sum_i I(X_i; Y_{1i} \mid U_i)" /> である（通信路に記憶がないので、<InlineMath math="U_i \to X_i \to Y_{1i}" /> がマルコフ連鎖）。時間共有変数 <InlineMath math="Q" />（Theorem 5.1-1 の証明と同様）を使って、<InlineMath math="n" /> 個の項の平均を 1 つの分布で表し、定理の領域に入ることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">劣化型放送通信路の定理を、BSC の例で見ます。</p>

            <ContentBox type="example" title="Example 5.3-3 (BSC の放送通信路の容量領域)">
                <p>Example 5.3-2 の通信路で、<InlineMath math="U \sim \mathrm{Bernoulli}(1/2)" />、<InlineMath math="V \sim \mathrm{Bernoulli}(\beta)" />（独立、<InlineMath math="0 \le \beta \le 1/2" />）として、<InlineMath math="X = U \oplus V" /> とおく。<InlineMath math="U \to Y_2" /> は、<InlineMath math="V \oplus N_1 \oplus N_2" /> の雑音をもつ BSC で、その誤り率は <InlineMath math="\beta * 0.2" /> であり、<InlineMath math="U" /> を与えたときの <InlineMath math="Y_1" /> の雑音は <InlineMath math="V \oplus N_1" />（誤り率 <InlineMath math="\beta * 0.1" />）なので、次が成り立つ。</p>
                <BlockMath math="R_2 \le 1 - h(\beta * 0.2), \qquad R_1 \le h(\beta * 0.1) - h(0.1)" />
                <p><InlineMath math="\beta" /> を 0 から 1/2 まで動かすと、<InlineMath math="(R_1, R_2)" /> は、<InlineMath math="(0, 0.278)" /> から <InlineMath math="(0.531, 0)" /> まで動く。たとえば <InlineMath math="\beta = 0.1" /> のとき、<InlineMath math="\beta * 0.2 = 0.26" />、<InlineMath math="\beta * 0.1 = 0.18" /> なので、<InlineMath math="R_2 \le 1 - 0.827 = 0.173" />、<InlineMath math="R_1 \le 0.680 - 0.469 = 0.211" /> である。同じ <InlineMath math="R_1 = 0.211" /> で、時間共有（2 つの端点を結ぶ線分）が達成する <InlineMath math="R_2" /> は <InlineMath math="0.278 \times (1 - 0.211/0.531) \approx 0.168" /> で、重ね合わせ符号化の方が、わずかに大きい。この BSC の放送通信路では、重ね合わせ符号化が、時間共有より真に良い。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>Example 5.3-3 の容量領域の境界（実線）。点線は時間共有、赤い点は <InlineMath math="\beta = 0.1" /> の点 <InlineMath math="(0.211, 0.173)" /> である。</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">干渉通信路</h2>

            <ContentBox type="definition" title="Definition 5.3-3 (干渉通信路)">
                <p>遷移確率 <InlineMath math="p(y_1, y_2 \mid x_1, x_2)" /> の通信路に、2 組の送り手と受け手がつながり、送り手 <InlineMath math="k" /> は、自分のメッセージ <InlineMath math="W_k" /> から <InlineMath math="x_k^n(w_k)" /> を作り、受け手 <InlineMath math="k" /> は、自分の出力 <InlineMath math="y_k^n" /> だけから <InlineMath math="\hat{w}_k = g_k(y_k^n)" /> を求める。これを<b>干渉通信路</b>（interference channel）という。</p>
                <p className="mt-2">誤り確率を <InlineMath math="P_e^{(n)} = P\bigl( (\hat{W}_1, \hat{W}_2) \ne (W_1, W_2) \bigr)" /> とし、達成可能な組と容量領域を、Definition 5.1-1 と同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (2 元加算の干渉通信路)">
                <p><InlineMath math="x_1, x_2 \in \{0, 1\}" /> で、2 人の受け手が、どちらも 2 人の入力の和 <InlineMath math="Y_1 = Y_2 = X_1 + X_2" /> を受け取る通信路を考える。受け手は、自分に宛てられたメッセージだけを知りたいが、自分の出力には、相手の信号が、自分の信号と同じ強さで混ざっている。このような、干渉が、信号と同程度に強い場合を、強い干渉という。</p>
            </ContentBox>

            <p className="leading-relaxed">干渉通信路の容量領域は一般にはわかっていません。そこで、まず、確実に言える 2 つのことを調べます。1 つは、時間を分けて、順番に使えば達成できる率の組、もう 1 つは、どんな符号でも超えられない上限です。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (内側と外側の評価)">
                <p>干渉通信路について、次が成り立つ。</p>
                <p>(1) 送り手 2 が固定の記号 <InlineMath math="x_2^0" /> だけを送るとき、送り手 1 が受け手 1 に送れる最大の率を <InlineMath math="C_1^0" />、送り手 1 が固定の記号 <InlineMath math="x_1^0" /> だけを送るとき、送り手 2 が受け手 2 に送れる最大の率を <InlineMath math="C_2^0" /> とする。このとき、<InlineMath math="0 \le \lambda \le 1" /> に対して、<InlineMath math="(\lambda C_1^0,\, (1 - \lambda) C_2^0)" /> は達成可能である（時間共有）。</p>
                <p>(2) 達成可能な組 <InlineMath math="(R_1, R_2)" /> は、<InlineMath math="\displaystyle R_1 \le C_1^{\mathrm{ub}} = \max_{p(x_1) p(x_2)} I(X_1; Y_1 \mid X_2)" />、<InlineMath math="\displaystyle R_2 \le C_2^{\mathrm{ub}} = \max_{p(x_1) p(x_2)} I(X_2; Y_2 \mid X_1)" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 長さ <InlineMath math="n" /> の符号を、前半の <InlineMath math="\lambda n" /> 回では、送り手 1 だけが（送り手 2 は <InlineMath math="x_2^0" /> を送って）使い、後半の <InlineMath math="(1 - \lambda)n" /> 回では、送り手 2 だけが使う。前半は、受け手 1 から見て、通常の 1 対 1 の通信路で、通信路符号化定理（Theorem 3.3-2）により、率 <InlineMath math="C_1^0" /> 未満で誤り確率を 0 にできる。後半の受け手 2 も同様である。合計の率は、各メッセージのビット数を <InlineMath math="n" /> で割ると、<InlineMath math="(\lambda C_1^0, (1 - \lambda) C_2^0)" /> である。</p>
                <p className="mt-2">(2) 受け手 1 に、<InlineMath math="W_2" />（したがって <InlineMath math="X_2^n" />）を、さらに教えても、復号が難しくなることはない。ファノの不等式から、<InlineMath math="nR_1 \le I(W_1; Y_1^n \mid W_2) + n\varepsilon_n" /> であり、Theorem 5.1-1 の逆の証明と同じ変形で、<InlineMath math="\displaystyle I(W_1; Y_1^n \mid W_2) \le \sum_i I(X_{1i}; Y_{1i} \mid X_{2i}) \le n C_1^{\mathrm{ub}}" /> となる。<InlineMath math="R_2" /> も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">内側と外側の評価を、2 元加算の干渉通信路で見ます。</p>

            <ContentBox type="example" title="Example 5.3-5 (2 元加算の干渉通信路の評価)">
                <p>Example 5.3-4 の通信路で、<InlineMath math="x_2^0 = 0" /> とすると、<InlineMath math="Y_1 = X_1" /> で雑音がなく、<InlineMath math="C_1^0 = 1" />。同様に <InlineMath math="C_2^0 = 1" /> である。時間共有は、<InlineMath math="R_1 + R_2 = 1" /> の三角形（頂点 <InlineMath math="(0, 0), (1, 0), (0, 1)" />）を達成する。上界は、Example 5.1-2 より <InlineMath math="C_1^{\mathrm{ub}} = C_2^{\mathrm{ub}} = 1" /> で、1 辺 1 の正方形である。</p>
                <p className="mt-2">この例では、時間共有と上界の間に、隙間がある。実は、2 人の受け手がどちらも出力 <InlineMath math="Y = X_1 + X_2" /> を受け取るので、受け手が、<InlineMath math="W_1, W_2" /> の両方を復号するようにすれば、これは多元接続通信路の問題になり、Example 5.1-2 の五角形（<InlineMath math="R_1 + R_2 \le 3/2" />）が達成できる。時間共有（<InlineMath math="R_1 + R_2 \le 1" />）より真に大きい。</p>
            </ContentBox>


            <p className="leading-relaxed">干渉通信路の容量領域について、補足します。</p>

            <ContentBox type="remark" title="干渉通信路は未解決問題であること">
                <p>一般の干渉通信路の容量領域は、1970 年代に問題が提起されてから、現在も求まっていません。知られているのは、特別な場合の容量領域です。干渉が非常に強い場合（Example 5.3-4 のように、各受け手が、相手のメッセージも復号できる場合）は、受け手が両方のメッセージを復号する方式が最適です。干渉が弱い場合には、干渉を雑音とみなす方式が（ある範囲で）最適です。その中間の場合に、メッセージを共通部分と私的部分に分ける、<b>ハン＝小林</b>（Han–Kobayashi）の方式が、最もよく知られた、達成可能な領域を与えます。ただし、それが容量領域に一致するかどうかは、一般にはわかっていません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、劣化型の放送通信路の容量領域を、重ね合わせ符号化で求め、干渉通信路で、達成できる範囲と超えられない範囲を調べました。次の節では、通信路が確率的な雑音をもたない、グラフとしてのネットワークで、情報を送る問題を扱います。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>劣化型放送通信路の容量領域は、<InlineMath math="R_2 \le I(U; Y_2)" />、<InlineMath math="R_1 \le I(X; Y_1 \mid U)" /> の和集合で、重ね合わせ符号化で達成される（Theorem 5.3-1）。</li>
                    <li>BSC の放送通信路では、重ね合わせ符号化が時間共有より大きな領域を与える（Example 5.3-3）。</li>
                    <li>干渉通信路では、時間共有が達成する領域と、単独の容量による上界を示せるが、容量領域は一般に未解決である（Proposition 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
