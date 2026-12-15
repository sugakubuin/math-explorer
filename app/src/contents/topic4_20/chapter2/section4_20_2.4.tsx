import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig420i } from '../figures/Figures';

export default function ExponentialFamily() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">二項分布、ポアソン分布、正規分布、ガンマ分布は、見かけは違いますが同じ形をしています。密度の対数が、データの関数とパラメータの関数の積の和になるのです。この共通の形をもつ分布の族を、指数型分布族といいます。</p>

            <p className="leading-relaxed">形がそろっていると、平均や分散の計算、情報量、十分統計量、尤度方程式が一斉に扱えます。後の章の一般化線形モデルも、この族を土台にしています。この節では基本の性質を整えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (指数型分布族)">
                <p><InlineMath math="h \geq 0" /> と <InlineMath math="T : \mathcal{X} \to \mathbb{R}^k" /> を可測関数とし、<InlineMath math="\nu" /> に関する密度が次の形である分布の族を<b>指数型分布族</b>（exponential family）という。</p>
                <BlockMath math="p_\eta(x) = h(x) \exp(\eta^\top T(x) - A(\eta))" />
                <p className="mt-2"><InlineMath math="\eta" /> を<b>自然パラメータ</b>、<InlineMath math="A" /> を<b>対数分配関数</b>という。<InlineMath math="\displaystyle \int h e^{\eta^\top T} d\nu" /> が有限となる <InlineMath math="\eta" /> の全体を<b>自然パラメータ空間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (ベルヌーイ分布とポアソン分布)">
                <p>ベルヌーイ分布は <InlineMath math="T(x) = x" />、<InlineMath math="\eta = \log (p/(1-p))" />、<InlineMath math="A(\eta) = \log (1 + e^\eta)" /> である。ポアソン分布は <InlineMath math="T(x) = x" />、<InlineMath math="h(x) = 1/x!" />、<InlineMath math="\eta = \log \lambda" />、<InlineMath math="A(\eta) = e^\eta" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">元のパラメータ <InlineMath math="\theta" /> で番号づけるときは、<InlineMath math="\eta" /> を <InlineMath math="\theta" /> の関数 <InlineMath math="\eta(\theta)" /> と考えます。正規分布は、2次元の統計量をもつ例です。</p>

            <ContentBox type="example" title="Example 2.4-2 (正規分布)">
                <p><InlineMath math="N(\mu, v)" /> の密度は、<InlineMath math="T(x) = (x, x^2)" />、<InlineMath math="\eta = (\mu/v, -1/(2v))" /> の指数型である。自然パラメータ空間は第2成分が負の半平面で、<InlineMath math="\mu" /> と <InlineMath math="v" /> の全体に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">独立な観測を集めても型は保たれます。大きさ <InlineMath math="n" /> の標本の密度は、統計量 <InlineMath math="\displaystyle \sum T(x_i)" />、対数分配関数 <InlineMath math="n A(\eta)" /> の指数型です。標本が大きくなっても、要約に必要な量の次元は <InlineMath math="k" /> のままです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対数分配関数とモーメント</h2>

            <ContentBox type="theorem" title="Theorem 2.4-1 (対数分配関数の微分)">
                <p><InlineMath math="\eta" /> が自然パラメータ空間の内点ならば、<InlineMath math="A" /> はその近くで何回でも微分でき、次が成り立つ。</p>
                <BlockMath math="E_\eta T(X) = \nabla A(\eta)" />
                <BlockMath math="\mathrm{Cov}_\eta T(X) = \nabla^2 A(\eta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle Z(\eta) = \int h e^{\eta^\top T} d\nu" /> とおく。内点 <InlineMath math="\eta_0" /> を中心とする小さな立方体の頂点を <InlineMath math="v_1, \dots, v_M" /> とすると、<InlineMath math="\eta_0" /> のさらに近くの <InlineMath math="\eta" /> では、任意の次数の多項式 <InlineMath math="Q(T)" /> について、ある定数 <InlineMath math="C" /> で次が成り立つ。</p>
                <BlockMath math="|Q(T)| \, e^{\eta^\top T} \leq C \sum_{j=1}^M e^{v_j^\top T}" />
                <p className="mt-2">右辺は <InlineMath math="h" /> を掛けると可積分なので、積分の中で何回でも微分できる。<InlineMath math="\nabla Z = Z \, E_\eta T" /> を得て、もう一度微分すると <InlineMath math="\nabla^2 Z = Z \, E_\eta [T T^\top]" /> である。<InlineMath math="A = \log Z" /> を微分すれば主張になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共分散行列は非負定値なので、<InlineMath math="A" /> は凸関数です。また自然パラメータに関するスコアは <InlineMath math="T(x) - \nabla A(\eta)" /> なので、情報量は <InlineMath math="\nabla^2 A(\eta)" /> に等しくなります。</p>

            <ContentBox type="example" title="Example 2.4-3 (ポアソン分布の平均と分散)">
                <p><InlineMath math="A(\eta) = e^\eta" /> の1階と2階の導関数はどちらも <InlineMath math="e^\eta = \lambda" /> である。したがって平均と分散はともに <InlineMath math="\lambda" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次の図は、ベルヌーイ分布の対数分配関数です。接線の傾きが、そのパラメータでの平均になっています。</p>

            <Figure label="Figure 2.4-1" caption={<>ベルヌーイ分布の対数分配関数と接線（傾きが平均）</>}>
                <Fig420i />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数型でない族</h2>

            <p className="leading-relaxed">すべての分布の族がこの形をもつわけではありません。区間 <InlineMath math="(0, \theta)" /> の一様分布は、密度が正となる集合がパラメータで変わるので指数型ではありません。指数型では、正となる集合は <InlineMath math="h" /> だけで決まるからです。裾の重いコーシー分布の位置の族も指数型ではなく、要約に使える低次元の統計量がありません。</p>

            <ContentBox type="remark" title="凸性の役割">
                <p>対数分配関数が凸であることは、対数尤度が自然パラメータの凹関数であることを意味します。そのため最尤推定量は、尤度方程式を解くだけで求まり、数値計算も安定します。第3章の推定と第8章の一般化線形モデルで、この性質を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">指数型という形は、パラメータの表し方を変えても保たれます。取りかえは <InlineMath math="\eta" /> を新しいパラメータの関数とみるだけで、統計量 <InlineMath math="T" /> は同じものが使えます。</p>

            <p className="leading-relaxed">次の節では、情報を失わずにデータを要約する条件を調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数型分布族は、密度が <InlineMath math="h(x) \exp(\eta^\top T(x) - A(\eta))" /> の形の族である。</li>
                    <li>対数分配関数の1階微分は <InlineMath math="T" /> の平均、2階微分は共分散である。</li>
                    <li>無作為標本も指数型で、統計量の次元は変わらない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
