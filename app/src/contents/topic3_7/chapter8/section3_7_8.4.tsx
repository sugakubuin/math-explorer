import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KolmogorovThreeSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">独立な確率変数の級数 <InlineMath math="\displaystyle \sum X_n" /> は、いつ収束するでしょうか。0-1 法則により、収束する確率は <InlineMath math="0" /> か <InlineMath math="1" /> です。本節では、どちらになるかを完全に判定する三級数定理を示します。以下、<InlineMath math="X_1, X_2, \ldots" /> は独立とし、<InlineMath math="S_n = X_1 + \cdots + X_n" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コルモゴロフの不等式</h2>
            <p className="leading-relaxed">チェビシェフの不等式は、1つの時刻 <InlineMath math="n" /> での <InlineMath math="|S_n|" /> を評価します。独立性があると、同じ右辺で、途中の最大値まで評価できます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-1 (コルモゴロフの不等式)">
                <p>各 <InlineMath math="X_k" /> が平均 <InlineMath math="0" /> で分散が有限ならば、任意の <InlineMath math="\varepsilon > 0" /> に対して次が成り立つ。</p>
                <BlockMath math="P \Bigl( \max_{1 \leq k \leq n} |S_k| \geq \varepsilon \Bigr) \leq \frac{V(S_n)}{\varepsilon^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_k" /> を「<InlineMath math="|S_k| \geq \varepsilon" /> となる最初の番号が <InlineMath math="k" />」という事象とする。<InlineMath math="A_k" /> は互いに排反である。<InlineMath math="1_{A_k} S_k" /> は <InlineMath math="X_1, \ldots, X_k" /> の関数で、<InlineMath math="S_n - S_k" /> と独立なので <InlineMath math="E[1_{A_k} S_k (S_n - S_k)] = 0" /> である。よって次を得る。</p>
                <BlockMath math="\begin{aligned} E[S_n^2 1_{A_k}] &= E[(S_k + (S_n - S_k))^2 1_{A_k}] \\ &\geq E[S_k^2 1_{A_k}] \geq \varepsilon^2 P(A_k) \end{aligned}" />
                <p><InlineMath math="k" /> について足すと、左辺は <InlineMath math="E[S_n^2] = V(S_n)" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この不等式から、分散の和による収束の判定法が得られます。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (分散の和による収束判定)">
                <p><InlineMath math="E[X_n] = 0" /> かつ <InlineMath math="\displaystyle \sum V(X_n) < \infty" /> ならば、<InlineMath math="\displaystyle \sum X_n" /> は概収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m" /> を固定して Theorem 8.4-1 を <InlineMath math="X_{m+1}, X_{m+2}, \ldots" /> に使い、<InlineMath math="n \to \infty" /> とすると次を得る。</p>
                <BlockMath math="P \Bigl( \sup_{k > m} |S_k - S_m| > \varepsilon \Bigr) \leq \frac{1}{\varepsilon^2} \sum_{n > m} V(X_n)" />
                <p>右辺は <InlineMath math="m \to \infty" /> で <InlineMath math="0" /> に収束する。事象「すべての <InlineMath math="m" /> で <InlineMath math="\displaystyle \sup_{k > m} |S_k - S_m| > \varepsilon" />」の確率は <InlineMath math="0" /> となる。<InlineMath math="\varepsilon = 1/j" /> として可算個の例外を除くと、<InlineMath math="(S_n)" /> はほとんど確実にコーシー列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例で威力を確かめます。</p>

            <ContentBox type="example" title="Example 8.4-1 (ランダムな符号の級数)">
                <p><InlineMath math="\varepsilon_n" /> を <InlineMath math="\pm 1" /> を確率 <InlineMath math="1/2" /> ずつとる独立な変数とする。<InlineMath math="X_n = \varepsilon_n / n" /> では <InlineMath math="\displaystyle \sum V(X_n) = \sum 1/n^2 < \infty" /> なので、<InlineMath math="\displaystyle \sum \varepsilon_n / n" /> はほとんど確実に収束する。調和級数は発散するが、符号がランダムなら収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三級数定理</h2>
            <p className="leading-relaxed">平均や分散が存在しない場合も扱えるように、大きな値を切り落とします。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (コルモゴロフの三級数定理)">
                <p><InlineMath math="c > 0" /> とし、<InlineMath math="Y_n = X_n 1_{\{ |X_n| \leq c \}}" /> とおく。<InlineMath math="\displaystyle \sum X_n" /> が概収束するための必要十分条件は、次の3つの級数がすべて収束することである。</p>
                <p>(1) <InlineMath math="\displaystyle \sum P(|X_n| > c)" /></p>
                <p>(2) <InlineMath math="\displaystyle \sum E[Y_n]" /></p>
                <p>(3) <InlineMath math="\displaystyle \sum V(Y_n)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>十分性。(3) と Theorem 8.4-2 より <InlineMath math="\displaystyle \sum (Y_n - E[Y_n])" /> は概収束し、(2) より <InlineMath math="\displaystyle \sum Y_n" /> も概収束する。(1) とボレル＝カンテリの第1補題より、ほとんど確実に有限個を除いて <InlineMath math="X_n = Y_n" /> である。</p>
                <p>必要性。<InlineMath math="\displaystyle \sum X_n" /> が収束すれば <InlineMath math="X_n \to 0" /> なので、<InlineMath math="|X_n| > c" /> は有限回しか起こらない。独立性とボレル＝カンテリの第2補題より (1) が成り立つ。したがって <InlineMath math="\displaystyle \sum Y_n" /> も概収束する。</p>
                <p><InlineMath math="(Y_n)" /> の独立なコピー <InlineMath math="(Y_n')" /> をとり、<InlineMath math="Z_n = Y_n - Y_n'" /> とする。<InlineMath math="Z_n" /> は独立、平均 <InlineMath math="0" />、<InlineMath math="|Z_n| \leq 2c" /> で、<InlineMath math="\displaystyle \sum Z_n" /> は概収束する。部分和 <InlineMath math="T_n" /> は有界なので、ある <InlineMath math="L" /> で <InlineMath math="\displaystyle \delta = P(\sup_n |T_n| \leq L) > 0" /> となる。<InlineMath math="\tau" /> を <InlineMath math="|T_n| > L" /> となる最初の <InlineMath math="n" /> とし、<InlineMath math="a_n = E[T_n^2 1_{\{\tau > n\}}] \leq L^2" /> とおく。事象 <InlineMath math="\{ \tau \geq n \}" /> は <InlineMath math="Z_n" /> と独立なので次を得る。</p>
                <BlockMath math="\begin{aligned} E[T_n^2 1_{\{\tau \geq n\}}] &= a_{n-1} + V(Z_n) P(\tau \geq n) \\ &\leq a_n + (L + 2c)^2 P(\tau = n) \end{aligned}" />
                <p><InlineMath math="n = 1, \ldots, N" /> で足すと <InlineMath math="\displaystyle \sum_{n \leq N} V(Z_n) P(\tau \geq n) \leq L^2 + (L+2c)^2" /> となる。<InlineMath math="P(\tau \geq n) \geq \delta" /> より <InlineMath math="\displaystyle \sum V(Z_n) < \infty" /> である。<InlineMath math="V(Z_n) = 2 V(Y_n)" /> なので (3) が成り立つ。</p>
                <p>最後に、(3) と Theorem 8.4-2 より <InlineMath math="\displaystyle \sum (Y_n - E[Y_n])" /> は概収束する。<InlineMath math="\displaystyle \sum Y_n" /> も概収束するので、差である (2) が収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの条件のどれか1つでも破れれば、級数はほとんど確実に発散します。</p>

            <ContentBox type="example" title="Example 8.4-2 (指数の境目)">
                <p><InlineMath math="X_n = \varepsilon_n / n^{\alpha}" />（<InlineMath math="\alpha > 0" />）を考える。<InlineMath math="c = 1" /> とすると <InlineMath math="Y_n = X_n" />、<InlineMath math="E[Y_n] = 0" />、<InlineMath math="V(Y_n) = n^{-2\alpha}" /> である。よって <InlineMath math="\displaystyle \sum X_n" /> が概収束するのは <InlineMath math="\alpha > 1/2" /> のとき、かつそのときに限る。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="強大数の法則との関係">
                <p><InlineMath math="\displaystyle \sum X_n / n" /> が収束すれば、クロネッカーの補題により <InlineMath math="S_n / n \to 0" /> が従います。そのため、三級数定理は強大数の法則の証明にも使えます。コルモゴロフの不等式は、マルチンゲールに対するドゥーブの最大不等式へ一般化されます（4-18 確率論II）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コルモゴロフの不等式は、部分和の最大値を分散で評価する。</li>
                    <li>平均 <InlineMath math="0" /> で分散の和が有限ならば、級数は概収束する。</li>
                    <li>三級数定理は、独立な確率変数の級数の収束の必要十分条件である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
