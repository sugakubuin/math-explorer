import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1ss } from '../figures/Figures';

export default function SpectralProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">固有値を見るだけで、グラフが二部かどうかが分かります。さらに、固有値は独立集合の大きさや彩色数といった、計算の難しい量の見積もりにも使えます。</p>

            <p className="leading-relaxed">組合せの量を、線形代数の量で挟むという考え方です。</p>

            <p className="leading-relaxed">この節では、その代表的な2つの結果を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二部グラフのスペクトル</h2>

            <p className="leading-relaxed">二部グラフでは、固有値が <InlineMath math="0" /> を中心に対称に並びます。</p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (スペクトルの対称性)">
                <p>グラフ <InlineMath math="G" /> が二部グラフであることと、スペクトルが <InlineMath math="0" /> に関して対称（固有値 <InlineMath math="\lambda" /> と <InlineMath math="-\lambda" /> の重複度が等しい）であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二部グラフ <InlineMath math="(X, Y, E)" /> で、<InlineMath math="X" /> 上 <InlineMath math="1" />、<InlineMath math="Y" /> 上 <InlineMath math="-1" /> の対角行列を <InlineMath math="S" /> とする。辺は <InlineMath math="X" /> と <InlineMath math="Y" /> を結ぶので <InlineMath math="S A S = -A" /> である。<InlineMath math="S^{-1} = S" /> なので、<InlineMath math="A" /> と <InlineMath math="-A" /> は相似で、固有値の重複度が一致する。</p>
                <p className="mt-2">逆にスペクトルが対称なら、奇数 <InlineMath math="k" /> に対して固有値の <InlineMath math="k" /> 乗の和は <InlineMath math="0" /> である。これは <InlineMath math="A^k" /> のトレースで、長さ <InlineMath math="k" /> の閉じた歩道の数に等しい。よって奇数長の閉じた歩道はなく、特に奇閉路がないので二部グラフである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 10.3-1" caption={<>二部グラフの固有値は <InlineMath math="0" /> を中心に対称に並ぶ（<InlineMath math="K_{3,3}" /> の例）</>}>
                <FigA1ss />
            </Figure>

            <ContentBox type="example" title="Example 10.3-1 (完全二部グラフ)">
                <p><InlineMath math="K_{3,3}" /> の隣接行列は階数が <InlineMath math="2" /> なので、固有値 <InlineMath math="0" /> が <InlineMath math="4" /> 個ある。残りは <InlineMath math="3" /> と <InlineMath math="-3" /> で、対称である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホフマンの不等式</h2>

            <p className="leading-relaxed">次に、独立集合の大きさを固有値で抑えます。独立集合の大きさの最大値を <InlineMath math="\alpha(G)" /> と書き、<b>独立数</b>といいます。</p>

            <ContentBox type="definition" title="Definition 10.3-1 (独立数)">
                <p>辺で結ばれない頂点の集合を<b>独立集合</b>（independent set、安定集合）といい、その大きさの最大値を<b>独立数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-2 (輪と完全グラフの独立数)">
                <p><InlineMath math="\alpha(K_n) = 1" />、<InlineMath math="\alpha(C_5) = 2" />、<InlineMath math="\alpha(C_6) = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">独立数の上界は、固有値を使って次のように与えられます。</p>

            <ContentBox type="theorem" title="Theorem 10.3-2 (ホフマンの不等式)">
                <p>辺を持つ <InlineMath math="k" /> 正則グラフの頂点の個数を <InlineMath math="n" />、最小固有値を <InlineMath math="\lambda_n" /> とすると、次が成り立つ。</p>
                <BlockMath math="\alpha(G) \leq \frac{n (-\lambda_n)}{k - \lambda_n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立集合 <InlineMath math="U" />（大きさ <InlineMath math="a" />）の指示ベクトルを <InlineMath math="\chi" /> とし、<InlineMath math="y = \chi - (a/n) \mathbf{1}" /> とする。<InlineMath math="y" /> は <InlineMath math="\mathbf{1}" /> に直交する。<InlineMath math="y^T y = a - a^2/n" /> である。<InlineMath math="U" /> は独立なので <InlineMath math="\chi^T A \chi = 0" /> であり、<InlineMath math="A \mathbf{1} = k \mathbf{1}" /> を使うと次を得る。</p>
                <BlockMath math="y^T A y = - \frac{k a^2}{n}" />
                <p className="mt-2">レイリー商は最小固有値以上なので <InlineMath math="y^T A y \geq \lambda_n y^T y" /> である。代入して <InlineMath math="a" /> で割ると <InlineMath math="-ka/n \geq \lambda_n (1 - a/n)" /> となり、整理して不等式を得る。辺があると <InlineMath math="\lambda_n \lt 0" /> なので分母は正である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上界が実際に役立つ例を見ます。</p>

            <ContentBox type="example" title="Example 10.3-3 (ペテルセングラフの独立数)">
                <p>ペテルセングラフは <InlineMath math="n = 10" />、<InlineMath math="k = 3" />、<InlineMath math="\lambda_n = -2" /> なので <InlineMath math="\alpha \leq 10 \cdot 2 / 5 = 4" /> である。文字 <InlineMath math="1" /> を含む4つの2文字組は、互いに共通の文字があるので独立である。よって <InlineMath math="\alpha = 4" /> で、等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">独立数の上界は、彩色数の下界を与えます。彩色の各色は独立集合だからです。</p>

            <ContentBox type="corollary" title="Corollary 10.3-1 (彩色数の下界)">
                <p>辺を持つ <InlineMath math="k" /> 正則グラフについて、次が成り立つ。</p>
                <BlockMath math="\chi(G) \geq 1 - \frac{k}{\lambda_n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi" /> 彩色の色の組は独立集合なので <InlineMath math="n \leq \chi \cdot \alpha" /> である。ホフマンの不等式を使うと <InlineMath math="\chi \geq n / \alpha \geq (k - \lambda_n)/(-\lambda_n)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">彩色数の下界も、完全グラフで確かめておきます。</p>

            <ContentBox type="example" title="Example 10.3-4 (完全グラフでの確認)">
                <p><InlineMath math="K_n" /> では <InlineMath math="k = n - 1" />、<InlineMath math="\lambda_n = -1" /> なので <InlineMath math="\chi \geq n" /> となり、等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">仮定の正則性がどこまで必要かにも注意が必要です。</p>

            <ContentBox type="remark" title="正則でない場合">
                <p>独立数の不等式は、正則でないグラフでは <InlineMath math="\lambda_1" /> に置き換えても成り立ちません。星 <InlineMath math="K_{1,4}" /> では右辺が <InlineMath math="5/2" /> になりますが、独立数は <InlineMath math="4" /> です。一方、彩色数の下界 <InlineMath math="1 - \lambda_1 / \lambda_n" /> は、一般のグラフでも成り立つことが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">どちらの結果も、頂点の並べ方に依存しない形で述べられています。そのため、描き方が分からないグラフにも適用できます。</p>

            <p className="leading-relaxed">2つの結果に共通するのは、頂点の集合をベクトルに置き換え、二次形式の値を固有値で評価するという方法です。組合せの条件は、ベクトルの成分の条件になり、そこに線形代数の不等式が使えます。</p>

            <p className="leading-relaxed">独立数を正確に求める問題は NP 困難です。それに対して固有値は、多項式時間で精度よく計算できます。上界と実際の独立集合が一致すれば、最適性の証明にもなります。</p>

            <p className="leading-relaxed">この方法は、符号の大きさの限界を与える問題などでも使われています。</p>

            <p className="leading-relaxed">次の節では、固有値が「分けにくさ」を表すことを見ます。</p>

            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二部グラフであることは、スペクトルが <InlineMath math="0" /> に関して対称であることと同値である</li>
                    <li>正則グラフの独立数は、最小固有値を使って上から抑えられる</li>
                    <li>独立数の上界は、彩色数の下界を与える</li>
                </ul>
            </ContentBox>
        </section>
    );
}
