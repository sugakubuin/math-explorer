import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InvariantMeasures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章の天気のモデルでは、定常分布は連立方程式を解けば求まりました。しかし、状態が無限にあると、方程式の解が確率分布になるとは限りません。解が存在しないこともあれば、合計が無限大になる解しかないこともあります。</p>

            <p className="leading-relaxed">定常分布がいつ存在するのかという問いの答えは、前の章の再帰性の分類にあります。鍵になる考えは、出発点に戻るまでの1回の周回の中で、各状態を何回訪れるかを数えることです。この節では、そこから定常分布を作り、一意性まで示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">不変測度</h2>

            <p className="leading-relaxed">まず、全体の和が1とは限らない形で、不変性を考えます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (不変測度)">
                <p><InlineMath math="S" /> 上の非負の有限値関数 <InlineMath math="\mu" /> で、恒等的に <InlineMath math="0" /> でなく、すべての <InlineMath math="y" /> で</p>
                <BlockMath math="\sum_{x \in S} \mu(x) p(x,y) = \mu(y)" />
                <p className="mt-2">を満たすものを<b>不変測度</b>（invariant measure）という。<InlineMath math="\mu P = \mu" /> と書く。全体の和が <InlineMath math="1" /> の不変測度が定常分布である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (対称な歩みの不変測度)">
                <p>整数上の対称な単純ランダムウォークでは <InlineMath math="\mu(x) = 1" /> が不変測度である。和は無限大なので、定数倍しても確率分布にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">再帰的な既約連鎖には、必ず不変測度があります。作り方は具体的です。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (周回による不変測度)">
                <p>連鎖は既約で再帰的とする。状態 <InlineMath math="x" /> を固定し</p>
                <BlockMath math="\gamma_x(y) = \mathbb{E}_x \Bigl[ \sum_{n=0}^{T_x - 1} 1_{\lbrace X_n = y \rbrace} \Bigr]" />
                <p className="mt-2">とおく。<InlineMath math="\gamma_x" /> は不変測度で、<InlineMath math="\gamma_x(x) = 1" />、すべての <InlineMath math="y" /> で <InlineMath math="0 < \gamma_x(y) < \infty" />、和は <InlineMath math="m_x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X_0 = X_{T_x} = x" /> だから、和の範囲は <InlineMath math="1 \leq n \leq T_x" /> にずらせる。<InlineMath math="\lbrace T_x \geq n \rbrace" /> は時刻 <InlineMath math="n - 1" /> までの情報で定まるので</p>
                <BlockMath math="\begin{aligned} \gamma_x(y) &= \sum_{n \geq 1} \mathbb{P}_x(X_n = y, \, T_x \geq n) \\ &= \sum_{z} \gamma_x(z) \, p(z,y) \end{aligned}" />
                <p className="mt-2">となる。したがって <InlineMath math="\gamma_x = \gamma_x P^n" /> である。既約性より <InlineMath math="p^{(n)}(y,x) > 0" /> となる <InlineMath math="n" /> があり、<InlineMath math="\gamma_x(y) p^{(n)}(y,x) \leq 1" /> から有限である。同様に <InlineMath math="\gamma_x(y) \geq p^{(m)}(x,y) > 0" /> である。<InlineMath math="y" /> についての和は <InlineMath math="\mathbb{E}_x[T_x]" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2状態の連鎖で、周回の中の訪問回数を実際に数えてみます。</p>

            <ContentBox type="example" title="Example 3.1-2 (天気の周回)">
                <p>天気のモデルで <InlineMath math="x = 0" /> とする。周回は必ず晴れを1回含み、雨の日数の平均は <InlineMath math="0.2 \cdot 2.5 = 0.5" /> である。よって <InlineMath math="\gamma_0 = (1, 0.5)" /> で、和は <InlineMath math="m_0 = 1.5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">不変測度は、定数倍を除いて一つしかありません。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (不変測度の一意性)">
                <p>連鎖は既約で再帰的とする。不変測度は <InlineMath math="\gamma_x" /> の定数倍に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu" /> を不変測度とする。<InlineMath math="y \neq x" /> に対して、<InlineMath math="\mu = \mu P" /> の右辺で <InlineMath math="x" /> の項を残し、他の項に同じ式を繰り返し代入すると</p>
                <BlockMath math="\mu(y) \geq \mu(x) \sum_{n=1}^{N} \mathbb{P}_x(X_n = y, \, T_x \geq n)" />
                <p className="mt-2">を得る。<InlineMath math="N \to \infty" /> で <InlineMath math="\mu(y) \geq \mu(x) \gamma_x(y)" /> である。<InlineMath math="\lambda = \mu - \mu(x) \gamma_x" /> は非負で <InlineMath math="\lambda P = \lambda" />、<InlineMath math="\lambda(x) = 0" /> である。<InlineMath math="p^{(n)}(y,x) > 0" /> となる <InlineMath math="n" /> をとると <InlineMath math="0 = \lambda(x) \geq \lambda(y) p^{(n)}(y,x)" /> より <InlineMath math="\lambda(y) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布</h2>

            <p className="leading-relaxed">一意性があるので、定常分布の有無は、不変測度の和が有限かどうかで決まります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-3 (定常分布の存在条件)">
                <p>既約な連鎖について、定常分布が存在することと正再帰的であることは同値である。このとき定常分布はただ一つで、次で与えられる。</p>
                <BlockMath math="\pi(x) = \frac{1}{m_x}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正再帰的ならば <InlineMath math="\gamma_x/m_x" /> が定常分布である。</p>
                <p className="mt-2">逆に <InlineMath math="\pi" /> が定常分布とする。既約性より、すべての <InlineMath math="y" /> で <InlineMath math="\pi(y) > 0" /> である。一時的とすると <InlineMath math="p^{(n)}(z,y) \to 0" /> で、優収束定理より</p>
                <BlockMath math="\pi(y) = \sum_z \pi(z) p^{(n)}(z,y) \to 0" />
                <p className="mt-2">となり矛盾する。よって再帰的で、Theorem 3.1-2 より <InlineMath math="\pi = c \, \gamma_x" /> である。和をとると <InlineMath math="1 = c \, m_x" /> だから <InlineMath math="m_x < \infty" /> で、<InlineMath math="\pi(x) = c = 1/m_x" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定常分布の値と平均再帰時間が逆数になるという関係は、直感にも合います。平均して <InlineMath math="m_x" /> 回に1回訪れるなら、長い目で見て <InlineMath math="x" /> にいる割合は <InlineMath math="1/m_x" /> です。</p>

            <ContentBox type="example" title="Example 3.1-3 (偏った待ち行列)">
                <p>§1.3 の待ち行列の原型で <InlineMath math="p < 1/2" /> とする。隣り合う状態の間の流れを等しくすると <InlineMath math="\pi(k+1) = \pi(k) \, p/(1-p)" /> で、<InlineMath math="\pi(k) = (1 - r) r^k" />（<InlineMath math="r = p/(1-p)" />）が定常分布である。よって正再帰的で、<InlineMath math="0" /> の平均再帰時間は <InlineMath math="1/(1-r)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限状態の場合は、これまでの結果から直ちに結論が出ます。</p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (有限な既約連鎖の定常分布)">
                <p>有限状態の既約な連鎖には、定常分布がただ一つ存在し、すべての状態で正である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.4-1 より正再帰的だから、Theorem 3.1-3 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">応用では、この系がもっともよく使われます。方程式 <InlineMath math="\pi P = \pi" /> の解を1つ見つければ、それが唯一の定常分布です。</p>

            <ContentBox type="remark" title="検索順位への応用">
                <p>ウェブのリンクをたどる利用者を、ときどき無作為なページに飛ぶマルコフ連鎖と考えると、定常分布はページの重要度の指標になります。これがページランクの考え方です。無作為な移動を混ぜることで、連鎖は既約になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の結果は、次のようにまとめて使えます。定常分布を見つけたら、既約な連鎖は正再帰的だと分かります。反対に、不変測度の総和が無限大なら、その連鎖は零再帰的か一時的です。対称なランダムウォークは、定数という不変測度の総和が無限大なので、定常分布をもちません。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>再帰的な既約連鎖の不変測度は、周回の平均訪問回数で与えられ、定数倍を除いて一意である。</li>
                    <li>定常分布があることは、正再帰性と同値である（Theorem 3.1-3）。</li>
                    <li>定常分布の値は、平均再帰時間の逆数である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
