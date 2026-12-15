import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1ff } from '../figures/Figures';

export default function ChromaticPolynomial() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">「3色で塗れるか」という問いに加えて、「3色で何通りの塗り方があるか」と問うことができます。塗り方の数は、色の数 <InlineMath math="k" /> の関数になります。</p>

            <p className="leading-relaxed">この関数は、なんと多項式になります。彩色数は、この多項式が <InlineMath math="0" /> でなくなる最初の正の整数として読み取れます。</p>

            <p className="leading-relaxed">この節では、多項式になる理由を与える公式を証明し、いくつかのグラフで計算します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">彩色多項式の定義</h2>

            <p className="leading-relaxed">色の名前を区別して、彩色を数えます。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (彩色多項式)">
                <p>非負整数 <InlineMath math="k" /> に対し、<InlineMath math="G" /> の <InlineMath math="k" /> 彩色（色 <InlineMath math="1, \dots, k" /> への割り当て）の個数を <InlineMath math="P(G, k)" /> と書き、<b>彩色多項式</b>（chromatic polynomial）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-1 (完全グラフと木)">
                <p><InlineMath math="K_n" /> では、頂点を順に塗ると使える色が1つずつ減るので、次の値になる。</p>
                <BlockMath math="P(K_n, k) = k (k-1) \cdots (k - n + 1)" />
                <p className="mt-2"><InlineMath math="n" /> 頂点の木では、根から順に塗ると各頂点は親と違う <InlineMath math="k-1" /> 色が選べるので <InlineMath math="P(T, k) = k (k-1)^{n-1}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.5-1" caption={<>辺 <InlineMath math="e" /> を除くと <InlineMath math="u" /> と <InlineMath math="v" /> が同じ色でもよくなる。同じ色の場合は縮約に対応する</>}>
                <FigA1ff />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">削除と縮約の公式</h2>

            <p className="leading-relaxed">一般のグラフでは順に塗る方法が使えないので、辺を1本ずつ減らします。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (削除と縮約の公式)">
                <p><InlineMath math="G" /> の辺 <InlineMath math="e" /> について、次が成り立つ。ここで <InlineMath math="G / e" /> の多重辺は1本にまとめる。</p>
                <BlockMath math="P(G, k) = P(G - e, k) - P(G / e, k)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e = uv" /> とする。<InlineMath math="G - e" /> の <InlineMath math="k" /> 彩色を、<InlineMath math="c(u) \neq c(v)" /> のものと <InlineMath math="c(u) = c(v)" /> のものに分ける。前者は <InlineMath math="G" /> の <InlineMath math="k" /> 彩色にほかならない。後者は、<InlineMath math="u" /> と <InlineMath math="v" /> をまとめた頂点に共通の色を塗った <InlineMath math="G/e" /> の <InlineMath math="k" /> 彩色と一対一に対応する。よって <InlineMath math="P(G - e, k) = P(G, k) + P(G/e, k)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">辺の少ないグラフに帰着できるので、帰納法で次が分かります。<InlineMath math="P(G, k)" /> は <InlineMath math="k" /> の <InlineMath math="n" /> 次の多項式で、<InlineMath math="n" /> は頂点の個数です。辺のないグラフでは <InlineMath math="k^n" /> だからです。</p>

            <ContentBox type="example" title="Example 7.5-2 (4頂点の輪の彩色多項式)">
                <p><InlineMath math="C_4" /> の辺 <InlineMath math="e" /> を除くと道 <InlineMath math="P_4" />、縮約すると三角形になる。よって次の式を得る。</p>
                <BlockMath math="\begin{aligned} P(C_4, k) &= k (k-1)^3 \\ &\quad - k (k-1)(k-2) \\ &= k (k-1)(k^2 - 3k + 3) \end{aligned}" />
                <p className="mt-2"><InlineMath math="k = 2" /> では <InlineMath math="2" /> で、2色を交互に塗る2通りに一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">彩色数は、<InlineMath math="P(G, k) \gt 0" /> となる最小の正の整数 <InlineMath math="k" /> です。<InlineMath math="C_4" /> では <InlineMath math="P(C_4, 1) = 0" />、<InlineMath math="P(C_4, 2) = 2" /> なので、<InlineMath math="\chi = 2" /> と読み取れます。</p>

            <ContentBox type="remark" title="多項式の係数の情報">
                <p>彩色多項式の最高次の係数は <InlineMath math="1" />、次の係数は辺の本数の符号を変えたものです。また、係数の絶対値が先に増えて後で減る（単峰である）ことは長く予想されていましたが、2012年にホアが証明しました。</p>
            </ContentBox>

            <p className="leading-relaxed">彩色多項式は、バーコフが四色問題に取り組むために導入しました。平面グラフの多項式が、4で正の値をとることを示せれば、四色定理が得られるからです。その目的は達成されませんでしたが、多項式自体が研究の対象になりました。</p>

            <p className="leading-relaxed">削除と縮約の形の公式は、グラフ理論の多くの量で成り立ちます。全域木の個数も同じ形の漸化式をみたします。このような量を統一して扱う多項式として、タット多項式が知られています。</p>

            <p className="leading-relaxed">実際の計算では、辺を除く方向と加える方向の2通りが使えます。辺が少ないグラフは除いて木に、辺が多いグラフは加えて完全グラフに近づけると、計算が楽になります。</p>

            <p className="leading-relaxed">次の章では、端点を共有しない辺の組を選ぶ問題を調べます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="k" /> 色の彩色の個数は、<InlineMath math="k" /> の多項式になる</li>
                    <li><InlineMath math="P(G, k) = P(G - e, k) - P(G / e, k)" /> が成り立つ</li>
                    <li>彩色数は、多項式の値が正になる最小の正の整数である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
