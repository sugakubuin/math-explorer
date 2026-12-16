import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_5_1 } from '../figures/Figures';

export default function MinimaxAndSaddlePoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2人が対立するゲームでは、一方は値を小さく、他方は大きくしようとします。どちらが先に手を決めるかで結果が変わらない条件が、ミニマックス定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">最初に手を決める側は、相手に対応の余地を与えるので不利になります。この順序による差がなくなる状況があれば、両者にとって合理的な手と、ゲームの値が定まります。</p>
            <p className="leading-relaxed">凸と凹の形をした関数が、その代表例です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">鞍点と2つの値</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (鞍点)">
                <p><InlineMath math="K : X \times Y \to \mathbb{R}" /> に対し、<InlineMath math="(\bar{x}, \bar{y}) \in X \times Y" /> がすべての <InlineMath math="x, y" /> で</p>
                <BlockMath math="K(\bar{x}, y) \le K(\bar{x}, \bar{y}) \le K(x, \bar{y})" />
                <p>を満たすとき、<InlineMath math="K" /> の鞍点という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (鞍の形と硬貨合わせ)">
                <p><InlineMath math="K(x,y) = x^2 - y^2" /> は原点を鞍点にもつ。<InlineMath math="X = Y = \{-1, 1\}" />、<InlineMath math="K = xy" /> では鞍点がない。実際 <InlineMath math="\displaystyle \min_x\max_y xy = 1" />、<InlineMath math="\displaystyle \max_y\min_x xy = -1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<><InlineMath math="K(x,y)=x^2-y^2" /> の等高線。</>}>
                <Fig6_5_1 />
            </Figure>
            <p className="leading-relaxed">2つの値の大小は、つねに次のように定まります。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (ミニマックス不等式)">
                <p>つねに <InlineMath math="\displaystyle \sup_y\inf_x K \le \inf_x\sup_y K" /> が成り立つ。鞍点があれば、両辺は <InlineMath math="K(\bar{x},\bar{y})" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の <InlineMath math="x', y'" /> で <InlineMath math="\displaystyle \inf_x K(x, y') \le K(x', y') \le \sup_y K(x', y)" /> なので、不等式が従う。鞍点では</p>
                <BlockMath math="\inf_x\sup_y K \le \sup_y K(\bar{x}, y) = K(\bar{x},\bar{y})" />
                <p>かつ <InlineMath math="\displaystyle K(\bar{x},\bar{y}) = \inf_x K(x,\bar{y}) \le \sup_y\inf_x K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">硬貨合わせを純粋な手だけで考えると、相手の手を知れば必ず勝てます。そのため、2つの値は一致しません。手を確率的に選ぶことで、この問題が解消されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">フォン・ノイマンのミニマックス定理</h2>
            <p className="leading-relaxed">混合戦略を許すと、硬貨合わせのゲームにも鞍点が生まれます。これはフェンシェル双対性から導けます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (フォン・ノイマンのミニマックス定理)">
                <p><InlineMath math="X \subset \mathbb{R}^n" />、<InlineMath math="Y \subset \mathbb{R}^m" /> を空でないコンパクト凸集合、<InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列とする。このとき次が成り立ち、鞍点が存在する。</p>
                <BlockMath math="\min_{x\in X}\max_{y\in Y}\langle Ax, y\rangle = \max_{y\in Y}\min_{x\in X}\langle Ax, y\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = \delta_X" />、<InlineMath math="g = \sigma_Y" /> とおくと、左辺は <InlineMath math="\displaystyle \inf_x(f(x) + g(Ax))" /> である。<InlineMath math="g" /> は全体で有限なので、Theorem 6.2-1 の仮定は成り立つ。<InlineMath math="f^* = \sigma_X" />、<InlineMath math="g^* = \delta_Y" />（Example 5.3-2）なので、双対問題は</p>
                <BlockMath math="\max_{y}\bigl(-\sigma_X(A^\top y) - \delta_Y(-y)\bigr)" />
                <p>である。<InlineMath math="z = -y \in Y" /> とおくと <InlineMath math="\displaystyle -\sigma_X(-A^\top z) = \min_{x\in X}\langle Ax, z\rangle" /> となり、右辺と一致する。左辺の最小値はコンパクト性から達成されるので、2つの最適解の組は鞍点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">硬貨合わせのゲームで、鞍点を具体的に求めます。</p>

            <ContentBox type="example" title="Example 6.5-2 (硬貨合わせの混合戦略)">
                <p><InlineMath math="X = Y = \Delta_2" />、<InlineMath math="A" /> を対角成分 <InlineMath math="1" />、非対角成分 <InlineMath math="-1" /> の行列とする。<InlineMath math="\bar{x} = \bar{y} = (1/2, 1/2)" /> では <InlineMath math="A\bar{x} = 0" />、<InlineMath math="A^\top\bar{y} = 0" /> なので鞍点で、ゲームの値は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の仮定では、戦略の集合が確率単体のようなコンパクトな凸集合であることが使われます。確率単体の上の双線形な利得では、ミニマックスの等式は線形計画の強双対性と同じ内容です。</p>
            <p className="leading-relaxed">この同値性は、線形計画の理論の見方の1つでもあります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シオンのミニマックス定理</h2>
            <p className="leading-relaxed">双線形でなくても、凸と凹の形が合っていれば同じ結論が成り立ちます。レベル集合の凸性だけを使います。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (準凸関数)">
                <p>凸集合上の関数 <InlineMath math="h" /> のレベル集合 <InlineMath math="\{h \le \alpha\}" /> がすべて凸のとき、<InlineMath math="h" /> を<b>準凸（quasiconvex）</b>という。<InlineMath math="-h" /> が準凸のとき<b>準凹（quasiconcave）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (準凸だが凸でない関数)">
                <p><InlineMath math="\sqrt{|x|}" /> はレベル集合が区間なので準凸だが、凸でない。単調な関数は、準凸かつ準凹である。</p>
            </ContentBox>
            <p className="leading-relaxed">次の補題が証明の核心で、線分の連結性を使います。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (2点の補題)">
                <p><InlineMath math="X" /> をコンパクト凸、<InlineMath math="Y" /> を凸とし、<InlineMath math="K(\cdot, y)" /> は下半連続な準凸、<InlineMath math="K(x, \cdot)" /> は上半連続な準凹とする。<InlineMath math="\displaystyle \min_x\max\{K(x,y_1), K(x,y_2)\} > \alpha" /> ならば、線分 <InlineMath math="[y_1,y_2]" /> のある <InlineMath math="y_0" /> で <InlineMath math="\displaystyle \min_x K(x, y_0) > \alpha" /> となる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="y_0" /> がないと仮定する。<InlineMath math="\displaystyle \alpha < \beta < \min_x\max\{K(x,y_1),K(x,y_2)\}" /> をとり、<InlineMath math="C_z = \{x \mid K(x,z) \le \alpha\}" />、<InlineMath math="D_z = \{x \mid K(x,z) \le \beta\}" /> とする。<InlineMath math="P = D_{y_1}" /> と <InlineMath math="Q = D_{y_2}" /> は交わらない閉集合である。<InlineMath math="z \in [y_1,y_2]" /> では、仮定より <InlineMath math="C_z" /> は空でない。準凹性より <InlineMath math="K(x,z) \ge \min\{K(x,y_1), K(x,y_2)\}" /> なので <InlineMath math="D_z \subset P \cup Q" /> で、<InlineMath math="D_z" /> は凸、したがって連結だから、<InlineMath math="P" /> か <InlineMath math="Q" /> の一方に含まれる。</p>
                <p><InlineMath math="I = \{z \mid C_z \subset P\}" />、<InlineMath math="J = \{z \mid C_z \subset Q\}" /> は線分を分割し、<InlineMath math="y_1 \in I" />、<InlineMath math="y_2 \in J" /> である。<InlineMath math="I" /> が閉であることを示す。<InlineMath math="z_k \in I" />、<InlineMath math="z_k \to z" /> とし、<InlineMath math="x \in C_z" /> をとる。上半連続性より、大きい <InlineMath math="k" /> で <InlineMath math="K(x,z_k) < \beta" />、すなわち <InlineMath math="x \in D_{z_k}" /> である。<InlineMath math="D_{z_k}" /> は <InlineMath math="C_{z_k} \subset P" /> を含むので <InlineMath math="D_{z_k} \subset P" /> で、<InlineMath math="x \in P" /> となる。<InlineMath math="C_z" /> の点が <InlineMath math="P" /> に入るので <InlineMath math="C_z \subset P" /> である。同様に <InlineMath math="J" /> も閉で、線分の連結性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有限個の点の場合は、帰納法で従います。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (シオンのミニマックス定理)">
                <p>Lemma 6.5-1 の仮定のもとで、次が成り立つ。</p>
                <BlockMath math="\min_{x\in X}\sup_{y\in Y}K(x,y) = \sup_{y\in Y}\min_{x\in X}K(x,y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下半連続関数はコンパクト集合上で最小値をとる（Theorem 3.2-3）。左辺は右辺以上なので、<InlineMath math="\alpha <" /> 左辺ならば <InlineMath math="\alpha \le" /> 右辺を示せばよい。開集合 <InlineMath math="\{x \mid K(x,y) > \alpha\}" />（<InlineMath math="y \in Y" />）は <InlineMath math="X" /> を覆うので、有限個の <InlineMath math="y_1, \ldots, y_r" /> で覆える。すなわち <InlineMath math="\displaystyle \min_x\max_i K(x,y_i) > \alpha" /> である。</p>
                <p>このとき、ある <InlineMath math="y_0 \in Y" /> で <InlineMath math="\displaystyle \min_x K(x,y_0) > \alpha" /> となることを <InlineMath math="r" /> に関する帰納法で示す。<InlineMath math="r = 1" /> は明らかである。<InlineMath math="X' = \{x \mid K(x,y_r) \le \alpha\}" /> が空なら <InlineMath math="y_0 = y_r" /> でよい。空でなければ、<InlineMath math="X'" /> はコンパクト凸で、<InlineMath math="X'" /> 上 <InlineMath math="\displaystyle \max_{i<r}K(x,y_i) > \alpha" /> である。帰納法の仮定より、<InlineMath math="X'" /> 上で <InlineMath math="K(\cdot,y') > \alpha" /> となる <InlineMath math="y'" /> がある。すると <InlineMath math="X" /> 全体で <InlineMath math="\max\{K(x,y'), K(x,y_r)\} > \alpha" /> となり、Lemma 6.5-1 より <InlineMath math="y_0" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ゲーム理論と敵対的学習">
                <p>フォン・ノイマンの定理は1928年に証明され、ゲーム理論の出発点になりました。2人零和ゲームでは、混合戦略の均衡がつねに存在します。近年は、生成モデルや頑健な学習の定式化として、ミニマックス問題が広く現れます。</p>
            </ContentBox>
            <p className="leading-relaxed">ミニマックス定理は、最適化、ゲーム理論、統計の意思決定をつなぐ結果です。次章からは、解を実際に計算するための不動点の理論に移ります。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>鞍点があれば、<InlineMath math="\sup\inf" /> と <InlineMath math="\inf\sup" /> は一致する（Proposition 6.5-1）。</li>
                    <li>双線形な場合は、フェンシェル双対性からミニマックス定理が従う（Theorem 6.5-1）。</li>
                    <li>準凸・準凹と半連続性があれば、片方のコンパクト性で等式が成り立つ（Theorem 6.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
