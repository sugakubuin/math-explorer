import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonteCarloAndMCMC() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">複雑な分布の平均や確率を知りたいとき、式で計算できなければ、乱数で標本を作って平均するという方法があります。これがモンテカルロ法です。3-7 確率論I の §8.5 で扱ったように、誤差は標本数の平方根に反比例し、次元にあまりよらないという利点があります。</p>

            <p className="leading-relaxed">問題は、標本の作り方です。統計物理や統計学に現れる分布は、多数の変数をもち、確率が比例定数を除いてしか分からないことがよくあります。このような分布から直接標本をとるのは困難です。そこで、その分布を定常分布にもつマルコフ連鎖を走らせるという発想が生まれました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モンテカルロ法と直接の標本抽出</h2>

            <p className="leading-relaxed">まず、比例定数が分からなくても使える、直接の方法を見ます。<InlineMath math="S" /> 上の目標分布を <InlineMath math="\pi" /> とし、重み <InlineMath math="w \geq 0" /> により <InlineMath math="\pi(x) = w(x)/Z" /> と表されるとします。<InlineMath math="\displaystyle Z = \sum_x w(x)" /> は正規化定数で、計算が難しいことがあります。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (棄却法)">
                <p>分布 <InlineMath math="\nu" /> から標本がとれ、定数 <InlineMath math="M" /> があってすべての <InlineMath math="x" /> で <InlineMath math="w(x) \leq M \nu(x)" /> とする。<InlineMath math="\nu" /> から <InlineMath math="x" /> をとり、確率 <InlineMath math="w(x)/(M \nu(x))" /> で採用し、そうでなければ捨ててやり直す方法を<b>棄却法</b>（rejection sampling）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (3点の分布)">
                <p><InlineMath math="w = (1, 2, 3)" /> を <InlineMath math="\nu" /> が一様分布で <InlineMath math="M = 9" /> として扱う。<InlineMath math="x" /> を一様に選び、確率 <InlineMath math="x/3" /> で採用する。<InlineMath math="Z = 6" /> を知る必要はない。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法が正しい分布を与えることは、簡単に確認できます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (棄却法の正しさ)">
                <p>棄却法で採用される値の分布は <InlineMath math="\pi" /> である。1回の試行で採用される確率は <InlineMath math="Z/M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1回の試行で <InlineMath math="x" /> が提案されて採用される確率は <InlineMath math="\nu(x) \, w(x)/(M \nu(x)) = w(x)/M" /> である。和をとると採用確率は <InlineMath math="Z/M" /> である。採用されるまで独立に繰り返すので、採用値の分布は <InlineMath math="w(x)/Z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">採用確率 <InlineMath math="Z/M" /> が小さいと、ほとんどの提案が捨てられます。次元が高くなると、この問題は深刻です。</p>

            <ContentBox type="example" title="Example 5.1-2 (高次元の球)">
                <p><InlineMath math="[-1,1]^d" /> の一様な点が単位球に入る確率は、<InlineMath math="d = 2" /> では約 <InlineMath math="0.79" />、<InlineMath math="d = 10" /> では約 <InlineMath math="0.0025" /> である。次元とともに急激に <InlineMath math="0" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">高次元の分布では、直接の方法は効率が悪くなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布を利用した構成</h2>

            <p className="leading-relaxed">目標分布を定常分布にもつ連鎖を使います。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (MCMC推定量)">
                <p><InlineMath math="\pi" /> を定常分布にもつマルコフ連鎖 <InlineMath math="(X_n)" /> を走らせ</p>
                <BlockMath math="\hat{f}_n = \frac{1}{n} \sum_{k=0}^{n-1} f(X_k)" />
                <p className="mt-2">で <InlineMath math="\displaystyle \pi(f) = \sum_x \pi(x) f(x)" /> を推定する方法を、<b>マルコフ連鎖モンテカルロ法</b>（Markov chain Monte Carlo、MCMC）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (2状態の場合)">
                <p>天気の連鎖は <InlineMath math="\pi = (2/3, 1/3)" /> をもつ。晴れの指示関数の時間平均は、晴れの日の割合で、長く走らせれば <InlineMath math="2/3" /> に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">この方法が正しいことは、エルゴード定理が保証します。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (MCMC推定量の一致性)">
                <p>連鎖が既約で、<InlineMath math="\pi" /> が定常分布ならば、<InlineMath math="\pi(|f|) < \infty" /> の <InlineMath math="f" /> に対して、確率1で <InlineMath math="\hat{f}_n \to \pi(f)" /> である。初期状態は任意でよい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定常分布があるので、Theorem 3.1-3 より連鎖は正再帰的である。Theorem 3.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、有限の回数で打ち切ります。出発点の影響は、分布の距離で抑えられます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-3 (初期状態の偏り)">
                <p><InlineMath math="f" /> が有界ならば、次が成り立つ。</p>
                <BlockMath math="|\mathbb{E}_x f(X_n) - \pi(f)| \leq 2 \max |f| \; d(p^{(n)}(x, \cdot), \pi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺は <InlineMath math="\displaystyle \sum_y (p^{(n)}(x,y) - \pi(y)) f(y)" /> の絶対値である。<InlineMath math="\max |f|" /> を外に出し、Proposition 3.4-1 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このため、初めのうちの標本は捨てて、分布が定常に近づいてから平均をとるのが普通です。</p>

            <ContentBox type="example" title="Example 5.1-4 (天気の偏り)">
                <p>晴れから出発すると <InlineMath math="\mathbb{P}(X_n = 0) - 2/3 = 0.4^n/3" /> である。<InlineMath math="n = 5" /> で約 <InlineMath math="0.0034" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この章の残りでは、任意の分布を定常分布にする連鎖の作り方と、何回走らせれば十分かを調べます。</p>

            <ContentBox type="remark" title="標本の相関">
                <p>MCMCの標本は、前後で強く相関します。そのため、同じ標本数でも、独立な標本より推定の誤差は大きくなります。収束の速い連鎖を設計することは、誤差を小さくすることに直結します。</p>
            </ContentBox>

            <p className="leading-relaxed">MCMCは万能ではありません。分布に離れた山があると、連鎖が1つの山に長くとどまり、見かけ上は安定していても誤った値を返すことがあります。異なる初期状態から複数の連鎖を走らせて比べるのは、そのような失敗を見つけるための基本的な工夫です。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>棄却法は比例定数なしで使えるが、高次元では効率が悪い。</li>
                    <li>MCMCは、目標分布を定常分布にもつ連鎖の時間平均を使う。</li>
                    <li>エルゴード定理により推定量は一致し、初期状態の偏りは全変動距離で抑えられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
