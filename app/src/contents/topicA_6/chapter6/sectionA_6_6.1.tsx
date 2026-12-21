import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function DefinitionOfReedSolomonCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">リード＝ソロモン符号（Reed–Solomon 符号、以下 RS 符号）は、多項式の値の並びを符号語とする符号です。BCH 符号が、符号語の多項式の根で定義されたのに対し、RS 符号では、多項式を相異なる点で評価した値を、そのまま符号語にします。構成が簡単なうえ、後で示すように、シングルトン限界を達成する最適な符号になります。</p>

            <p className="leading-relaxed">CD や QR コード、分散ストレージの誤り訂正には、この符号が使われています。この節では、まず、RS 符号を定義し、線形符号としてのパラメータを求めます。次に、生成行列を書き、符号長が体の元の個数に近い場合を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式評価による構成</h2>

            <p className="leading-relaxed">情報の長さを <InlineMath math="k" /> として、情報記号を、次数が <InlineMath math="k" /> 未満の多項式の係数と考えます。この多項式を、<InlineMath math="n" /> 個の点で評価した値の列が、符号語です。評価する点は、あらかじめ決めておきます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (リード＝ソロモン符号)">
                <p><InlineMath math="\mathbb{F}_q" /> の相異なる元 <InlineMath math="a_1, \ldots, a_n" />（<InlineMath math="k \le n \le q" />）をとる。次数が <InlineMath math="k" /> 未満の <InlineMath math="\mathbb{F}_q" /> 係数の多項式 <InlineMath math="f" /> の全体に対し、次の語全体を<b>リード＝ソロモン符号</b>といい、<InlineMath math="\mathrm{RS}_q(n, k)" /> と書く。</p>
                <BlockMath math="\bigl( f(a_1),\ f(a_2),\ \ldots,\ f(a_n) \bigr) \in \mathbb{F}_q^{\,n}" />
                <p>点 <InlineMath math="a_1, \ldots, a_n" /> を<b>評価点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (F_5 上の RS 符号)">
                <p><InlineMath math="q = 5" />、評価点 <InlineMath math="1, 2, 3, 4" />、<InlineMath math="k = 2" /> とする。<InlineMath math="f(x) = 1 + 2x" /> の値は、次のとおりである。</p>
                <BlockMath math="f(1) = 3,\quad f(2) = 5 = 0,\quad f(3) = 7 = 2,\quad f(4) = 9 = 4" />
                <p>したがって、符号語は <InlineMath math="(3, 0, 2, 4)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="\mathbb{F}_5" /> 上の多項式 <InlineMath math="f(x) = 1 + 2x" /> の、評価点 <InlineMath math="1, 2, 3, 4" /> での値。符号語は <InlineMath math="(3, 0, 2, 4)" /> である（Example 6.1-1）。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">この符号が線形符号であり、最小距離が、シングルトン限界（Theorem 3.2-1）にちょうど等しいことを示します。最小距離は、多項式の根の個数から、きれいに決まります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (RS 符号のパラメータ)">
                <p><InlineMath math="\mathrm{RS}_q(n, k)" /> は、<InlineMath math="\mathbb{F}_q" /> 上の線形符号で、パラメータは次のとおりである。</p>
                <BlockMath math="[\,n,\ k,\ n - k + 1\,]_q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>評価写像 <InlineMath math="f \mapsto (f(a_1), \ldots, f(a_n))" /> は、<InlineMath math="f" /> について線形である。零写像になるのは、<InlineMath math="f" /> が <InlineMath math="n \ge k" /> 個の相異なる点で 0 になるときで、次数が <InlineMath math="k" /> 未満の多項式は、<InlineMath math="k" /> 個以上の根をもてば 0 なので、<InlineMath math="f = 0" /> である。したがって、評価写像は単射で、符号の次元は、多項式の空間の次元 <InlineMath math="k" /> に等しい。</p>
                <p className="mt-2">0 でない符号語に対応する <InlineMath math="f \ne 0" /> は、次数が高々 <InlineMath math="k - 1" /> で、根の個数は高々 <InlineMath math="k - 1" /> である。したがって、値が 0 になる座標は高々 <InlineMath math="k - 1" /> 個で、重みは <InlineMath math="n - k + 1" /> 以上である。</p>
                <p className="mt-2">逆に、<InlineMath math="f = (x - a_1)(x - a_2) \cdots (x - a_{k-1})" /> は、次数が <InlineMath math="k - 1" /> で、<InlineMath math="a_1, \ldots, a_{k-1}" /> で 0 になる。これらを除いた <InlineMath math="n - k + 1" /> 個の評価点で 0 でないので、重みはちょうど <InlineMath math="n - k + 1" /> である。ゆえに最小距離は <InlineMath math="n - k + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 (F_7 上の [6, 3, 4] 符号)">
                <p><InlineMath math="q = 7" />、<InlineMath math="n = 6" />、<InlineMath math="k = 3" /> で、評価点を 3 の冪 <InlineMath math="1, 3, 2, 6, 4, 5" /> とする。パラメータは <InlineMath math="[6, 3, 4]_7" /> である。</p>
                <p className="mt-2">最小重みの符号語は、<InlineMath math="f = (x - 1)(x - 3) = x^2 + 3x + 3" /> から得られる。各評価点での値は <InlineMath math="f(1) = 0,\ f(3) = 0,\ f(2) = 6,\ f(6) = 1,\ f(4) = 3,\ f(5) = 1" /> で、符号語 <InlineMath math="(0, 0, 6, 1, 3, 1)" /> の重みは 4 である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成行列と本来の長さ q − 1</h2>

            <p className="leading-relaxed">評価写像は線形なので、<InlineMath math="f" /> の基底 <InlineMath math="1, x, \ldots, x^{k-1}" /> の像を並べれば、生成行列が得られます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (RS 符号の生成行列)">
                <p><InlineMath math="\mathrm{RS}_q(n, k)" /> の生成行列は、次のヴァンデルモンド型の <InlineMath math="k \times n" /> 行列である。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 1 & \cdots & 1 \\ a_1 & a_2 & \cdots & a_n \\ \vdots & \vdots & & \vdots \\ a_1^{k-1} & a_2^{k-1} & \cdots & a_n^{k-1} \end{pmatrix}" />
                <p>特に、<InlineMath math="\alpha" /> を <InlineMath math="\mathbb{F}_q^{\times}" /> の生成元として <InlineMath math="n = q - 1" />、<InlineMath math="a_j = \alpha^{j-1}" /> とすると、<InlineMath math="[q - 1,\ k,\ q - k]_q" /> 符号が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle f = \sum_{i=0}^{k-1} f_i x^i" /> に対し、符号語は <InlineMath math="\displaystyle \sum_i f_i (a_1^i, \ldots, a_n^i)" /> で、<InlineMath math="G" /> の第 <InlineMath math="i" /> 行（<InlineMath math="i = 0, \ldots, k-1" />）を係数 <InlineMath math="f_i" /> で足したものである。つまり、情報 <InlineMath math="(f_0, \ldots, f_{k-1})" /> を <InlineMath math="G" /> にかけたものが符号語で、Theorem 6.1-1 の特別な場合として、<InlineMath math="n = q - 1" /> のとき、最小距離は <InlineMath math="n - k + 1 = q - k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-3 (F_5 上の [4, 2, 3] 符号)">
                <p><InlineMath math="q = 5" /> で、<InlineMath math="\alpha = 2" /> は <InlineMath math="\mathbb{F}_5^{\times}" /> の生成元である（<InlineMath math="2, 4, 3, 1" />）。評価点は <InlineMath math="\alpha^0, \alpha^1, \alpha^2, \alpha^3 = 1, 2, 4, 3" /> で、生成行列は次のとおりである。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 4 & 3 \end{pmatrix}" />
                <p>情報 <InlineMath math="(1, 2)" /> は、<InlineMath math="f = 1 + 2x" /> に対応し、符号語は <InlineMath math="(1, 2) G = (3,\ 5,\ 9,\ 7) = (3, 0, 4, 2)" /> である。これは、符号長 4、次元 2、最小距離 3 の <InlineMath math="[4, 2, 3]_5" /> 符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="拡大リード＝ソロモン符号">
                <p>評価点の個数 <InlineMath math="n" /> は、体の元の個数 <InlineMath math="q" /> を超えられません。<InlineMath math="n = q" /> では、評価点に <InlineMath math="\mathbb{F}_q" /> の全元をとれます。さらに、「無限遠点」での値（<InlineMath math="f" /> の <InlineMath math="x^{k-1}" /> の係数）を加えると、<InlineMath math="n = q + 1" /> の <InlineMath math="[q + 1, k, q - k + 2]_q" /> 符号が得られます。これらを、拡大リード＝ソロモン符号といいます。</p>
                <p>この符号長の上限が、<InlineMath math="q" /> に近い大きさに限られることは、RS 符号の実用上の制約です。長い符号が必要なときは、シンボルを大きい体 <InlineMath math="\mathbb{F}_{2^m}" /> からとり、後の節の連接で 2 元符号に直します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、RS 符号を、多項式評価で定め、<InlineMath math="[n, k, n - k + 1]_q" /> 符号であることを示しました。次の節では、この符号が、シングルトン限界を達成する MDS 符号であることを、別の見方でも確かめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{RS}_q(n, k)" /> は、次数 <InlineMath math="k" /> 未満の多項式の評価値の列で、<InlineMath math="[n, k, n - k + 1]_q" /> 線形符号である（Theorem 6.1-1）。</li>
                    <li>生成行列はヴァンデルモンド型で、<InlineMath math="n = q - 1" /> のときは <InlineMath math="[q - 1, k, q - k]_q" /> 符号である（Proposition 6.1-1）。</li>
                    <li>評価点を増やした拡大 RS 符号は、<InlineMath math="n = q" /> や <InlineMath math="q + 1" /> まで拡げられる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
