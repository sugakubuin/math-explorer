import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeneratorMatrixAndSystematicCodes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形符号 <InlineMath math="C" /> は、<InlineMath math="k" /> 次元のベクトル空間なので、<InlineMath math="k" /> 個の基底ベクトルで、すべての符号語を一次結合として書き表せます。基底を行として縦に並べた行列を生成行列とよびます。生成行列を使うと、情報（<InlineMath math="k" /> 個の記号）から符号語（<InlineMath math="n" /> 個の記号）への符号化を、行列の積として計算できます。符号語を 1 つずつ表に書いておく必要はありません。</p>

            <p className="leading-relaxed">この節では、まず生成行列を定め、基底の取り方による自由度を調べます。次に、情報記号が符号語の先頭にそのまま現れる系統的符号を導入し、どの線形符号も、座標を並べ替えれば、系統的な形に直せることを、ガウスの消去法で示します。以下、ベクトルは行ベクトルで書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">生成行列</h2>

            <p className="leading-relaxed">情報 <InlineMath math="u = (u_1, \ldots, u_k) \in \mathbb{F}_q^k" /> を、基底 <InlineMath math="g_1, \ldots, g_k" /> の係数とみなして、符号語 <InlineMath math="u_1 g_1 + \cdots + u_k g_k" /> に対応させます。これは、行列 <InlineMath math="G" /> を右からかけることにあたります。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (生成行列)">
                <p><InlineMath math="[n, k]_q" /> 線形符号 <InlineMath math="C" /> の基底 <InlineMath math="g_1, \ldots, g_k" /> を、行として縦に並べた <InlineMath math="k \times n" /> 行列 <InlineMath math="G" /> を、<InlineMath math="C" /> の<b>生成行列（generator matrix）</b>という。情報 <InlineMath math="u \in \mathbb{F}_q^k" /> を符号語 <InlineMath math="uG \in C" /> に写す写像 <InlineMath math="u \mapsto uG" /> を、<b>符号化</b>とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (生成行列の例)">
                <p>(1) 3 回繰り返し符号の生成行列は、1 行だけの <InlineMath math="G = (1\ 1\ 1)" /> である。</p>
                <p className="mt-2">(2) 長さ 3 の偶数重み符号の生成行列は、次のものがとれる。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}" />
                <p className="mt-2">(3) Example 2.1-1 (3) の <InlineMath math="[5, 2, 3]" /> 符号の生成行列は、次のものがとれる。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 & 1 \end{pmatrix}" />
                <p>情報 <InlineMath math="(1, 1)" /> は、<InlineMath math="11100 + 00111 = 11011" /> に符号化される。</p>
            </ContentBox>

            <p className="leading-relaxed">基底の取り方は 1 通りではないので、生成行列も 1 つに決まりません。基底を取りかえることは、生成行列に、左から正則行列をかけることにあたります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (生成行列の自由度)">
                <p><InlineMath math="C" /> の任意の基底が、生成行列を与える。2 つの生成行列 <InlineMath math="G, G'" /> について、ある正則な <InlineMath math="k \times k" /> 行列 <InlineMath math="A" /> が存在して、<InlineMath math="G' = AG" /> が成り立つ。また、符号化 <InlineMath math="u \mapsto uG" /> は単射であり、その像は <InlineMath math="C" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>基底の定義から、最初の主張は明らかである。<InlineMath math="G'" /> の各行 <InlineMath math="g'_i" /> は <InlineMath math="C" /> の元なので、<InlineMath math="G" /> の行の一次結合 <InlineMath math="\displaystyle g'_i = \sum_j a_{ij} g_j" /> で書ける。係数を並べた行列を <InlineMath math="A = (a_{ij})" /> とすると、<InlineMath math="G' = AG" /> である。同様に、<InlineMath math="G = BG'" /> となる <InlineMath math="B" /> があり、<InlineMath math="G = BAG" /> である。<InlineMath math="G" /> の行は一次独立なので <InlineMath math="BA = I" /> であり、<InlineMath math="A" /> は正則である。</p>
                <p className="mt-2">符号化が単射であることは、<InlineMath math="uG = 0" /> ならば、基底の一次独立性から <InlineMath math="u = 0" /> となることによる。像は、基底の一次結合の全体なので、<InlineMath math="C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 2.2-1 (3) の生成行列を、行基本変形で別の形に書き換えて、同じ符号が得られることを見てみましょう。</p>

            <ContentBox type="example" title="Example 2.2-2 (行基本変形で生成行列を取りかえる)">
                <p>Example 2.2-1 (3) の生成行列 <InlineMath math="G" /> の第 1 行に、第 2 行を加えると、次の <InlineMath math="G'" /> が得られる。</p>
                <BlockMath math="G' = \begin{pmatrix} 1 & 1 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 & 1 \end{pmatrix}" />
                <p><InlineMath math="G' = AG" /> で <InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は正則である。<InlineMath math="G'" /> の行 <InlineMath math="11011, 00111" /> も一次独立で、同じ符号の基底である。情報 <InlineMath math="(1, 1)" /> は、<InlineMath math="G'" /> では <InlineMath math="11011 + 00111 = 11100" /> に符号化される。符号化の対応は変わるが、符号 <InlineMath math="C" /> は同じである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">系統的符号</h2>

            <p className="leading-relaxed">生成行列を選ぶ自由度を使って、符号語の先頭の <InlineMath math="k" /> 個の記号が、情報そのものになるようにできれば、都合がよいでしょう。復号のあと、符号語から情報を取り出すのが、先頭の <InlineMath math="k" /> 記号を読むだけで済むからです。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (系統的符号)">
                <p>生成行列が、<InlineMath math="k \times k" /> の単位行列 <InlineMath math="I_k" /> と、<InlineMath math="k \times (n - k)" /> 行列 <InlineMath math="P" /> を並べた形</p>
                <BlockMath math="G = [\, I_k \mid P \,]" />
                <p>であるとき、<InlineMath math="G" /> を<b>系統的生成行列（systematic generator matrix）</b>、その符号を<b>系統的符号</b>という。情報 <InlineMath math="u" /> の符号語は <InlineMath math="(u \mid uP)" /> となり、先頭の <InlineMath math="k" /> 個を<b>情報記号</b>、残りの <InlineMath math="n - k" /> 個を<b>検査記号（parity check symbols）</b>とよぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (系統的な [7, 4] 符号)">
                <p>次の <InlineMath math="P" /> で定まる系統的生成行列 <InlineMath math="G = [I_4 \mid P]" /> を考える。</p>
                <BlockMath math="P = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}" />
                <p>情報 <InlineMath math="u = (1, 0, 1, 1)" /> の検査記号は、<InlineMath math="P" /> の第 1、3、4 行の和 <InlineMath math="110 + 011 + 111 = 010" /> なので、符号語は <InlineMath math="1011010" /> である。先頭の 4 記号が、情報 <InlineMath math="1011" /> のままである。</p>
            </ContentBox>

            <p className="leading-relaxed">どんな線形符号も、座標の並びを入れ替えれば、系統的符号に直せることを示します。座標を並べ替えても、各語の重み、2 つの語の距離は変わらないので、最小距離は同じです。このような符号を、<b>同値な符号</b>とよびます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (系統的な形への変形)">
                <p>任意の線形符号 <InlineMath math="C" /> は、座標の並べ替えによって、系統的生成行列をもつ符号 <InlineMath math="C'" /> に写る。<InlineMath math="C'" /> の語の重みの分布は <InlineMath math="C" /> と同じで、最小距離も同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C" /> の生成行列 <InlineMath math="G" /> の階数は <InlineMath math="k" /> なので、一次独立な列が <InlineMath math="k" /> 本ある。それらの列を左に寄せるように座標を並べ替えた生成行列を <InlineMath math="G_1 = [A \mid B]" />（<InlineMath math="A" /> は <InlineMath math="k \times k" /> 行列）とすると、<InlineMath math="A" /> は一次独立な <InlineMath math="k" /> 本の列からなるので、正則である。</p>
                <p className="mt-2"><InlineMath math="A^{-1} G_1 = [I_k \mid A^{-1}B]" /> は、Proposition 2.2-1 により、並べ替えたあとの符号の生成行列であり、系統的である（実際には、ガウスの消去法で行基本変形をして得られる）。座標の並べ替えは、各語の非零成分の個数を変えないので、重みの分布も、最小距離も変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">行基本変形だけで系統的になる場合と、座標の入れ替えが必要な場合を、小さい例で見てみましょう。</p>

            <ContentBox type="example" title="Example 2.2-4 (標準形への変形)">
                <p>(1) 次の生成行列 <InlineMath math="G" /> は、第 1 行に第 2 行を加えるだけで、系統的になる。</p>
                <BlockMath math="\begin{aligned} G &= \begin{pmatrix} 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 1 \end{pmatrix} \\ &\to \begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 \end{pmatrix} \end{aligned}" />
                <p>右の行列は <InlineMath math="[I_2 \mid P]" /> で、<InlineMath math="P = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}" /> である。</p>
                <p className="mt-2">(2) 次の <InlineMath math="G'" /> は、第 1 列が零なので、座標の入れ替えが必要である。</p>
                <BlockMath math="G' = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{pmatrix}" />
                <p>第 2、3、1、4 列の順に並べ替えると <InlineMath math="\begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}" /> となり、第 1 行に第 2 行を加えて <InlineMath math="\begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \end{pmatrix}" /> を得る。並べ替える前の符号の零でない符号語は <InlineMath math="0110, 0011, 0101" /> で、並べ替えたあとは <InlineMath math="1100, 0101, 1001" /> である。どちらも重みは <InlineMath math="2, 2, 2" /> で、最小距離 2 は変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="生成行列と検査行列の使い分け">
                <p>生成行列は、符号語を「作る」ための行列で、情報から符号語を計算するのに向いています。次の節で導入する検査行列は、受信語が符号語であるかどうかを「調べる」ための行列で、復号に向いています。この 2 つは、互いに行き来できる関係にあり、系統的な形では、<InlineMath math="P" /> から簡単に一方が他方に直せます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、線形符号の符号化を、生成行列の積として定式化し、系統的符号への変形を示しました。次の節では、符号語であることを、連立 1 次方程式の解として特徴づける、検査行列を調べます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>生成行列 <InlineMath math="G" /> の行は基底で、符号化は <InlineMath math="u \mapsto uG" /> である（Definition 2.2-1）。</li>
                    <li>生成行列は、正則行列を左からかけて取りかえられる（Proposition 2.2-1）。</li>
                    <li>系統的生成行列 <InlineMath math="[I_k \mid P]" /> では、情報記号が符号語の先頭にそのまま現れる（Definition 2.2-2）。</li>
                    <li>任意の線形符号は、座標の並べ替えで系統的にできる（Theorem 2.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
