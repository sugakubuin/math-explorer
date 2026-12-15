import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420u } from '../figures/Figures';

export default function PivotalQuantities() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">信頼区間を作るには、未知のパラメータと統計量を組み合わせて、分布がパラメータによらない量を見つけるのが近道です。その量が区間に入る確率は計算でき、不等式をパラメータについて解けば、信頼区間が得られます。</p>

            <p className="leading-relaxed">第1章で調べたカイ二乗分布、t分布、F分布が、ここで中心的な役割を果たします。分布が完全に分かっているので、有限の大きさの標本でも正確な区間が作れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ピボット量</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (ピボット量)">
                <p>データとパラメータの関数 <InlineMath math="Q(X, \theta)" /> の分布が、真の値が <InlineMath math="\theta" /> のとき <InlineMath math="\theta" /> によらないならば、<InlineMath math="Q" /> を<b>ピボット量</b>（pivotal quantity）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (指数分布の率)">
                <p><InlineMath math="X_i" /> が指数分布（率 <InlineMath math="\lambda" />）に従うとき、<InlineMath math="\displaystyle \sum X_i" /> は <InlineMath math="\mathrm{Ga}(n, \lambda)" /> に従うので、<InlineMath math="\displaystyle 2 \lambda \sum X_i" /> は <InlineMath math="\mathrm{Ga}(n, 1/2) = \chi^2_{2n}" /> に従う。<InlineMath math="a \leq b" /> を両側の分位点とすると、区間は次の形になる。</p>
                <BlockMath math="\frac{a}{2 \sum X_i} \leq \lambda \leq \frac{b}{2 \sum X_i}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規母集団</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (正規母集団の区間推定)">
                <p>正規母集団の無作為標本で <InlineMath math="n \geq 2" /> とする。<InlineMath math="t_{n-1}(\alpha/2)" /> を上側分位点とし、<InlineMath math="a, b" /> を <InlineMath math="\chi^2_{n-1}" /> の下側と上側の <InlineMath math="\alpha/2" /> 点とする。次はそれぞれ信頼係数 <InlineMath math="1 - \alpha" /> の区間である。</p>
                <BlockMath math="\bar{X} \pm t_{n-1}(\alpha/2) \frac{S}{\sqrt{n}}" />
                <BlockMath math="\left[ \frac{(n-1) S^2}{b}, \; \frac{(n-1) S^2}{a} \right]" />
                <p className="mt-2">前者は <InlineMath math="\mu" />、後者は <InlineMath math="\sigma^2" /> の区間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>スチューデントの定理より <InlineMath math="\sqrt{n} (\bar{X} - \mu)/S" /> は <InlineMath math="t_{n-1}" />、正規標本の定理より <InlineMath math="(n-1) S^2 / \sigma^2" /> は <InlineMath math="\chi^2_{n-1}" /> に従う。それぞれが分位点の間に入る事象をパラメータについて解く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カイ二乗分布は左右非対称なので、下の図のように両側の確率が等しくなる点を選びます。</p>

            <Figure label="Figure 5.2-1" caption={<>カイ二乗分布（自由度 9）の両側 2.5 パーセントの点</>}>
                <Fig420u />
            </Figure>

            <ContentBox type="example" title="Example 5.2-2 (分散が未知の平均)">
                <p><InlineMath math="n = 10" />、<InlineMath math="\bar{x} = 20" />、<InlineMath math="s = 3" /> とする。<InlineMath math="t_9" /> の上側 <InlineMath math="2.5" /> パーセント点は約 <InlineMath math="2.262" /> なので、区間は <InlineMath math="20 \pm 2.146" /> である。分散が既知で同じ値の場合の幅 <InlineMath math="1.96 \cdot 3 / \sqrt{10} \approx 1.859" /> より広い。</p>
            </ContentBox>

            <p className="leading-relaxed">分散を推定する分の不確かさが、区間の幅に反映されます。2つの母集団を比べるときも同じ考え方を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (2標本の平均の差)">
                <p><InlineMath math="X_1, \dots, X_m" /> は <InlineMath math="N(\mu_1, \sigma^2)" />、<InlineMath math="Y_1, \dots, Y_n" /> は <InlineMath math="N(\mu_2, \sigma^2)" /> からの独立な標本とし、<InlineMath math="S_p^2 = ((m-1) S_X^2 + (n-1) S_Y^2)/(m+n-2)" /> とする。次の量は <InlineMath math="t_{m+n-2}" /> に従う。</p>
                <BlockMath math="\frac{\bar{X} - \bar{Y} - (\mu_1 - \mu_2)}{S_p \sqrt{1/m + 1/n}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分子を <InlineMath math="\sigma \sqrt{1/m + 1/n}" /> で割ったものは標準正規分布に従う。正規標本の定理より、各標本の平均と分散は独立で、2つの標本も独立だから、分子は分母と独立である。<InlineMath math="(m+n-2) S_p^2 / \sigma^2" /> は独立なカイ二乗分布の和で <InlineMath math="\chi^2_{m+n-2}" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分散が等しいという仮定を外すと、同じ式は正確なピボット量になりません。分散の比を調べるには、F分布を使います。<InlineMath math="S_X^2 \sigma_2^2 / (S_Y^2 \sigma_1^2)" /> は <InlineMath math="F_{m-1, n-1}" /> に従うので、分散の比の区間が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分布関数の反転</h2>

            <p className="leading-relaxed">ピボット量が簡単に見つからなくても、統計量の分布関数自体がピボット量になります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (分布関数の反転)">
                <p>統計量 <InlineMath math="T" /> の分布関数 <InlineMath math="F_\theta" /> が連続ならば、次の集合は信頼係数 <InlineMath math="1 - \alpha" /> の信頼集合である。</p>
                <BlockMath math="\{ \theta : \alpha/2 \leq F_\theta(T) \leq 1 - \alpha/2 \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連続な分布関数に従う変数を代入した <InlineMath math="F_\theta(T)" /> は、区間 <InlineMath math="(0,1)" /> の一様分布に従う。よって <InlineMath math="[\alpha/2, 1 - \alpha/2]" /> に入る確率は <InlineMath math="1 - \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="F_\theta(t)" /> が <InlineMath math="\theta" /> について単調ならば、この集合は区間になります。離散型の分布に使うと、不等式の向きに応じた修正で保守的な区間が得られます。</p>

            <ContentBox type="remark" title="区間の最適性">
                <p>同じ信頼係数の区間は無数にあります。対称で山が1つの分布では、両側を等しい確率にすると長さが最小になります。非対称な分布では、長さを最小にする点は両側の確率が等しい点と一致しません。</p>
            </ContentBox>

            <p className="leading-relaxed">ピボット量の候補は、モデルの構造から見当がつきます。分布が位置をずらすだけで得られる族では、データと同じだけずれる推定量とパラメータの差がピボット量になります。尺度を掛けて得られる族では、差の代わりに比を使います。指数分布の例は後者の型です。</p>

            <p className="leading-relaxed">次の節では、正確な分布が分からない場合の近似の方法を扱います。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ピボット量の分位点の不等式を解くと、正確な信頼区間が得られる。</li>
                    <li>正規母集団では、t分布、カイ二乗分布、F分布を使う。</li>
                    <li>連続な統計量の分布関数を反転すると、一般の区間が作れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
