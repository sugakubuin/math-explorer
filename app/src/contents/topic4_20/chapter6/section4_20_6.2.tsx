import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420z } from '../figures/Figures';

export default function NeymanPearson() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有意水準が同じ検定は、いくらでもあります。どれを選ぶべきでしょうか。同じ誤り率なら、本当に違いがあるときに見逃さないもの、すなわち検出力の高いものがよいはずです。</p>

            <p className="leading-relaxed">仮説が2つの分布だけの場合には、最良の検定が完全に分かります。棄却域に点を1つずつ入れていくとき、限られた第1種の誤りの「予算」に対して、得られる検出力が大きい点から選べばよいのです。その効率が尤度の比です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最強力検定</h2>

            <p className="leading-relaxed">帰無仮説の密度を <InlineMath math="p_0" />、対立仮説の密度を <InlineMath math="p_1" /> とし、添字の <InlineMath math="0, 1" /> で期待値を区別します。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (最強力検定)">
                <p>有意水準 <InlineMath math="\alpha" /> の検定の中で <InlineMath math="E_1 \varphi" /> を最大にする検定を、水準 <InlineMath math="\alpha" /> の<b>最強力検定</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (1点の観測)">
                <p>値が <InlineMath math="1, 2, 3" /> の観測で、帰無仮説の確率が <InlineMath math="0.05, 0.15, 0.8" />、対立仮説の確率が <InlineMath math="0.3, 0.3, 0.4" /> とする。水準 <InlineMath math="0.05" /> では値 <InlineMath math="1" /> だけで棄却するのがよく、検出力は <InlineMath math="0.3" /> である。比 <InlineMath math="p_1/p_0" /> は <InlineMath math="6, 2, 0.5" /> なので、比の大きい値から選んでいる。</p>
            </ContentBox>

            <p className="leading-relaxed">例の考え方は一般に正しく、次の定理になります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ネイマン＝ピアソンの補題)">
                <p><InlineMath math="0 < \alpha < 1" /> とする。定数 <InlineMath math="k \geq 0" />、<InlineMath math="\gamma \in [0,1]" /> で、次の形の検定 <InlineMath math="\varphi^*" /> がサイズ <InlineMath math="\alpha" /> となるものがある。<InlineMath math="p_1 > k p_0" /> なら <InlineMath math="1" />、<InlineMath math="p_1 = k p_0" /> なら <InlineMath math="\gamma" />、<InlineMath math="p_1 < k p_0" /> なら <InlineMath math="0" /> をとる。この <InlineMath math="\varphi^*" /> は水準 <InlineMath math="\alpha" /> の最強力検定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = p_1 / p_0" /> は <InlineMath math="P_0" /> についてほとんど確実に有限である。<InlineMath math="k" /> を <InlineMath math="P_0" /> のもとの <InlineMath math="R" /> の下側 <InlineMath math="1 - \alpha" /> 分位点とし、<InlineMath math="P_0(R = k) > 0" /> ならば <InlineMath math="\gamma = (\alpha - P_0(R > k))/P_0(R = k)" /> とすると、サイズは <InlineMath math="\alpha" /> になる。</p>
                <p className="mt-2">次に、<InlineMath math="E_0 \varphi \leq \alpha" /> の任意の検定 <InlineMath math="\varphi" /> について、<InlineMath math="(\varphi^* - \varphi)(p_1 - k p_0) \geq 0" /> がいたるところ成り立つ。積分すると次を得る。</p>
                <BlockMath math="E_1 \varphi^* - E_1 \varphi \geq k (\alpha - E_0 \varphi) \geq 0" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の不等式は、等号が成り立つ場合も教えてくれます。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (最強力検定の一意性と不偏性)">
                <p>水準 <InlineMath math="\alpha" /> の最強力検定は、集合 <InlineMath math="\{ p_1 \neq k p_0 \}" /> の上で <InlineMath math="\varphi^*" /> と一致する（<InlineMath math="k > 0" /> のとき、ほとんど至るところ）。また <InlineMath math="E_1 \varphi^* \geq \alpha" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi" /> も最強力ならば、上の積分の左辺は <InlineMath math="0" /> で、右辺は非負だから、非負の被積分関数の積分が <InlineMath math="0" /> になる。よって <InlineMath math="p_1 \neq k p_0" /> の点で <InlineMath math="\varphi = \varphi^*" /> である。また定数の検定 <InlineMath math="\varphi = \alpha" /> は水準 <InlineMath math="\alpha" /> で検出力 <InlineMath math="\alpha" /> だから、<InlineMath math="E_1 \varphi^* \geq \alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算の例</h2>

            <p className="leading-relaxed">尤度比は、多くの場合に単純な統計量の単調な関数になります。</p>

            <ContentBox type="example" title="Example 6.2-2 (正規分布の平均)">
                <p><InlineMath math="N(\mu, \sigma^2)" />（<InlineMath math="\sigma" /> 既知）で <InlineMath math="\mu = \mu_0" /> と <InlineMath math="\mu = \mu_1 > \mu_0" /> を比べる。尤度比は <InlineMath math="\bar{x}" /> の増加関数だから、最強力検定は次の範囲で棄却する。</p>
                <BlockMath math="\bar{X} > \mu_0 + z_\alpha \sigma / \sqrt{n}" />
                <p className="mt-2">しきい値は <InlineMath math="\mu_1" /> によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (二項分布の確率化)">
                <p><InlineMath math="n = 10" /> で <InlineMath math="p = 0.5" /> と <InlineMath math="p = 0.7" /> を比べる。<InlineMath math="P_0(T \geq 9) = 11/1024" />、<InlineMath math="P_0(T = 8) = 45/1024" /> だから、水準 <InlineMath math="0.05" /> の検定は <InlineMath math="T \geq 9" /> で棄却し、<InlineMath math="T = 8" /> では確率約 <InlineMath math="0.89" /> で棄却する。</p>
            </ContentBox>

            <p className="leading-relaxed">下の図は、尤度比が観測値とともに増え、しきい値を超える領域が棄却域になることを示します。</p>

            <Figure label="Figure 6.2-1" caption={<>正規分布の平均の尤度比と、棄却の境界</>}>
                <Fig420z />
            </Figure>

            <ContentBox type="remark" title="尤度比の意味">
                <p>尤度比は、データが2つの仮説のどちらをどのくらい支持するかを測ります。ベイズの立場では、事後の比は事前の比と尤度比の積です。検定と決定理論のベイズ解が同じ形になるのは、この事実のためです。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題は、以後の検定の理論の出発点です。単純仮説に限るのは強い制約に見えますが、複合仮説の問題も、2つの分布を選んで比べることに帰着できる場合があります。次の節の片側検定がその例です。また、証明に使ったのは積分の基本的な性質だけで、分布の形には何も仮定していません。離散型でも連続型でも、データがどれほど高次元でも、尤度比という1つの実数値の統計量の大小で最良の検定が記述できます。しきい値を動かして、第1種の誤りの確率と検出力の組を描いた曲線は ROC 曲線と呼ばれ、判別の性能の評価に広く使われています。</p>

            <p className="leading-relaxed">次の節では、対立仮説が複数の値を含む場合へ広げます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最強力検定は、水準を守る検定の中で検出力が最大のものである。</li>
                    <li>尤度比がしきい値を超えるときに棄却する検定が最強力である。</li>
                    <li>離散型では、境界で確率化して水準をちょうど合わせられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
