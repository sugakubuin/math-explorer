import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41711 } from '../figures/Figures';

export default function Reversibility() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">定常分布を求めるには、状態の数だけの連立方程式を解く必要があります。ところが、多くの重要な例では、はるかに簡単な条件が成り立ちます。どの2つの状態の間でも、行きと帰りの流れが個別に等しいという条件です。これを詳細つり合いといいます。</p>

            <p className="leading-relaxed">この条件は、物理の平衡状態で現れるもので、時間を逆向きに再生しても区別できないことを意味します。また、数学的にも、遷移確率行列が対称行列と同じ性質をもつことになり、固有値がすべて実数になります。第5章の標本抽出法は、この性質を意図的に設計に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">詳細つり合いと可逆性</h2>

            <p className="leading-relaxed">まず条件を定義します。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (詳細つり合いと可逆性)">
                <p>確率分布 <InlineMath math="\pi" /> と <InlineMath math="P" /> が、すべての <InlineMath math="x, y" /> で</p>
                <BlockMath math="\pi(x) p(x,y) = \pi(y) p(y,x)" />
                <p className="mt-2">を満たすとき、<b>詳細つり合い</b>（detailed balance）が成り立つという。このとき <InlineMath math="P" /> は <InlineMath math="\pi" /> に関して<b>可逆</b>（reversible）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (壺の詳細つり合い)">
                <p>エーレンフェストの壺では、Proposition 1.3-2 の証明で示した式が詳細つり合いそのものである。</p>
            </ContentBox>

            <p className="leading-relaxed">条件を満たす分布は、自動的に定常分布になります。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (詳細つり合いと定常性)">
                <p>詳細つり合いが成り立てば <InlineMath math="\pi P = \pi" /> である。さらに <InlineMath math="X_0" /> の分布が <InlineMath math="\pi" /> ならば、<InlineMath math="(X_0, \ldots, X_n)" /> と <InlineMath math="(X_n, \ldots, X_0)" /> は同じ分布をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sum_x \pi(x) p(x,y) = \sum_x \pi(y) p(y,x) = \pi(y)" /> である。経路の確率 <InlineMath math="\pi(x_0) p(x_0,x_1) \cdots p(x_{n-1},x_n)" /> に詳細つり合いを順に使うと、<InlineMath math="\pi(x_n) p(x_n, x_{n-1}) \cdots p(x_1, x_0)" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可逆でない定常な連鎖もあります。</p>

            <ContentBox type="example" title="Example 3.5-2 (巡回する歩み)">
                <p>3状態を確率 <InlineMath math="1" /> で <InlineMath math="0 \to 1 \to 2 \to 0" /> と回る連鎖は、一様分布が定常分布である。しかし <InlineMath math="\pi(0)p(0,1) = 1/3" />、<InlineMath math="\pi(1)p(1,0) = 0" /> で、可逆でない。</p>
            </ContentBox>

            <p className="leading-relaxed">可逆かどうかは、定常分布を知らなくても、遷移確率だけで判定できます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (コルモゴロフの判定法)">
                <p>既約な連鎖で、<InlineMath math="p(x,y) > 0" /> と <InlineMath math="p(y,x) > 0" /> が同値とする。正の関数 <InlineMath math="\mu" /> で <InlineMath math="\mu(x)p(x,y) = \mu(y)p(y,x)" /> となるものがあるのは、すべての閉じた道 <InlineMath math="x_0, x_1, \ldots, x_n = x_0" /> で次が成り立つときに限る。</p>
                <BlockMath math="\prod_{i=0}^{n-1} p(x_i, x_{i+1}) = \prod_{i=0}^{n-1} p(x_{i+1}, x_i)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は、詳細つり合いの式を道に沿って掛け合わせればよい。</p>
                <p className="mt-2">十分性を示す。基準の状態 <InlineMath math="o" /> を固定し、<InlineMath math="o" /> から <InlineMath math="x" /> への正の確率の道に沿った比 <InlineMath math="p(x_i, x_{i+1})/p(x_{i+1}, x_i)" /> の積を <InlineMath math="\mu(x)" /> とする。2つの道をつなぐと閉じた道になるので、条件より値は道によらない。<InlineMath math="x" /> への道に <InlineMath math="y" /> を1歩足すと <InlineMath math="\mu(y) = \mu(x) p(x,y)/p(y,x)" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">道がループをもたないグラフでは、この条件は自動的に満たされます。</p>

            <ContentBox type="example" title="Example 3.5-3 (一直線の連鎖)">
                <p>非負整数上で隣にだけ移る連鎖では、閉じた道は各辺を両向きに同じ回数通るので、条件が成り立つ。待ち行列の原型は可逆である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">電気回路との類似とスペクトル分解</h2>

            <p className="leading-relaxed">可逆な連鎖は、電気回路の言葉で表せます。辺に重み <InlineMath math="c(x,y) = c(y,x) \geq 0" /> を与え、<InlineMath math="\displaystyle c(x) = \sum_y c(x,y)" /> を正で有限とします。<InlineMath math="p(x,y) = c(x,y)/c(x)" /> と定めると、<InlineMath math="c(x) p(x,y) = c(x,y)" /> は対称です。したがって、総和が有限なら <InlineMath math="c(x)" /> に比例する分布が定常分布になります。<InlineMath math="c" /> は導線のコンダクタンス（抵抗の逆数）にあたります。</p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (到達確率と電位)">
                <p>有限で連結な回路で、<InlineMath math="h(x) = \mathbb{P}_x(H_a < H_b)" /> は、<InlineMath math="h(a) = 1" />、<InlineMath math="h(b) = 0" /> を満たし、他の点では次の式を満たす。これは、<InlineMath math="a" /> に電位 <InlineMath math="1" />、<InlineMath math="b" /> に電位 <InlineMath math="0" /> を与えたときの電位の式と同じである。</p>
                <BlockMath math="h(x) = \sum_y \frac{c(x,y)}{c(x)} h(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq a, b" /> では、1歩目の行き先 <InlineMath math="y" /> で場合分けするとマルコフ性より式を得る。電気回路では、キルヒホッフの法則 <InlineMath math="\displaystyle \sum_y c(x,y)(h(x) - h(y)) = 0" /> が同じ式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡単な回路で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-4 (三角形と枝の回路)">
                <p>頂点 <InlineMath math="a, b, x" /> を三角形に結び、辺 <InlineMath math="ax" /> の重みを <InlineMath math="3" />、辺 <InlineMath math="xb" /> と <InlineMath math="ab" /> の重みを <InlineMath math="1" /> とする。<InlineMath math="x" /> から <InlineMath math="a" /> へ移る確率は <InlineMath math="3/4" />、<InlineMath math="b" /> へは <InlineMath math="1/4" /> だから <InlineMath math="h(x) = 3/4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<>重みつきの回路。xから先にaに着く確率は、電位の値と同じ4分の3である。</>}>
                <Fig41711 />
            </Figure>

            <p className="leading-relaxed">最後に、可逆な有限連鎖の固有値を調べます。内積を <InlineMath math="\displaystyle \langle f, g \rangle_{\pi} = \sum_x \pi(x) f(x) g(x)" /> と定めます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (可逆な連鎖のスペクトル分解)">
                <p><InlineMath math="P" /> を有限状態の既約で <InlineMath math="\pi" /> に関して可逆な確率行列とする。</p>
                <p className="mt-2">(1) <InlineMath math="\langle \cdot, \cdot \rangle_{\pi}" /> の正規直交基底 <InlineMath math="f_1, \ldots, f_N" /> で <InlineMath math="P f_j = \lambda_j f_j" /> を満たすものがあり、<InlineMath math="f_1 = \mathbf{1}" />、<InlineMath math="1 = \lambda_1 > \lambda_2 \geq \cdots \geq \lambda_N \geq -1" /> である。</p>
                <p className="mt-2">(2) 次が成り立つ。</p>
                <BlockMath math="\frac{p^{(n)}(x,y)}{\pi(y)} = \sum_{j=1}^{N} \lambda_j^{n} f_j(x) f_j(y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を対角成分が <InlineMath math="\pi(x)" /> の対角行列とする。詳細つり合いより <InlineMath math="M = D^{1/2} P D^{-1/2}" /> は実対称である。スペクトル定理（2-1 線形代数学II の Theorem 11.3-1）より、<InlineMath math="M" /> の固有ベクトルの正規直交基底 <InlineMath math="\varphi_j" /> がとれる。<InlineMath math="f_j = D^{-1/2} \varphi_j" /> が条件を満たす。固有値 <InlineMath math="1" /> の固有空間は、Theorem 3.2-1 より定数だけだから <InlineMath math="\lambda_1 = 1" />、他は <InlineMath math="1" /> より小さい。絶対値が <InlineMath math="1" /> 以下であることは Proposition 1.2-3 による。</p>
                <p className="mt-2">(2) は、<InlineMath math="y" /> の指示関数を基底で展開し、<InlineMath math="P^n" /> を作用させればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2状態の連鎖で、分解を書き下します。</p>

            <ContentBox type="example" title="Example 3.5-5 (天気の固有関数)">
                <p>天気のモデルは可逆で、<InlineMath math="\lambda_2 = 0.4" />、<InlineMath math="f_2 = (1/\sqrt{2}, -\sqrt{2})" /> である。<InlineMath math="p^{(n)}(0,0)/\pi(0) = 1 + 0.4^n/2" /> となり、Example 1.2-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値が実数であることは、可逆な連鎖の大きな利点です。第5章では、この分解から収束の速さを評価します。</p>

            <ContentBox type="remark" title="可逆性の物理的な意味">
                <p>熱平衡にある系では、微視的な過程とその逆の過程が同じ頻度で起こると考えられます。これを詳細つり合いの原理といいます。流れが一方向に循環する定常状態は、外からエネルギーが供給される非平衡の系に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">第3章では、定常分布の存在、一意性、時間平均と分布の収束を調べました。次の第4章では、定常状態とは反対に、ある状態に吸収されて終わる連鎖を扱います。そこでは、ここで現れた調和関数の式が主役になります。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>詳細つり合いを満たす分布は定常分布で、時間を反転しても分布が変わらない。</li>
                    <li>可逆性は、閉じた道の両向きの確率の積で判定できる。</li>
                    <li>可逆な有限連鎖は、実固有値と正規直交な固有関数をもつ（Theorem 3.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
