import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4178 } from '../figures/Figures';

export default function ErgodicTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">定常分布の値は、平均再帰時間の逆数でした。では、実際に連鎖を1本だけ長く走らせたとき、状態 <InlineMath math="x" /> にいた時間の割合は <InlineMath math="\pi(x)" /> に近づくでしょうか。期待値の話ではなく、1つの標本の経路についての主張です。</p>

            <p className="leading-relaxed">独立な試行なら、大数の法則がこれを保証します。マルコフ連鎖の各時刻の値は独立ではありませんが、周回に区切ると独立な断片が現れます。この節では、そこに大数の法則を適用します。結論は、長時間の平均は空間の平均に等しいという、統計力学のエルゴード仮説の形をしています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周回分解</h2>

            <p className="leading-relaxed">既約で再帰的な連鎖は、どこから出発しても、確率1で状態 <InlineMath math="x" /> に到達します。到達後の経路は、Lemma 2.4-1 の周回の列です。関数 <InlineMath math="f" /> の値を、周回ごとに合計します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (周回ごとの和の期待値)">
                <p><InlineMath math="x" /> が再帰的で、<InlineMath math="f \geq 0" /> とする。最初の周回の和 <InlineMath math="\displaystyle Y = \sum_{n=0}^{T_x - 1} f(X_n)" /> は、次を満たす。</p>
                <BlockMath math="\mathbb{E}_x[Y] = \sum_{y \in S} \gamma_x(y) f(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f(X_n) = \sum_y f(y) 1_{\lbrace X_n = y \rbrace}" /> と書き、非負の項の和の順序を交換する。<InlineMath math="\gamma_x" /> の定義により右辺を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定数関数の場合を考えると、この式の意味が分かります。</p>

            <ContentBox type="example" title="Example 3.3-1 (周回の長さ)">
                <p><InlineMath math="f = 1" /> とすると <InlineMath math="Y = T_x" /> で、右辺は <InlineMath math="\gamma_x" /> の総和 <InlineMath math="m_x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">周回ごとの和は独立同分布なので、大数の法則が使えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">時間平均の収束</h2>

            <p className="leading-relaxed">主定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (エルゴード定理)">
                <p>連鎖は既約で正再帰的とし、<InlineMath math="\pi" /> を定常分布、<InlineMath math="\displaystyle \sum_y \pi(y) |f(y)| < \infty" /> とする。任意の初期分布について、確率1で次が成り立つ。</p>
                <BlockMath math="\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} f(X_k) = \sum_{y \in S} \pi(y) f(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \geq 0" /> の場合を示せば、正の部分と負の部分に分けて一般の場合が従う。<InlineMath math="x" /> を固定し、最初の到達時刻を <InlineMath math="H" /> とする。以後の <InlineMath math="i" /> 番目の周回の和を <InlineMath math="Y_i" />、長さを <InlineMath math="L_i" /> とする。これらはそれぞれ独立同分布で、<InlineMath math="\mathbb{E}[L_1] = m_x" />、<InlineMath math="\displaystyle \mathbb{E}[Y_1] = m_x \sum_y \pi(y) f(y)" /> である。</p>
                <p className="mt-2">時刻 <InlineMath math="n" /> までに完了した周回の数を <InlineMath math="K" /> とする。<InlineMath math="\displaystyle \sum_{H \leq k < n} f(X_k)" /> は <InlineMath math="Y_1 + \cdots + Y_K" /> 以上、<InlineMath math="Y_1 + \cdots + Y_{K+1}" /> 以下である。<InlineMath math="n" /> は <InlineMath math="H + L_1 + \cdots + L_K" /> 以上、<InlineMath math="H + L_1 + \cdots + L_{K+1}" /> 未満である。<InlineMath math="n \to \infty" /> で <InlineMath math="K \to \infty" /> だから、強大数の法則（3-7 確率論I の Theorem 8.3-2）より、下からと上からの比はともに <InlineMath math="\mathbb{E}[Y_1]/\mathbb{E}[L_1]" /> に収束する。<InlineMath math="H" /> より前の有限和は、<InlineMath math="n" /> で割ると消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">状態の指示関数に適用すると、滞在の割合が分かります。</p>

            <p className="leading-relaxed">定理の右辺は、状態についての平均です。左辺は時刻についての平均です。物理学では、長時間の観測値と、多数の系の集団の平均が一致するという形で使われてきました。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (訪問頻度の収束)">
                <p>既約で正再帰的な連鎖では、確率1で次が成り立つ。</p>
                <BlockMath math="\lim_{n \to \infty} \frac{\#\lbrace k < n \mid X_k = y \rbrace}{n} = \pi(y)" />
                <p className="mt-2">また <InlineMath math="\displaystyle \frac{1}{n} \sum_{k=0}^{n-1} p^{(k)}(x,y) \to \pi(y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1の式は Theorem 3.3-1 で <InlineMath math="f" /> を <InlineMath math="y" /> の指示関数にする。<InlineMath math="X_0 = x" /> として期待値をとり、有界収束定理を使うと第2の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">周期のある連鎖でも、時間平均は収束します。</p>

            <ContentBox type="example" title="Example 3.3-2 (2状態の振動)">
                <p>2つの状態を交互に移る連鎖では、<InlineMath math="p^{(n)}(0,0)" /> は <InlineMath math="1, 0, 1, 0, \ldots" /> で収束しない。しかし、状態 <InlineMath math="0" /> にいる割合は <InlineMath math="1/2" /> に収束し、定常分布に一致する。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>経路を状態0への帰還で区切った図。区切られた周回が独立で同じ分布をもつ。</>}>
                <Fig4178 />
            </Figure>

            <p className="leading-relaxed">時間平均の収束は、周期の有無によりません。これに対して、分布そのものの収束には、非周期性が必要です。次の節で、この違いを調べます。</p>

            <ContentBox type="remark" title="大数の法則との関係">
                <p>すべての行が同じ分布 <InlineMath math="\nu" /> の連鎖は、独立同分布な列です。このとき <InlineMath math="\pi = \nu" /> で、エルゴード定理は大数の法則そのものになります。定理は、独立性を周回の単位で回復することで、大数の法則を拡張しています。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理は、第5章の標本抽出法の理論的な根拠になります。目標の分布を定常分布にもつ連鎖を1本走らせ、訪れた状態で関数の値を平均すれば、目標分布による期待値が近似できるのです。初期状態を定常分布からとる必要はありません。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>既約な再帰的連鎖の経路は、独立同分布な周回に分解できる。</li>
                    <li>正再帰的なら、時間平均は定常分布による平均に確率1で収束する（Theorem 3.3-1）。</li>
                    <li>時間平均の収束には、非周期性は要らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
