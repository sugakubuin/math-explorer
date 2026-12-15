import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41919 } from '../figures/Figures';

export default function FokkerPlanck() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">生成作用素は、関数の期待値がどう変化するかを表していました。見方を変えて、分布そのものがどう変化するかを調べることもできます。粒子の集団を考えれば、各場所の密度が時間とともに広がり、流れていく様子です。</p>

            <p className="leading-relaxed">密度が従う偏微分方程式を、フォッカー・プランク方程式といいます。物理学で拡散現象を表す方程式として生まれ、現在では統計的な模擬実験や機械学習でも使われています。この節では方程式を導き、時間が経っても変わらない分布を求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">前向き方程式</h2>

            <p className="leading-relaxed">係数 <InlineMath math="b, \sigma" /> が滑らかで有界な拡散過程を考えます。生成作用素の形式的な随伴が現れます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (随伴作用素)">
                <p>滑らかな関数 <InlineMath math="p" /> に対して次で定まる作用素を、<InlineMath math="L" /> の<b>形式的随伴作用素</b>という。</p>
                <BlockMath math="L^* p = -(b p)' + \frac{1}{2} (\sigma^2 p)''" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (定数係数の場合)">
                <p><InlineMath math="b = \mu" />、<InlineMath math="\sigma = 1" /> では <InlineMath math="L f = \mu f' + f''/2" />、<InlineMath math="L^* p = -\mu p' + p''/2" /> である。1階の項の符号が反対になる。</p>
            </ContentBox>

            <p className="leading-relaxed">随伴という名前は、コンパクトな台をもつ <InlineMath math="f" /> について、<InlineMath math="(Lf) p" /> の積分と <InlineMath math="f (L^* p)" /> の積分が等しいことによります。部分積分で確かめられます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (フォッカー・プランク方程式)">
                <p><InlineMath math="b" /> は <InlineMath math="C^1" /> 級、<InlineMath math="\sigma^2" /> は <InlineMath math="C^2" /> 級で、<InlineMath math="b, \sigma" /> は有界でリプシッツ連続とする。<InlineMath math="X_t" /> が <InlineMath math="t > 0" /> で密度 <InlineMath math="p(t, y)" /> をもち、<InlineMath math="p" /> が <InlineMath math="C^{1,2}" /> 級ならば次が成り立つ。</p>
                <BlockMath math="\partial_t p = L^* p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> をコンパクトな台をもつ滑らかな関数とする。伊藤の公式より、<InlineMath math="E f(X_t)" /> の微分は <InlineMath math="E (Lf)(X_t)" /> である。左辺は <InlineMath math="f \, \partial_t p" /> の積分、右辺は <InlineMath math="(Lf) p" /> の積分で、部分積分すると <InlineMath math="f \, L^* p" /> の積分になる。したがって <InlineMath math="(\partial_t p - L^* p) f" /> の積分はつねに <InlineMath math="0" /> である。<InlineMath math="f" /> は任意で被積分関数は連続だから、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">生成作用素を使う方程式は、出発点についての方程式です。それに対してこの方程式は、到着点についての方程式なので、<b>前向き方程式</b>と呼ばれます。</p>

            <ContentBox type="example" title="Example 5.2-2 (熱核の確認)">
                <p><InlineMath math="p = e^{-y^2/(2t)} / \sqrt{2 \pi t}" /> を直接微分すると、<InlineMath math="\partial_t p" /> と <InlineMath math="\partial_{yy} p / 2" /> はどちらも</p>
                <BlockMath math="\frac{y^2 - t}{2 t^2} \, p" />
                <p className="mt-2">になる。ブラウン運動の密度は熱方程式の基本解である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>オルンシュタイン＝ウーレンベック過程の密度の時間変化。幅が広がりながら原点に移り、定常分布に近づく。</>}>
                <Fig41919 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定常分布</h2>

            <p className="leading-relaxed">分布が時間によらないとき、その分布を調べれば、長時間の振る舞いが分かります。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (不変分布)">
                <p>確率分布 <InlineMath math="\pi" /> が、すべての <InlineMath math="t" /> と有界可測な <InlineMath math="f" /> で次を満たすとき、<b>不変分布</b>（定常分布、invariant distribution、stationary distribution）という。</p>
                <BlockMath math="\int (P_t f) \, d\pi = \int f \, d\pi" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (不変分布がない場合)">
                <p>ブラウン運動では、有界な区間にいる確率が、どの出発点からも <InlineMath math="t^{-1/2}" /> の速さで <InlineMath math="0" /> に近づく。したがって不変な確率分布は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">不変分布の必要条件は、生成作用素を使うと簡単に述べられます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (不変分布の条件)">
                <p><InlineMath math="\pi" /> が不変分布ならば、生成作用素の定義域のすべての <InlineMath math="f" /> で <InlineMath math="\displaystyle \int L f \, d\pi = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不変性より <InlineMath math="(P_t f - f)/t" /> の積分は <InlineMath math="0" /> である。差商は一様に <InlineMath math="L f" /> に収束するので、極限の積分も <InlineMath math="0" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">密度で書けば <InlineMath math="L^* p = 0" /> です。1次元では、流れの量が <InlineMath math="0" /> という条件を解けば、解の公式が得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (1次元の定常密度)">
                <p><InlineMath math="\sigma > 0" /> とし、次の関数が積分できるならば、定数倍して得る密度は <InlineMath math="L^* p = 0" /> を満たす。</p>
                <BlockMath math="p(y) = \frac{1}{\sigma(y)^2} \exp\Big( \int_0^y \frac{2 b(z)}{\sigma(z)^2} \, dz \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = \sigma^2 p" /> とおくと、定義から <InlineMath math="q' = (2 b / \sigma^2) q = 2 b p" /> である。よって <InlineMath math="J = b p - q'/2" /> は <InlineMath math="0" /> で、<InlineMath math="L^* p = -J' = 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も基本的な例で、公式の結果を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-4 (オルンシュタイン＝ウーレンベック過程の定常分布)">
                <p><InlineMath math="b = -\lambda y" />、<InlineMath math="\sigma" /> が定数ならば <InlineMath math="p" /> は <InlineMath math="e^{-\lambda y^2 / \sigma^2}" /> に比例し、分散 <InlineMath math="v = \sigma^2 / (2\lambda)" /> の正規分布である。実際、<InlineMath math="X_0" /> がこの分布に従えば、Proposition 4.7-2 より <InlineMath math="X_t" /> の分散は <InlineMath math="v e^{-2\lambda t} + v (1 - e^{-2 \lambda t}) = v" /> で、不変である。</p>
            </ContentBox>

            <p className="leading-relaxed">定常密度の公式は、逆向きに使うと応用上とても便利です。</p>

            <ContentBox type="remark" title="統計物理とサンプリング">
                <p><InlineMath math="b = -U'/2" />、<InlineMath math="\sigma = 1" /> とすると定常密度は <InlineMath math="e^{-U}" /> に比例します。求めたい分布から標本を作るために、この確率微分方程式を模擬する方法がランジュバン・モンテカルロ法です。</p>
            </ContentBox>

            <p className="leading-relaxed">分布の方程式と期待値の方程式は、互いに随伴の関係にあります。</p>

            <p className="leading-relaxed">生成作用素が過程の側の量を、その随伴が分布の側の量を動かす、という対応を覚えておくと、どちらの方程式を使うべきかを判断できます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>拡散過程の密度は、フォッカー・プランク方程式 <InlineMath math="\partial_t p = L^* p" /> に従う。</li>
                    <li>不変分布では、<InlineMath math="L f" /> の積分が <InlineMath math="0" /> になる。</li>
                    <li>1次元の定常密度は、流れを <InlineMath math="0" /> とおいて求められる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
