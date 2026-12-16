import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1 } from '../figures/Figures';

export default function StrongLawOfLargeNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                弱大数の法則は、各 <InlineMath math="n" /> で標本平均が平均から大きくずれる確率が小さいことを述べるだけで、1 つの試行列（1 つの <InlineMath math="\omega" />）を追いかけたときに標本平均が収束するかどうかは保証しません。強大数の法則は、ほとんどすべての試行列で標本平均が平均に収束すること、すなわち概収束を主張します。この節では、まず 4 次モーメントを仮定した簡単な証明を与え、次に平均の存在だけを仮定するコルモゴロフの強大数の法則を、エテマディによる初等的な方法で証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">4 次モーメントによる強大数の法則</h2>

            <p className="leading-relaxed">
                概収束を示すには、Theorem 6.1-2（ボレル＝カンテリの第 1 補題）により、ずれる確率の和が有限であることを示せば十分です。チェビシェフの不等式では評価が <InlineMath math="1/n" /> にしかならず、和が発散してしまいます。4 次モーメントを使うと、評価が <InlineMath math="1/n^2" /> に改善されます。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (4 次モーメントによる強大数の法則)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が i.i.d. で <InlineMath math="E[X_1^4] < \infty" /> なら、<InlineMath math="\mu = E[X_1]" /> について <InlineMath math="\bar{X}_n \to \mu" /> a.s. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y_i = X_i - \mu" /> とおくと、<InlineMath math="Y_i" /> は i.i.d. で <InlineMath math="E[Y_i] = 0" /> であり、<InlineMath math="m_4 = E[Y_1^4] < \infty" />、<InlineMath math="\sigma^2 = E[Y_1^2]" /> とすると <InlineMath math="\sigma^4 \le m_4" />（リアプノフの不等式）である。<InlineMath math="T_n = Y_1 + \cdots + Y_n" /> の 4 乗を展開すると、<InlineMath math="E[Y_i^3Y_j]" />、<InlineMath math="E[Y_i^2Y_jY_k]" />、<InlineMath math="E[Y_iY_jY_kY_l]" />（添字は相異なる）の形の項は、独立性（Theorem 4.3-1、Theorem 7.3-4 の証明と同様のグループ化）により <InlineMath math="E[Y_j] = 0" /> を因子にもつので 0 である。残るのは <InlineMath math="Y_i^4" /> の項と、<InlineMath math="Y_i^2Y_j^2" />（<InlineMath math="i \ne j" />）の項で、後者は <InlineMath math="\binom{4}{2} = 6" /> 通りの並べ方があるので</p>
                <BlockMath math="\begin{aligned} E[T_n^4] &= n\,m_4 + 3n(n - 1)\sigma^4 \\ &\le 3n^2 m_4 \end{aligned}" />
                <p>となる。マルコフの不等式を <InlineMath math="T_n^4" /> に適用すると、<InlineMath math="\varepsilon > 0" /> について</p>
                <BlockMath math="\begin{aligned} P(|\bar{X}_n - \mu| > \varepsilon) &= P(|T_n| > n\varepsilon) \\ &\le \frac{E[T_n^4]}{n^4\varepsilon^4} \le \frac{3m_4}{n^2\varepsilon^4} \end{aligned}" />
                <p>であり、これは <InlineMath math="n" /> について総和可能である。Theorem 6.1-2 より <InlineMath math="\bar{X}_n \to \mu" /> a.s. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有界な確率変数はすべてのモーメントをもつので、この定理がそのまま使えます。代表的な応用が、ボレルの正規数定理です。
            </p>

            <ContentBox type="example" title="Example 8.3-1 (ボレルの正規数定理)">
                <p><InlineMath math="\Omega = [0, 1)" /> 上のルベーグ測度で、<InlineMath math="\omega" /> の 2 進展開の第 <InlineMath math="k" /> 桁を <InlineMath math="d_k(\omega)" /> とする。Example 4.2-4 より <InlineMath math="d_1, d_2, \ldots" /> は <InlineMath math="\mathrm{Ber}(1/2)" /> の i.i.d. 列で、<InlineMath math="E[d_1^4] = 1/2 < \infty" /> である。Theorem 8.3-1 より</p>
                <BlockMath math="\frac{d_1(\omega) + \cdots + d_n(\omega)}{n} \to \frac{1}{2}" />
                <p>がルベーグ測度についてほとんどすべての <InlineMath math="\omega \in [0, 1)" /> で成り立つ。つまり、ほとんどすべての実数は、2 進展開で 0 と 1 が同じ割合で現れる。一方、<InlineMath math="1/3 = 0.0101\ldots_{(2)}" /> は条件を満たすが、有限 2 進小数（末尾がすべて 0）は満たさない。そのような例外は、測度 0 の集合をなす。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここで、弱法則と強法則の違いを改めて確認しておきます。
            </p>

            <ContentBox type="remark" title="強法則と弱法則の違い">
                <p>概収束は確率収束を導くので（Theorem 6.2-1）、強大数の法則は弱大数の法則を含みます。逆は一般には成り立たず、Example 8.1-4 のように、確率収束しても概収束しない独立列があります。強法則は「1 回の長い実験で観測される相対頻度が確率に収束する」ことを保証し、確率を頻度として解釈する立場を数学的に裏付けます。弱法則は「十分大きな <InlineMath math="n" /> を固定すれば、ずれる確率が小さい」ことしか述べておらず、<InlineMath math="n" /> を増やし続けたときに大きなずれが何度も起こる可能性を排除しません。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コルモゴロフの強大数の法則</h2>

            <p className="leading-relaxed">
                4 次モーメントの仮定は強すぎます。実は、平均が有限でありさえすれば強大数の法則が成り立ちます。ここではエテマディ（1981 年）による証明を紹介します。アイデアは次の 3 段階です。(i) 確率変数を正の部分と負の部分に分け、大きな値を打ち切って分散を有限にする。(ii) 指数的に増える部分列 <InlineMath math="k_n = \lfloor \alpha^n \rfloor" /> に沿って、チェビシェフの不等式とボレル＝カンテリの第 1 補題で概収束を示す。(iii) 非負なので部分和が単調であることを使い、部分列の間を埋める。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (コルモゴロフの強大数の法則)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が i.i.d. で <InlineMath math="E|X_1| < \infty" /> なら、<InlineMath math="\mu = E[X_1]" /> について <InlineMath math="\bar{X}_n \to \mu" /> a.s. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(0) 帰着：<InlineMath math="X_i = X_i^+ - X_i^-" /> と分けると、<InlineMath math="X_i^+" /> と <InlineMath math="X_i^-" /> はそれぞれ可積分な i.i.d. 列である（Proposition 4.2-2）。両者について主張を示せば差をとってよいので、以下 <InlineMath math="X_i \ge 0" /> とする。証明では、対ごとの独立性しか使わない。</p>
                <p>(1) 打ち切り：<InlineMath math="Y_k = X_k 1_{\{X_k \le k\}}" />、<InlineMath math="T_n = Y_1 + \cdots + Y_n" /> とおく。<InlineMath math="P(X_1 > t)" /> は <InlineMath math="t" /> について単調非増加なので、裾の公式（Theorem 3.1-2）より</p>
                <BlockMath math="\begin{aligned} \sum_{k=1}^\infty P(X_k \ne Y_k) &= \sum_{k=1}^\infty P(X_1 > k) \\ &\le \int_0^\infty P(X_1 > t)\,dt = E[X_1] < \infty \end{aligned}" />
                <p>である。第 1 補題（Lemma 8.1-1）より、ほとんど確実に、ある番号から先は <InlineMath math="X_k = Y_k" /> となる。よって <InlineMath math="(X_1 + \cdots + X_n) - T_n" /> はほとんど確実に有限の値で一定になり、<InlineMath math="T_n/n \to \mu" /> a.s. を示せば十分である。</p>
                <p>(2) 部分列での収束：<InlineMath math="\alpha > 1" /> を固定し、<InlineMath math="k_n = \lfloor \alpha^n \rfloor" /> とする。<InlineMath math="Y_j" /> は対ごとに独立なので無相関で（Proposition 4.4-1）、<InlineMath math="\displaystyle \mathrm{Var}(T_{k_n}) \le \sum_{j \le k_n} E[Y_j^2]" /> である。<InlineMath math="\varepsilon > 0" /> について、チェビシェフの不等式と和の順序交換により</p>
                <BlockMath math="\begin{aligned} &\sum_{n=1}^\infty P\big(|T_{k_n} - E[T_{k_n}]| > \varepsilon k_n\big) \\ &\le \frac{1}{\varepsilon^2}\sum_{n=1}^\infty \frac{1}{k_n^2}\sum_{j \le k_n} E[Y_j^2] \\ &= \frac{1}{\varepsilon^2}\sum_{j=1}^\infty E[Y_j^2]\sum_{n : k_n \ge j}\frac{1}{k_n^2} \end{aligned}" />
                <p>である。<InlineMath math="k_n \ge \alpha^n/2" /> なので、<InlineMath math="k_n \ge j" /> となる <InlineMath math="n" /> についての等比級数を評価して <InlineMath math="\displaystyle \sum_{n : k_n \ge j} k_n^{-2} \le \sum_{n : \alpha^n \ge j} 4\alpha^{-2n} \le \frac{4}{1 - \alpha^{-2}} \cdot \frac{1}{j^2}" /> となる。また、<InlineMath math="x \ge 0" /> について <InlineMath math="\displaystyle \sum_{j \ge \max(x, 1)} j^{-2} \le 2/\max(x, 1)" /> なので</p>
                <BlockMath math="\begin{aligned} \sum_{j=1}^\infty \frac{E[Y_j^2]}{j^2} &= E\Big[X_1^2\sum_{j \ge \max(X_1, 1)}\frac{1}{j^2}\Big] \\ &\le E\Big[\frac{2X_1^2}{\max(X_1, 1)}\Big] \le 2E[X_1] < \infty \end{aligned}" />
                <p>である（<InlineMath math="E[Y_j^2] = E[X_1^2 1_{\{X_1 \le j\}}]" /> を使い、単調収束定理で和と期待値を交換した）。よって上の級数は収束し、Theorem 6.1-2 より <InlineMath math="(T_{k_n} - E[T_{k_n}])/k_n \to 0" /> a.s. である。さらに単調収束定理より <InlineMath math="E[Y_j] = E[X_1 1_{\{X_1 \le j\}}] \to \mu" /> なので、その平均（チェザロ平均）も <InlineMath math="E[T_{k_n}]/k_n \to \mu" /> となる。以上より <InlineMath math="T_{k_n}/k_n \to \mu" /> a.s. である。</p>
                <p>(3) 間を埋める：<InlineMath math="Y_j \ge 0" /> なので <InlineMath math="T_m" /> は <InlineMath math="m" /> について単調非減少である。<InlineMath math="k_n \le m \le k_{n+1}" /> なら</p>
                <BlockMath math="\frac{k_n}{k_{n+1}} \cdot \frac{T_{k_n}}{k_n} \le \frac{T_m}{m} \le \frac{k_{n+1}}{k_n} \cdot \frac{T_{k_{n+1}}}{k_{n+1}}" />
                <p>であり、<InlineMath math="k_{n+1}/k_n \to \alpha" /> なので、ほとんど確実に <InlineMath math="\displaystyle \mu/\alpha \le \liminf_m T_m/m \le \limsup_m T_m/m \le \alpha\mu" /> となる。<InlineMath math="\alpha = 1 + 1/l" />（<InlineMath math="l = 1, 2, \ldots" />）について可算個の確率 1 の事象の共通部分をとれば、<InlineMath math="T_m/m \to \mu" /> a.s. である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                平均の存在は、強大数の法則にとって必要でもあります。平均が無限大なら、個々の項が <InlineMath math="n" /> に比べて大きな値を無限回とり、標本平均は収束できません。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (強大数の法則の逆)">
                <p><InlineMath math="X_1, X_2, \ldots" /> が i.i.d. で <InlineMath math="E|X_1| = \infty" /> なら、<InlineMath math="\displaystyle \limsup_n |X_n|/n = \infty" /> a.s. であり、<InlineMath math="\bar{X}_n" /> はほとんど確実に有限の極限をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c > 0" /> とする。<InlineMath math="P(|X_1| > t)" /> は単調非増加なので、裾の公式より</p>
                <BlockMath math="\begin{aligned} \sum_{n=1}^\infty P(|X_n| > cn) &\ge \int_1^\infty P\Big(\frac{|X_1|}{c} > t\Big)dt \\ &\ge \frac{E|X_1|}{c} - 1 = \infty \end{aligned}" />
                <p>である。事象 <InlineMath math="\{|X_n| > cn\}" /> は相互独立なので、第 2 補題（Lemma 8.1-2）より、ほとんど確実に <InlineMath math="|X_n| > cn" /> が無限回起こる。<InlineMath math="c = 1, 2, \ldots" /> について共通部分をとれば、<InlineMath math="\displaystyle \limsup_n |X_n|/n = \infty" /> a.s. である。</p>
                <p>もしある <InlineMath math="\omega" /> で <InlineMath math="\bar{X}_n(\omega) \to L \in \mathbb{R}" /> なら</p>
                <BlockMath math="\frac{X_n(\omega)}{n} = \bar{X}_n(\omega) - \frac{n - 1}{n}\bar{X}_{n-1}(\omega) \to L - L = 0" />
                <p>となるが、これはほとんどすべての <InlineMath math="\omega" /> で起こりえない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                強大数の法則は、統計学の基礎にある「データから分布を推定できる」という事実を正当化します。
            </p>

            <ContentBox type="example" title="Example 8.3-2 (経験分布関数)">
                <p><InlineMath math="X_1, X_2, \ldots" /> を分布関数 <InlineMath math="F" /> の i.i.d. 列とし、<b>経験分布関数</b>を</p>
                <BlockMath math="F_n(x) = \frac{1}{n}\sum_{i=1}^n 1_{\{X_i \le x\}}" />
                <p>と定める。<InlineMath math="x" /> を固定すると、<InlineMath math="1_{\{X_i \le x\}}" /> は <InlineMath math="\mathrm{Ber}(F(x))" /> の i.i.d. 列（Proposition 4.2-2）で、平均は <InlineMath math="F(x)" /> である。Theorem 8.3-2 より、各 <InlineMath math="x" /> で <InlineMath math="F_n(x) \to F(x)" /> a.s. である。データの中で <InlineMath math="x" /> 以下の値の割合を数えれば、真の分布関数の値が分かる。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>経験分布関数 <InlineMath math="F_n(x)" />（<InlineMath math="n=8" />）と <InlineMath math="U(0,1)" /> の分布関数 <InlineMath math="F(x)=x" />（青破線）。標本は <InlineMath math="0.12,0.20,0.31,0.45,0.52,0.66,0.81,0.93" /> である。</>}>
                <Fig8_3_1 />
            </Figure>

            <p className="leading-relaxed">
                この例の収束は、実はさらに強い形で成り立ちます。
            </p>

            <ContentBox type="remark" title="グリヴェンコ＝カンテリの定理">
                <p>Example 8.3-2 では、各 <InlineMath math="x" /> ごとに例外の零集合が異なるので、すべての <InlineMath math="x" /> で同時に収束するとはすぐには言えません。グリヴェンコ＝カンテリの定理は、ほとんど確実に <InlineMath math="\displaystyle \sup_x |F_n(x) - F(x)| \to 0" />、すなわち収束が <InlineMath math="x" /> について一様であることを主張します。証明は、有限個の点での収束と分布関数の単調性を組み合わせるもので、「統計学の基本定理」ともよばれます。数理統計学で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「強大数の法則」を学びました。大切な点を次に整理します。続く §8.4 では「コルモゴロフの不等式と三級数定理」に進みます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>i.i.d. で 4 次モーメントが有限なら、<InlineMath math="E[(S_n - n\mu)^4] \le 3n^2E[(X_1 - \mu)^4]" /> とボレル＝カンテリの第 1 補題により、標本平均は平均に概収束する。</li>
                    <li>コルモゴロフの強大数の法則：i.i.d. で平均が有限なら標本平均は平均に概収束する。エテマディの証明は、打ち切り、指数的部分列、単調性による補間からなる。</li>
                    <li>逆に平均が無限大なら、標本平均はほとんど確実に有限の極限をもたない。</li>
                    <li>応用として、ほとんどすべての実数は正規数であり、経験分布関数は真の分布関数に概収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
