import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1rr } from '../figures/Figures';

export default function AdjacencySpectrum() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第1章で、グラフを隣接行列で表せることを見ました。行列には固有値があります。この固有値は、グラフの何を表しているのでしょうか。</p>

            <p className="leading-relaxed">頂点の番号を付け替えると行列は変わりますが、固有値は変わりません。したがって固有値はグラフそのものの性質であり、不変量になります。</p>

            <p className="leading-relaxed">この章では線形代数学の道具、特に実対称行列のスペクトル定理を使います。最初の節では、隣接行列の固有値の基本を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトルの定義</h2>

            <p className="leading-relaxed">固有値を大きい順に並べます。</p>

            <ContentBox type="definition" title="Definition 10.1-1 (グラフのスペクトル)">
                <p><InlineMath math="n" /> 頂点のグラフ <InlineMath math="G" /> の隣接行列 <InlineMath math="A" /> の固有値を、重複度を込めて大きい順に次のように並べる。この集まりを <InlineMath math="G" /> の<b>スペクトル</b>（spectrum）という。</p>
                <BlockMath math="\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-1 (三角形と道のスペクトル)">
                <p><InlineMath math="K_3" /> では <InlineMath math="\det(\lambda I - A) = (\lambda - 2)(\lambda + 1)^2" /> なので、スペクトルは <InlineMath math="2, -1, -1" /> である。道 <InlineMath math="P_3" /> では <InlineMath math="\det(\lambda I - A) = \lambda (\lambda^2 - 2)" /> なので、<InlineMath math="\sqrt{2}, 0, -\sqrt{2}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="A" /> は実対称行列なので、固有値はすべて実数で、直交する固有ベクトルの基底があります（2-1 線形代数学II の Theorem 11.3-1）。また、頂点の番号の付け替えは <InlineMath math="P^T A P" />（<InlineMath math="P" /> は置換の直交行列）の形の変換なので、固有値は変わりません。</p>

            <p className="leading-relaxed">固有ベクトル <InlineMath math="x" /> は、各頂点に数を割り当てたものと見ると分かりやすくなります。<InlineMath math="A x = \lambda x" /> は、「隣の頂点の値の和が、自分の値の <InlineMath math="\lambda" /> 倍になる」という条件です。</p>

            <ContentBox type="example" title="Example 10.1-2 (完全グラフのスペクトル)">
                <p><InlineMath math="K_n" /> では、全成分が <InlineMath math="1" /> のベクトルは固有値 <InlineMath math="n - 1" /> の固有ベクトルである。成分の和が <InlineMath math="0" /> のベクトルは <InlineMath math="A x = -x" /> をみたすので、固有値 <InlineMath math="-1" /> が重複度 <InlineMath math="n-1" /> で現れる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最大固有値の性質</h2>

            <p className="leading-relaxed">最大の固有値には特別な性質があります。固有値とレイリー商の関係（2-1 線形代数学II の Theorem 11.5-1）により、<InlineMath math="\lambda_1" /> は <InlineMath math="x^T A x / x^T x" /> の最大値です。</p>

            <ContentBox type="theorem" title="Theorem 10.1-1 (連結グラフの最大固有値)">
                <p>連結グラフ <InlineMath math="G" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\lambda_1" /> の固有ベクトルで、すべての成分が正のものがある。</p>
                <p className="mt-2">(2) <InlineMath math="\lambda_1" /> の重複度は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(3) すべての固有値 <InlineMath math="\lambda" /> で <InlineMath math="|\lambda| \leq \lambda_1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R(x) = x^T A x / x^T x" /> とする。固有ベクトルの直交基底で <InlineMath math="x" /> を展開すると分かるように、<InlineMath math="R(x) = \lambda_1" /> となる <InlineMath math="x \neq 0" /> は固有値 <InlineMath math="\lambda_1" /> の固有ベクトルである。<InlineMath math="\lambda_1" /> の固有ベクトル <InlineMath math="x" /> に対し、成分の絶対値をとったベクトル <InlineMath math="|x|" /> は、<InlineMath math="A" /> の成分が非負なので <InlineMath math="R(|x|) \geq R(x) = \lambda_1" /> となり、固有ベクトルである。</p>
                <p className="mt-2"><InlineMath math="|x|" /> の成分が <InlineMath math="0" /> の頂点 <InlineMath math="v" /> があれば、<InlineMath math="(A|x|)_v = \lambda_1 |x_v| = 0" /> なので、隣の頂点の成分も <InlineMath math="0" /> である。連結なのですべて <InlineMath math="0" /> になり、矛盾する。よって <InlineMath math="|x|" /> は正で (1) が示された。同時に、<InlineMath math="\lambda_1" /> の固有ベクトルは <InlineMath math="0" /> の成分を持たない。</p>
                <p className="mt-2">(2) 一次独立な2つの固有ベクトルがあれば、適当な組み合わせである成分を <InlineMath math="0" /> にでき、矛盾する。</p>
                <p className="mt-2">(3) <InlineMath math="\lambda" /> の単位固有ベクトル <InlineMath math="y" /> について、<InlineMath math="|\lambda| = |R(y)| \leq R(|y|) \leq \lambda_1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果は、非負の行列に関するペロン＝フロベニウスの定理の特別な場合です。</p>

            <ContentBox type="proposition" title="Proposition 10.1-1 (正則グラフの固有値)">
                <p><InlineMath math="k" /> 正則な連結グラフでは <InlineMath math="\lambda_1 = k" /> で、全成分が <InlineMath math="1" /> のベクトルが固有ベクトルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全成分 <InlineMath math="1" /> のベクトルを <InlineMath math="\mathbf{1}" /> とすると <InlineMath math="A \mathbf{1} = k \mathbf{1}" /> なので、<InlineMath math="k" /> は固有値である。<InlineMath math="\lambda_1" /> の固有ベクトルには正のもの <InlineMath math="x" /> がある。<InlineMath math="k \neq \lambda_1" /> なら、異なる固有値の固有ベクトルは直交するので <InlineMath math="x^T \mathbf{1} = 0" /> となるが、<InlineMath math="x" /> は正なので矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題の仮定をみたし、固有値がすべて計算できる例がペテルセングラフです。</p>

            <ContentBox type="example" title="Example 10.1-3 (ペテルセングラフのスペクトル)">
                <p>ペテルセングラフは、隣接する2頂点に共通の隣がなく、隣接しない2頂点の共通の隣はちょうど1つである。よって全成分 <InlineMath math="1" /> の行列を <InlineMath math="J" /> として、<InlineMath math="A^2 + A - 2I = J" /> が成り立つ。<InlineMath math="\mathbf{1}" /> に直交する固有ベクトルでは <InlineMath math="\theta^2 + \theta - 2 = 0" /> なので <InlineMath math="\theta = 1, -2" /> である。固有値 <InlineMath math="3, 1, -2" /> の重複度を <InlineMath math="1, a, b" /> とすると <InlineMath math="a + b = 9" />、トレースから <InlineMath math="3 + a - 2b = 0" /> より、<InlineMath math="a = 5" />、<InlineMath math="b = 4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 10.1-1" caption={<>ペテルセングラフの固有値。<InlineMath math="3" /> が1個、<InlineMath math="1" /> が5個、<InlineMath math="-2" /> が4個</>}>
                <FigA1rr />
            </Figure>

            <p className="leading-relaxed">スペクトルは強力な不変量ですが、グラフを完全には区別しません。</p>

            <ContentBox type="example" title="Example 10.1-4 (共スペクトルなグラフ)">
                <p>星 <InlineMath math="K_{1,4}" /> と、<InlineMath math="C_4" /> に孤立点を加えたグラフは、どちらもスペクトルが <InlineMath math="2, 0, 0, 0, -2" /> である。しかし前者は連結で後者は非連結なので、同型ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値には、グラフの中の歩き方を数える働きもあります。</p>

            <ContentBox type="remark" title="歩道の数との関係">
                <p><InlineMath math="A^k" /> の対角成分の和は、長さ <InlineMath math="k" /> の閉じた歩道の数です。トレースは固有値の和なので、この数は <InlineMath math="\lambda_1^k + \cdots + \lambda_n^k" /> に等しくなります。辺の本数や三角形の個数は、スペクトルから読み取れます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、もう一つの重要な行列を導入します。</p>

            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>隣接行列の固有値の集まりをスペクトルという</li>
                    <li>連結グラフの最大固有値は単純で、正の固有ベクトルを持つ</li>
                    <li><InlineMath math="k" /> 正則な連結グラフの最大固有値は <InlineMath math="k" /> である</li>
                    <li>同じスペクトルを持つ非同型なグラフがある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
