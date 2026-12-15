import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41715 } from '../figures/Figures';

export default function MetropolisHastings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">目標の分布 <InlineMath math="\pi" /> が与えられたとき、それを定常分布にする遷移確率行列を作るにはどうすればよいでしょうか。定常性の式 <InlineMath math="\pi P = \pi" /> を直接解くのは大変です。そこで、より強い条件である詳細つり合いを満たすように作ります。</p>

            <p className="leading-relaxed">考え方は単純です。まず適当な規則で次の候補を提案し、目標分布に合わせて、受け入れるか拒否するかを確率的に決めます。うまく受理確率を選ぶと、どんな提案の規則からでも、詳細つり合いが成り立つ連鎖が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">受理確率の定義</h2>

            <p className="leading-relaxed">提案の規則を、確率行列 <InlineMath math="q" /> とします。<InlineMath math="\pi(x) > 0" /> がすべての <InlineMath math="x" /> で成り立つと仮定します。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (メトロポリス・ヘイスティングス法)">
                <p>現在の状態 <InlineMath math="x" /> から、分布 <InlineMath math="q(x, \cdot)" /> で候補 <InlineMath math="y" /> を提案し、次の確率で受理して <InlineMath math="y" /> へ移り、拒否すれば <InlineMath math="x" /> に留まる。</p>
                <BlockMath math="\alpha(x,y) = \min \Bigl( 1, \frac{\pi(y) q(y,x)}{\pi(x) q(x,y)} \Bigr)" />
                <p className="mt-2">この連鎖を作る方法を<b>メトロポリス・ヘイスティングス法</b>（Metropolis-Hastings algorithm）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (3点の分布)">
                <p><InlineMath math="\pi = (1/6, 1/3, 1/2)" />、提案は他の2点を等確率とする。<InlineMath math="\alpha(2,1) = 1/2" />、<InlineMath math="\alpha(3,1) = 1/3" />、<InlineMath math="\alpha(3,2) = 2/3" /> で、他の向きは <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">遷移確率は、<InlineMath math="x \neq y" /> では <InlineMath math="p(x,y) = q(x,y) \alpha(x,y)" /> で、残りが <InlineMath math="p(x,x)" /> です。上の例の行列を書き下します。</p>

            <ContentBox type="example" title="Example 5.2-2 (遷移確率行列)">
                <BlockMath math="P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/4 & 1/4 & 1/2 \\ 1/6 & 1/3 & 1/2 \end{pmatrix}" />
                <p>となり、<InlineMath math="\pi P = \pi" /> が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">受理確率の式に現れるのは、<InlineMath math="\pi" /> の値の比だけです。比例定数 <InlineMath math="Z" /> は約分されて消えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">詳細つり合いによる正当性</h2>

            <p className="leading-relaxed">この連鎖が目標分布をもつことを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (詳細つり合いの成立)">
                <p>メトロポリス・ヘイスティングス法の連鎖は、<InlineMath math="\pi" /> に関して詳細つり合いを満たす。したがって <InlineMath math="\pi" /> は定常分布である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq y" /> では</p>
                <BlockMath math="\begin{aligned} &\pi(x) q(x,y) \alpha(x,y) \\ &\quad = \min \bigl( \pi(x) q(x,y), \pi(y) q(y,x) \bigr) \end{aligned}" />
                <p className="mt-2">である。右辺は <InlineMath math="x" /> と <InlineMath math="y" /> の入れ替えで変わらない。<InlineMath math="x = y" /> では式は自明である。定常性は Proposition 3.5-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、提案の規則が何であっても成り立ちます。しかし、収束させるには既約性が必要です。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (既約性と非周期性)">
                <p><InlineMath math="q" /> が既約で、<InlineMath math="q(x,y) > 0" /> なら <InlineMath math="q(y,x) > 0" /> とする。このとき連鎖は既約である。さらに、ある <InlineMath math="x \neq y" /> で <InlineMath math="q(x,y) > 0" /> かつ <InlineMath math="\alpha(x,y) < 1" /> ならば、非周期的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件より、<InlineMath math="q(x,y) > 0" /> なら <InlineMath math="\alpha(x,y) > 0" /> で <InlineMath math="p(x,y) > 0" /> である。よって <InlineMath math="q" /> の道はすべて <InlineMath math="P" /> の道になる。<InlineMath math="\alpha(x,y) < 1" /> なら <InlineMath math="x" /> で拒否が正の確率で起こり <InlineMath math="p(x,x) > 0" /> で、周期は <InlineMath math="1" /> である。周期は類の性質である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上の3点の例で、条件を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-3 (3点の連鎖の収束)">
                <p><InlineMath math="\alpha(2,1) = 1/2 < 1" /> だから非周期的で、既約でもある。Theorem 3.4-1 より、分布は <InlineMath math="(1/6, 1/3, 1/2)" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">最もよく使われるのは、提案が対称な場合です。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (メトロポリス法)">
                <p><InlineMath math="q(x,y) = q(y,x)" /> のとき、受理確率は</p>
                <BlockMath math="\alpha(x,y) = \min \Bigl( 1, \frac{\pi(y)}{\pi(x)} \Bigr)" />
                <p className="mt-2">となる。この場合を<b>メトロポリス法</b>（Metropolis algorithm）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-4 (整数上の分布)">
                <p>非負整数上で <InlineMath math="\pi(k)" /> が <InlineMath math="(1/2)^k" /> に比例するとする。左右を確率 <InlineMath math="1/2" /> ずつ提案し（<InlineMath math="-1" /> への提案は拒否）、右は確率 <InlineMath math="1/2" />、左は確率 <InlineMath math="1" /> で受理する。</p>
            </ContentBox>

            <p className="leading-relaxed">確率が高くなる提案は必ず受け入れ、低くなる提案もときどき受け入れます。このために、山が複数ある分布でも、谷を越えて移れるのです。</p>

            <Figure label="Figure 5.2-1" caption={<>3点の分布に対する連鎖。矢印の数は遷移確率で、ループは拒否される確率を含む。</>}>
                <Fig41715 />
            </Figure>

            <ContentBox type="remark" title="歴史">
                <p>メトロポリスらは1953年に、剛体円板の系の平衡状態を計算するためにこの方法を考えました。ヘイスティングスは1970年に、非対称な提案に一般化しました。1990年ごろからは、ベイズ統計の事後分布の計算に欠かせない道具になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">提案の規則の選び方は、収束の速さを大きく左右します。提案の歩幅が小さすぎると、ほとんど受理されますが、状態がなかなか動きません。大きすぎると、ほとんど拒否されて、やはり動きません。実際の計算では、受理の割合を見ながら歩幅を調整します。次の節では、拒否が起こらないように提案を工夫した方法を扱います。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>提案と受理を組み合わせて、目標分布に関して可逆な連鎖を作る。</li>
                    <li>受理確率は目標分布の比だけで決まり、正規化定数は要らない。</li>
                    <li>提案が既約なら収束し、拒否が起こるなら非周期的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
