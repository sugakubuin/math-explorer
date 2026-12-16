import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4158 } from '../figures/Figures';

export default function Content4_15_5_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">可換な有限群では、既約表現はすべて 1 次です。指標は群から円周への準同型であり、関数を指標の一次結合に展開することは、フーリエ級数の有限版になります。信号処理の離散フーリエ変換は、巡回群の場合です。この節では、フーリエ変換の基本性質を確かめ、ランダムな移動を繰り返すときの分布の収束を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可換群の指標と離散フーリエ変換</h2>

            <p className="leading-relaxed">以下この項では、<InlineMath math="A" /> を有限可換群とします。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (指標群)">
                <p><InlineMath math="A" /> の既約指標、すなわち準同型 <InlineMath math="\chi : A \to \mathbb{C}^{\times}" /> の全体を <InlineMath math="\hat{A}" /> と書き、<InlineMath math="A" /> の<b>指標群</b>（character group、双対群）という。積は値の積で定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (巡回群の指標群)">
                <p><InlineMath math="A = \mathbb{Z}/n\mathbb{Z}" /> では</p>
                <BlockMath math="\chi_j(x) = e^{2\pi i j x / n} \quad (0 \leq j < n)" />
                <p className="mt-2">の <InlineMath math="n" /> 個が指標のすべてで、<InlineMath math="\chi_j \chi_k = \chi_{j+k}" /> より <InlineMath math="\hat{A} \cong \mathbb{Z}/n\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の有限可換群でも、指標群は元の群と同型になります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (指標群の構造)">
                <p>(1) <InlineMath math="|\hat{A}| = |A|" /> であり、<InlineMath math="\chi \neq \chi'" /> ならば <InlineMath math="\displaystyle \sum_{x} \chi(x) \overline{\chi'(x)} = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x \neq 0" /> ならば <InlineMath math="\displaystyle \sum_{\chi} \chi(x) = 0" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\hat{A} \cong A" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は、可換群の共役類がすべて1元であることと、2つの直交関係による。</p>
                <p className="mt-2">(3) 有限可換群は巡回群の直積である（3-9 環論 の Theorem 11.4-1）。直積の指標は、各因子の指標の組と1対1に対応するので <InlineMath math="\widehat{A_1 \times A_2} \cong \hat{A_1} \times \hat{A_2}" /> であり、巡回群の場合に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指標を使って、関数を周波数の成分に分解します。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (フーリエ変換と畳み込み)">
                <p><InlineMath math="f : A \to \mathbb{C}" /> に対し</p>
                <BlockMath math="\hat{f}(\chi) = \sum_{x \in A} f(x) \, \overline{\chi(x)}" />
                <p className="mt-2">を <InlineMath math="f" /> の<b>フーリエ変換</b>（Fourier transform）という。また次の関数を <InlineMath math="f" /> と <InlineMath math="g" /> の<b>畳み込み</b>（convolution）という。</p>
                <BlockMath math="(f * g)(x) = \sum_{y \in A} f(y) \, g(x - y)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (デルタ関数の変換)">
                <p><InlineMath math="a" /> で <InlineMath math="1" />、他で <InlineMath math="0" /> の関数 <InlineMath math="\delta_a" /> の変換は <InlineMath math="\hat{\delta_a}(\chi) = \overline{\chi(a)}" /> であり、すべての周波数で絶対値が <InlineMath math="1" /> である。一様な関数 <InlineMath math="1/|A|" /> の変換は、自明指標で <InlineMath math="1" />、他で <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">フーリエ変換は、関数を指標の方向の成分に分解する操作です。この操作が役に立つのは、情報を失わずに元に戻せること、長さが定数倍を除いて保たれること、そして畳み込みが値ごとの積になることの3点によります。これらをまとめて証明します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (反転公式とプランシュレルの公式)">
                <p>次が成り立つ。</p>
                <p className="mt-2">(1) 反転公式</p>
                <BlockMath math="f(x) = \frac{1}{|A|} \sum_{\chi \in \hat{A}} \hat{f}(\chi) \, \chi(x)" />
                <p className="mt-2">(2) プランシュレルの公式</p>
                <BlockMath math="\sum_{x \in A} |f(x)|^2 = \frac{1}{|A|} \sum_{\chi \in \hat{A}} |\hat{f}(\chi)|^2" />
                <p className="mt-2">(3) <InlineMath math="\widehat{f * g} = \hat{f} \, \hat{g}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 右辺に定義を代入すると <InlineMath math="\displaystyle \sum_{y} f(y) \frac{1}{|A|} \sum_{\chi} \chi(x - y)" /> となり、Proposition 5.4-1 (2) により <InlineMath math="f(x)" /> である。</p>
                <p className="mt-2">(2) 指標が類関数の正規直交基底であること（Theorem 2.2-2）と (1) による。</p>
                <p className="mt-2">(3) <InlineMath math="\chi(x) = \chi(y) \chi(x - y)" /> を使うと、和が2つの和の積に分かれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限群上のランダムウォーク</h2>

            <p className="leading-relaxed">確率分布 <InlineMath math="P" /> に従って群の元を選び、次々に足していく移動を考えます。</p>

            <ContentBox type="definition" title="Definition 5.4-3 (ランダムウォーク)">
                <p><InlineMath math="A" /> 上の確率分布 <InlineMath math="P" /> に対し、独立に選んだ <InlineMath math="k" /> 個の増分の和の分布は <InlineMath math="P^{*k} = P * \cdots * P" /> である。これを <InlineMath math="P" /> が定める <InlineMath math="A" /> 上の<b>ランダムウォーク</b>（random walk）という。一様分布 <InlineMath math="U(x) = 1/|A|" /> との<b>全変動距離</b>を次で定める。</p>
                <BlockMath math="\| Q - U \| = \frac{1}{2} \sum_{x \in A} |Q(x) - U(x)|" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-3 (円周上の単純な移動)">
                <p><InlineMath math="A = \mathbb{Z}/5\mathbb{Z}" />、<InlineMath math="P(\pm 1) = 1/2" /> とする。2回の移動後の分布は、<InlineMath math="0" /> で <InlineMath math="1/2" />、<InlineMath math="\pm 2" /> で <InlineMath math="1/4" /> である。回数を増やすと、分布は一様分布 <InlineMath math="1/5" /> に近づく。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>5点の円周上のランダムウォーク。移動回数が2、4、12のときの分布を示す。回数を増やすと一様分布に近づく。</>}>
                <Fig4158 />
            </Figure>

            <p className="leading-relaxed">収束の速さは、フーリエ変換の大きさで評価できます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (上界の補題)">
                <BlockMath math="\| P^{*k} - U \|^2 \leq \frac{1}{4} \sum_{\chi \neq 1} |\hat{P}(\chi)|^{2k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コーシー＝シュワルツの不等式により、距離の2乗は <InlineMath math="\displaystyle \frac{|A|}{4} \sum_{x} |P^{*k}(x) - U(x)|^2" /> 以下である。差の変換は、自明指標で <InlineMath math="1 - 1 = 0" />、他の指標で <InlineMath math="\hat{P}(\chi)^k" /> である。プランシュレルの公式を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上界の補題は、分布そのものを計算しなくても、1回分の変換の値さえ分かれば、回数を重ねたときの距離を見積もれることを意味します。では、距離が 0 に近づくのはどのような場合でしょうか。変換の絶対値を使って、収束するかどうかを完全に判定できます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (収束の判定)">
                <p><InlineMath math="P^{*k}" /> が <InlineMath math="U" /> に収束するための必要十分条件は、すべての <InlineMath math="\chi \neq 1" /> で <InlineMath math="|\hat{P}(\chi)| < 1" /> となることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性は上界の補題から従う。<InlineMath math="P^{*k} \to U" /> ならば、有限和だから変換も収束し、<InlineMath math="\chi \neq 1" /> で <InlineMath math="\hat{P}(\chi)^k \to 0" /> となる。よって <InlineMath math="|\hat{P}(\chi)| < 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">判定条件が破れるのは、増分の台がある剰余類に偏っていて、何回移動しても行ける場所が限られる場合です。左右に1歩ずつ進む移動では、点の個数の偶奇がこの違いを生みます。</p>

            <ContentBox type="example" title="Example 5.4-4 (偶数と奇数の違い)">
                <p><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の左右移動では <InlineMath math="\hat{P}(\chi_j) = \cos (2\pi j / n)" /> である。<InlineMath math="n" /> が奇数なら <InlineMath math="j \neq 0" /> で絶対値は <InlineMath math="1" /> より小さく、収束する。<InlineMath math="n" /> が偶数なら <InlineMath math="j = n/2" /> で <InlineMath math="-1" /> になり、偶奇が交互に現れて収束しない。</p>
            </ContentBox>

            <p className="leading-relaxed">フーリエ変換を使うと、畳み込みという複雑な操作が掛け算に変わり、長時間のふるまいが一目で分かるようになります。</p>

            <ContentBox type="remark" title="カードを切る回数">
                <p>カードをシャッフルする操作は、対称群上のランダムウォークとして定式化できます。非可換な群では、指標の代わりに既約表現の行列値のフーリエ変換を使います。ディアコニスらは、この方法でカードのシャッフルを解析しました。また、リフルシャッフルについては、組合せ論的な解析により、52枚のトランプは約7回でほぼ一様に混ざることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">群上のフーリエ解析は、符号理論、組合せ論、整数論の指標和の評価など、広い範囲で使われます。可換群の指標がそろって正規直交基底になるという一つの事実が、これらの応用を支えています。非可換な群では、行列に値をもつ変換を考えることで、同じ方針が通用します。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可換群の指標群は、元の群と同型である。</li>
                    <li>反転公式、プランシュレルの公式、畳み込みの公式が成り立つ。</li>
                    <li>ランダムウォークの一様分布への近さは、<InlineMath math="|\hat{P}(\chi)|" /> の大きさで評価できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
