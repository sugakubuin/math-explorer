import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InteriorProductAndCartanFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リー微分はフローで定義され、外微分は代数的に定義されました。この2つを結ぶのがカルタンの公式です。鍵になるのは、次数を1つ下げる内部積です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">形式のリー微分を定義から計算するには、フローを解く必要があります。公式があれば、外微分と代入という代数的な操作だけで計算できます。</p>
            <p className="leading-relaxed">ここで鍵になるのが内部積です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">内部積</h2>

            <ContentBox type="definition" title="Definition 6.5-1 (内部積)">
                <p>ベクトル場 <InlineMath math="X" /> と <InlineMath math="k" />-形式 <InlineMath math="\omega" />（<InlineMath math="k \ge 1" />）に対し、</p>
                <BlockMath math="\begin{aligned} &(\iota_X\omega)(Y_2, \ldots, Y_k) \\ &\quad = \omega(X, Y_2, \ldots, Y_k) \end{aligned}" />
                <p>で定まる <InlineMath math="(k-1)" />-形式を<b>内部積（interior product）</b>という。<InlineMath math="i_X\omega" />、<InlineMath math="X \lrcorner\, \omega" /> とも書く。関数に対しては <InlineMath math="\iota_Xf = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (体積形式の内部積)">
                <p><InlineMath math="\displaystyle X = \sum X^i\partial_i" /> と <InlineMath math="\mathbb{R}^3" /> の <InlineMath math="dx \wedge dy \wedge dz" /> では</p>
                <BlockMath math="\begin{aligned} \iota_X(dx \wedge dy \wedge dz) &= X^1\,dy \wedge dz \\ &\quad + X^2\,dz \wedge dx \\ &\quad + X^3\,dx \wedge dy \end{aligned}" />
                <p>である。</p>
            </ContentBox>
            <p className="leading-relaxed">内部積は、ウェッジ積に対して符号つきの積の法則を満たします。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (内部積の性質)">
                <p><InlineMath math="\iota_X \circ \iota_X = 0" /> で、<InlineMath math="\omega \in \Omega^k(M)" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \iota_X(\omega \wedge \eta) &= \iota_X\omega \wedge \eta \\ &\quad + (-1)^k\omega \wedge \iota_X\eta \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は交代性による。後半は、<InlineMath math="\omega" /> が1次形式の積のときに示せばよい。<InlineMath math="k = 1" /> は Proposition 6.2-2 で <InlineMath math="v_0 = X" /> の項を分けた式である。<InlineMath math="k" /> に関する帰納法で、<InlineMath math="\omega = \alpha \wedge \omega'" /> に <InlineMath math="k=1" /> の場合と帰納法の仮定を順に使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">内部積は、形式の最初の引数にベクトル場を代入する操作です。次数が1つ下がります。外微分が次数を1つ上げるので、両者を組み合わせると次数が保たれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">カルタンの公式</h2>
            <p className="leading-relaxed">まず、形式のリー微分の性質を確かめます。フローの引き戻しはウェッジ積と外微分を保つので、<InlineMath math="t" /> で微分して次を得ます。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (形式のリー微分)">
                <p><InlineMath math="L_X(\omega \wedge \eta) = L_X\omega \wedge \eta + \omega \wedge L_X\eta" /> と <InlineMath math="L_X(d\omega) = d(L_X\omega)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 より <InlineMath math="\theta_t^*(\omega \wedge \eta) = \theta_t^*\omega \wedge \theta_t^*\eta" />、<InlineMath math="\theta_t^*d\omega = d\theta_t^*\omega" /> である。<InlineMath math="t = 0" /> で微分する。係数は <InlineMath math="(t,x)" /> について滑らかなので、<InlineMath math="t" /> の微分と <InlineMath math="d" /> は交換できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">以上の準備から、公式が示せます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (カルタンの公式)">
                <p>微分形式 <InlineMath math="\omega" /> に対して、次が成り立つ。</p>
                <BlockMath math="L_X\omega = d(\iota_X\omega) + \iota_X(d\omega)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = d\iota_X + \iota_Xd" /> とおく。Proposition 6.5-1 と外微分の積の法則を組み合わせると、符号つきの項が打ち消し合って <InlineMath math="P(\omega \wedge \eta) = P\omega \wedge \eta + \omega \wedge P\eta" /> となる。また <InlineMath math="d \circ d = 0" /> より <InlineMath math="P(d\omega) = d(P\omega)" /> である。すなわち <InlineMath math="P" /> と <InlineMath math="L_X" /> は同じ2つの法則を満たす。関数では <InlineMath math="Pf = \iota_X(df) = Xf = L_Xf" /> である。どちらも局所的な操作で、形式は局所的に関数と関数の微分の積の和なので、<InlineMath math="P = L_X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">公式の証明は、両辺が同じ計算法則を満たし、関数とその微分の上で一致することを確かめる、という方針です。生成元の上で一致すれば、全体で一致します。</p>
            <p className="leading-relaxed">体積形式に適用すると、流れによる体積の変化率が発散になることがわかります。発散が <InlineMath math="0" /> のベクトル場の流れは体積を保ちます。流体の非圧縮性は、この条件として表されます。このように、公式は物理的な意味を明らかにします。</p>

            <p className="leading-relaxed">公式を使うと、フローが体積をどう変えるかがわかります。</p>

            <ContentBox type="example" title="Example 6.5-2 (発散の意味)">
                <p><InlineMath math="\Omega = dx \wedge dy \wedge dz" /> とする。<InlineMath math="d\Omega = 0" /> なので <InlineMath math="L_X\Omega = d(\iota_X\Omega)" /> で、Example 6.5-1 の外微分をとると</p>
                <BlockMath math="L_X\Omega = (\mathrm{div}\,X)\,\Omega" />
                <p>となる。発散が <InlineMath math="0" /> のベクトル場のフローは、体積を保つ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ハミルトン力学">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="\Omega = dq \wedge dp" /> に対し、<InlineMath math="\iota_X\Omega = dH" /> で定まる <InlineMath math="X" /> がハミルトンベクトル場です。カルタンの公式から <InlineMath math="L_X\Omega = d(dH) = 0" /> となり、ハミルトン系の流れは相空間の面積を保ちます。これはリウヴィルの定理と呼ばれます。</p>
            </ContentBox>
            <p className="leading-relaxed">カルタンの公式は、力学系の保存量や体積の保存を調べる基本の道具です。次章では、微分形式を多様体の上で積分します。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内部積は、ベクトル場を第1変数に代入して次数を下げる（Definition 6.5-1）。</li>
                    <li>リー微分はカルタンの公式 <InlineMath math="L_X = d\iota_X + \iota_Xd" /> で計算できる（Theorem 6.5-1）。</li>
                    <li>体積形式のリー微分は、発散を与える（Example 6.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
