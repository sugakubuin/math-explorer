import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LagrangianDuality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の乗数は、微分積分学で学んだラグランジュの未定乗数と同じものです。ラグランジュ関数を使う双対性と、フェンシェル双対性が、同じ内容の2つの書き方であることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ラグランジュの方法では、制約の違反に価格を付けて目的関数に加えます。価格を適切に定めれば、制約を外して最小化しても同じ答えになる、というのが基本の考え方です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュ双対</h2>
            <p className="leading-relaxed">Definition 6.2-1 の凸計画問題を考えます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (ラグランジュ関数と双対関数)">
                <p><InlineMath math="\lambda \in \mathbb{R}^m_+" />、<InlineMath math="\nu \in \mathbb{R}^k" /> に対し</p>
                <BlockMath math="\begin{aligned} L(x, \lambda, \nu) &= f_0(x) + \sum_{i=1}^m\lambda_if_i(x) \\ &\quad + \langle\nu, Bx - c\rangle \end{aligned}" />
                <p>を<b>ラグランジュ関数（Lagrangian）</b>という。<InlineMath math="\displaystyle q(\lambda, \nu) = \inf_x L(x,\lambda,\nu)" /> を双対関数といい、<InlineMath math="\lambda \ge 0" /> で <InlineMath math="q" /> を最大にする問題を<b>ラグランジュ双対問題</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (線形計画)">
                <p><InlineMath math="\langle c, x\rangle" /> を <InlineMath math="Ax \le b" /> のもとで最小化する。<InlineMath math="L = \langle c + A^\top\lambda, x\rangle - \langle b, \lambda\rangle" /> なので、<InlineMath math="q(\lambda)" /> は <InlineMath math="c + A^\top\lambda = 0" /> のとき <InlineMath math="-\langle b, \lambda\rangle" />、それ以外で <InlineMath math="-\infty" /> である。双対問題は、<InlineMath math="A^\top\lambda = -c" />、<InlineMath math="\lambda \ge 0" /> のもとで <InlineMath math="-\langle b, \lambda\rangle" /> を最大にする問題となる。</p>
            </ContentBox>
            <p className="leading-relaxed">線形計画の例では、双対関数が有限になる条件から、双対の制約が自然に現れました。下限が <InlineMath math="-\infty" /> になる価格は、初めから候補にならないのです。</p>

            <p className="leading-relaxed"><InlineMath math="q" /> は <InlineMath math="(\lambda, \nu)" /> のアフィン関数の下限なので、つねに凹関数です。また実行可能な <InlineMath math="x" /> では <InlineMath math="L(x,\lambda,\nu) \le f_0(x)" /> なので、<InlineMath math="q(\lambda,\nu) \le p" /> が成り立ちます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (ラグランジュの強双対性)">
                <p>スレーターの条件が成り立ち、<InlineMath math="p" /> が有限ならば、次が成り立ち、最大値は達成される。</p>
                <BlockMath math="p = \max_{\lambda \ge 0,\ \nu} q(\lambda, \nu)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.2-2 の <InlineMath math="(\lambda, \nu)" /> は <InlineMath math="q(\lambda,\nu) = p" /> を満たす。弱双対性より、これが最大値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">不等式制約の乗数は非負に限られます。制約を破る向きに正の費用を課す必要があるからです。等式制約の乗数には、符号の制限がありません。</p>
            <p className="leading-relaxed">この区別は、最適性条件を書くときにも重要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フェンシェル双対との統一</h2>
            <p className="leading-relaxed">制約を指示関数で書くと、凸計画はフェンシェルの形になります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (錐制約の双対)">
                <p><InlineMath math="K \subset \mathbb{R}^m" /> を閉凸錐とする。<InlineMath math="b - Ax \in K" /> のもとで <InlineMath math="f(x)" /> を最小にする問題のフェンシェル双対は、次の問題である。</p>
                <BlockMath math="\sup_{\lambda\in -K^\circ}\ \inf_x\bigl(f(x) + \langle\lambda, Ax - b\rangle\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(w) = \delta_K(b - w)" /> とすると、問題は <InlineMath math="\inf(f(x) + g(Ax))" /> である。<InlineMath math="w = b - k" /> とおくと</p>
                <BlockMath math="\begin{aligned} g^*(z) &= \sup_{k \in K}\langle z, b - k\rangle \\ &= \langle z, b\rangle + \delta_{K^*}(z) \end{aligned}" />
                <p>である（<InlineMath math="K^* = -K^\circ" /> は双対錐）。双対の目的関数 <InlineMath math="-f^*(A^\top y) - g^*(-y)" /> で <InlineMath math="\lambda = -y" /> とおくと、条件は <InlineMath math="\lambda \in K^*" /> となり、値は <InlineMath math="-f^*(-A^\top\lambda) - \langle\lambda, b\rangle" /> である。これは上の下限に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="K = \mathbb{R}^m_+" /> の場合、<InlineMath math="K^* = \mathbb{R}^m_+" /> で、右辺はラグランジュ双対そのものです。このように、線形な制約ではラグランジュ双対とフェンシェル双対は一致します。非線形な凸制約は、Theorem 6.2-2 の形で扱います。</p>

            <ContentBox type="example" title="Example 6.3-2 (2次計画)">
                <p><InlineMath math="Q" /> を正定値とし、<InlineMath math="\langle Qx, x\rangle/2 + \langle h, x\rangle" /> を <InlineMath math="Bx = c" /> のもとで最小にする。<InlineMath math="L" /> を <InlineMath math="x" /> について最小化すると <InlineMath math="x = -Q^{-1}(h + B^\top\nu)" /> で</p>
                <BlockMath math="\begin{aligned} q(\nu) &= -\frac12\langle Q^{-1}(h + B^\top\nu), h + B^\top\nu\rangle \\ &\quad - \langle\nu, c\rangle \end{aligned}" />
                <p>となる。制約のある問題が、制約のない凹2次関数の最大化に変わる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="最適化理論との役割分担">
                <p>最適化理論では、非凸の問題も含めて、数値解法や最適性条件を実践的に扱います。本章は、凸の場合に双対性がなぜ成り立つかを、分離定理と共役の理論から説明することに重点を置いています。</p>
            </ContentBox>
            <p className="leading-relaxed">2つの定式化は、制約の表し方の違いにすぎません。問題の形に応じて使いやすい方を選びます。次節では、主と双対の解が満たす条件をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対関数はつねに凹で、最適値の下界を与える（Definition 6.3-1）。</li>
                    <li>スレーターの条件のもとで、ラグランジュ双対の値は主の値に一致する（Corollary 6.3-1）。</li>
                    <li>線形な錐制約では、フェンシェル双対はラグランジュ双対になる（Proposition 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
