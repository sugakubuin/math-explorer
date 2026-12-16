import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420s } from '../figures/Figures';

export default function SteinShrinkage() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">互いに無関係な量をいくつも同時に推定するとします。ある野球選手の打率、ある地域の降水量、ある部品の寿命です。それぞれを別々に観測値で推定するのが自然に思えます。ところが、3つ以上をまとめて推定する場合、全体の平均二乗誤差の和は、すべての推定値を原点の方へ縮めると必ず小さくなります。</p>

            <p className="leading-relaxed">これがスタイン現象です。ある1つの成分の推定がよくなるわけではありません。合計の損失について、ということがポイントです。この節では、その理由を積分の恒等式で説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スタインの恒等式</h2>

            <p className="leading-relaxed"><InlineMath math="X" /> は <InlineMath math="N_p(\theta, I)" /> に従い、損失は <InlineMath math="|a - \theta|^2" /> とします。また、<InlineMath math="C^1" /> 級の写像 <InlineMath math="h = (h_1, \ldots, h_p) : \mathbb{R}^p \to \mathbb{R}^p" /> に対して、偏導関数の和 <InlineMath math="\displaystyle \mathrm{div}\, h = \sum_{j=1}^{p} \frac{\partial h_j}{\partial x_j}" /> を <InlineMath math="h" /> の<b>発散</b>（divergence）とよびます。たとえば <InlineMath math="h(x) = x" /> なら <InlineMath math="\mathrm{div}\, h = p" /> です。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (スタインの恒等式)">
                <p><InlineMath math="h : \mathbb{R}^p \to \mathbb{R}^p" /> が <InlineMath math="C^1" /> 級で、<InlineMath math="h" /> と偏導関数が有界ならば、次が成り立つ。</p>
                <BlockMath math="E [(X - \theta)^\top h(X)] = E [\mathrm{div} \, h(X)]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\phi(u) = e^{-u^2/2} / \sqrt{2 \pi}" /> は <InlineMath math="\phi'(u) = -u \phi(u)" /> を満たす。第 <InlineMath math="j" /> 座標について、<InlineMath math="(x_j - \theta_j) h_j(x) \phi(x_j - \theta_j)" /> を <InlineMath math="x_j" /> で部分積分すると、境界の項は消え、<InlineMath math="\partial_j h_j" /> の積分が残る。他の座標について積分し、<InlineMath math="j" /> について和をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1次元では <InlineMath math="E[(X - \theta) g(X)] = E g'(X)" /> です。共分散が導関数の平均になる、という正規分布に特有の性質です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジェームズ＝スタイン推定量</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (ジェームズ＝スタイン推定量)">
                <p><InlineMath math="p \geq 3" /> のとき、次の推定量を<b>ジェームズ＝スタイン推定量</b>という。</p>
                <BlockMath math="\delta_{JS}(X) = \left( 1 - \frac{p-2}{|X|^2} \right) X" />
                <p className="mt-2">このように推定値を特定の点に近づける推定量を<b>縮小推定量</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (縮小の大きさ)">
                <p><InlineMath math="p = 10" /> で <InlineMath math="|X|^2 = 40" /> ならば係数は <InlineMath math="1 - 8/40 = 0.8" /> で、各成分を2割縮める。<InlineMath math="|X|^2" /> が大きいほど、縮め方は小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">観測値の長さが大きいときは、真の値も原点から遠いと考えられるので、縮める量は減ります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ジェームズ＝スタインの定理)">
                <p><InlineMath math="p \geq 3" /> のとき、次が成り立ち、すべての <InlineMath math="\theta" /> で <InlineMath math="p" /> より小さい。</p>
                <BlockMath math="R(\theta, \delta_{JS}) = p - (p-2)^2 E_\theta \frac{1}{|X|^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h_s(x) = x / (|x|^2 + s)" />（<InlineMath math="s > 0" />）に恒等式を使う。発散は次の式である。</p>
                <BlockMath math="\mathrm{div} \, h_s = \frac{p}{|x|^2 + s} - \frac{2 |x|^2}{(|x|^2 + s)^2}" />
                <p className="mt-2"><InlineMath math="p \geq 3" /> では <InlineMath math="E |X|^{-2}" /> は有限なので、<InlineMath math="s \to 0" /> で両辺にルベーグの収束定理が使え、<InlineMath math="h = x/|x|^2" /> について次を得る。</p>
                <BlockMath math="E [(X - \theta)^\top h(X)] = (p-2) E |X|^{-2}" />
                <p className="mt-2">リスク <InlineMath math="E |X - \theta - (p-2) h(X)|^2" /> を展開し、<InlineMath math="E |X - \theta|^2 = p" /> と <InlineMath math="|h|^2 = |x|^{-2}" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">したがって観測値 <InlineMath math="X" /> そのものは、3次元以上では許容的でありません。</p>

            <ContentBox type="example" title="Example 4.4-2 (原点でのリスク)">
                <p><InlineMath math="\theta = 0" /> では <InlineMath math="|X|^2" /> は <InlineMath math="\chi^2_p" /> に従い、<InlineMath math="E |X|^{-2} = 1/(p-2)" /> だから、リスクは <InlineMath math="2" /> である。<InlineMath math="p = 10" /> では、観測値のリスク <InlineMath math="10" /> が <InlineMath math="2" /> に下がる。</p>
            </ContentBox>

            <p className="leading-relaxed">改善は <InlineMath math="\theta" /> が原点に近いほど大きく、遠くでは <InlineMath math="p" /> に近づきます。次の図で確かめられます。</p>

            <Figure label="Figure 4.4-1" caption={<>次元 10 での観測値とジェームズ＝スタイン推定量のリスク</>}>
                <Fig420s />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正の部分への改良と経験ベイズ</h2>

            <p className="leading-relaxed"><InlineMath math="|X|^2 < p - 2" /> のときは係数が負になり、推定値が反対向きになります。この部分を <InlineMath math="0" /> に置きかえるとさらに改良できます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (正の部分の推定量)">
                <p><InlineMath math="\delta_+ = \max(1 - (p-2)/|X|^2, \, 0) X" /> は、すべての <InlineMath math="\theta" /> で <InlineMath math="R(\theta, \delta_+) \leq R(\theta, \delta_{JS})" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>係数を <InlineMath math="c(x)" /> とし、<InlineMath math="D = \{ c < 0 \}" /> とする。2つのリスクの差は次の期待値である。</p>
                <BlockMath math="E [1_D(X) \, (c^2 |X|^2 - 2 c \, \theta^\top X)]" />
                <p className="mt-2">第1項は非負である。第2項は <InlineMath math="E [1_D \, |c| \, 2 \theta^\top X]" /> で、<InlineMath math="D" /> と <InlineMath math="|c|" /> は <InlineMath math="x" /> と <InlineMath math="-x" /> で同じ値をとる。密度の比は <InlineMath math="e^{2 \theta^\top x}" /> だから、<InlineMath math="\theta^\top x" /> が正の点の方が重く、この期待値は非負である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この推定量がなぜ働くのかは、ベイズの考え方で理解できます。<InlineMath math="\theta" /> の事前分布を <InlineMath math="N_p(0, \tau^2 I)" /> とすると、事後平均は <InlineMath math="X" /> に <InlineMath math="1 - 1/(1+\tau^2)" /> を掛けたものです。<InlineMath math="\tau^2" /> が未知でも、<InlineMath math="|X|^2" /> の分布は <InlineMath math="(1+\tau^2) \chi^2_p" /> なので、<InlineMath math="(p-2)/|X|^2" /> は <InlineMath math="1/(1+\tau^2)" /> の不偏推定量です。これを代入すると <InlineMath math="\delta_{JS}" /> になります。事前分布をデータから推定するこの方法を<b>経験ベイズ法</b>といいます。</p>

            <ContentBox type="remark" title="縮小の考え方の広がり">
                <p>縮める先は原点でなくてもよく、全体の平均へ縮めるのが実用的です。多くの似た量を同時に推定するとき、互いの情報を借りると精度が上がります。回帰分析のリッジ回帰やラッソも、係数を縮める方法です。</p>
            </ContentBox>

            <p className="leading-relaxed">第4章で推定の理論は一区切りです。次の章では、推定値に幅をつける区間推定を扱います。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規分布では、共分散が導関数の平均になる恒等式が成り立つ。</li>
                    <li>3次元以上では、ジェームズ＝スタイン推定量が観測値そのものを優越する。</li>
                    <li>縮小は、事前分布をデータから推定する経験ベイズの考え方で解釈できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
