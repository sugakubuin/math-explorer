import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function HammingCodeConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§2.3 で、検査行列の列が互いに異なる非零ベクトルなら、最小距離は 3 以上になることを見ました。ハミング（Hamming）は、1950 年に、この列を、可能なすべての非零ベクトルにする、という大胆な符号を考えました。検査記号の個数 <InlineMath math="m" /> を決めると、列として使える非零ベクトルは <InlineMath math="2^m - 1" /> 個あるので、それを全部並べれば、長さが最大の、最小距離 3 の符号ができるはずです。</p>

            <p className="leading-relaxed">この節では、この符号（ハミング符号）を定め、パラメータが <InlineMath math="[2^m - 1, 2^m - 1 - m, 3]" /> であることを示します。さらに、ハミング符号が、§1.4 で調べた完全符号になることを示します。誤りが 1 個のとき、シンドロームを 2 進数として読むだけで、誤りの位置が決まる、という、驚くほど簡単な復号法も説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハミング符号</h2>

            <p className="leading-relaxed">列を並べる順番は、符号の本質には関係しませんが、第 <InlineMath math="j" /> 列を、整数 <InlineMath math="j" /> の 2 進表示にそろえておくと、あとで述べる復号が、特に簡単になります。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (2 元ハミング符号)">
                <p><InlineMath math="m \ge 2" /> とし、<InlineMath math="n = 2^m - 1" /> とする。検査行列 <InlineMath math="H" /> を、<InlineMath math="\mathbb{F}_2^m" /> の零でないベクトル <InlineMath math="2^m - 1" /> 個を、すべて 1 回ずつ列として並べた <InlineMath math="m \times n" /> 行列とする。この <InlineMath math="H" /> を検査行列とする符号を、<b>2 元ハミング符号（Hamming code）</b>といい、<InlineMath math="\mathrm{Ham}(m)" /> と書く。特に、第 <InlineMath math="j" /> 列を、整数 <InlineMath math="j" /> の 2 進表示（最下位ビットが第 1 行）にとったものを、標準形とよぶ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (m = 3 のハミング符号)">
                <p><InlineMath math="m = 3" /> の標準形の検査行列は、次のとおりである。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 0 & 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 & 1 & 1 & 1 \end{pmatrix}" />
                <p>生成行列は、次の 4 つの符号語を基底にとれる（第 3、5、6、7 成分が情報の位置）。</p>
                <BlockMath math="G = \begin{pmatrix} 1 & 1 & 1 & 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 & 0 & 0 & 1 \end{pmatrix}" />
                <p>各行が <InlineMath math="H x^T = 0" /> を満たすことは、直接確かめられる。たとえば第 1 行 <InlineMath math="1110000" /> は、<InlineMath math="H" /> の第 1、2、3 列 <InlineMath math="(1,0,0)^T, (0,1,0)^T, (1,1,0)^T" /> の和であり、成分ごとに <InlineMath math="1 + 0 + 1 = 0" />、<InlineMath math="0 + 1 + 1 = 0" />、<InlineMath math="0 + 0 + 0 = 0" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミング符号のパラメータを、検査行列の列の性質から求めます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (ハミング符号のパラメータ)">
                <p><InlineMath math="\mathrm{Ham}(m)" /> は、次のパラメータの線形符号である。</p>
                <BlockMath math="[\, 2^m - 1,\ 2^m - 1 - m,\ 3 \,]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H" /> には、単位ベクトル <InlineMath math="e_1, \ldots, e_m" /> が列として現れるので、階数は <InlineMath math="m" /> である。したがって、符号の次元は <InlineMath math="n - m = 2^m - 1 - m" /> である。</p>
                <p className="mt-2">列は互いに異なる非零ベクトルなので、Example 2.3-3 により <InlineMath math="d \ge 3" /> である。一方、<InlineMath math="m \ge 2" /> なので、列 <InlineMath math="e_1, e_2, e_1 + e_2" /> がともに <InlineMath math="H" /> の列に含まれ、和が <InlineMath math="e_1 + e_2 + (e_1 + e_2) = 0" /> で、一次従属である。よって <InlineMath math="d = 3" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いくつかの <InlineMath math="m" /> で、パラメータを書き出してみましょう。<InlineMath math="m = 2" /> は、最も小さい例で、繰り返し符号と一致します。</p>

            <ContentBox type="example" title="Example 2.5-2 (小さい m のハミング符号)">
                <p><InlineMath math="m = 4" /> では <InlineMath math="[15, 11, 3]" /> 符号で、符号化率は <InlineMath math="11/15" /> である。<InlineMath math="m = 3" /> では <InlineMath math="[7, 4, 3]" /> で、<InlineMath math="4/7" /> である。</p>
                <p className="mt-2"><InlineMath math="m = 2" /> では、検査行列 <InlineMath math="H = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}" /> で、<InlineMath math="[3, 1, 3]" /> 符号になる。この符号は <InlineMath math="\{000, 111\}" /> で、3 回繰り返し符号と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全符号性と復号</h2>

            <p className="leading-relaxed">ハミング符号は、あらゆる非零のシンドロームを使い切っています。つまり、1 個の誤りのシンドローム <InlineMath math="h_j" /> が、非零のシンドロームすべてを、ちょうど 1 回ずつ占めます。このことから、符号が、ハミング限界を達成することがわかります。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (ハミング符号は完全符号)">
                <p><InlineMath math="\mathrm{Ham}(m)" /> は、1 個の誤りを訂正する完全符号である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 2^m - 1" /> とすると、符号語の個数は <InlineMath math="M = 2^{n-m}" /> で、<InlineMath math="t = 1" /> の球の体積は <InlineMath math="V_2(n, 1) = 1 + n = 2^m" /> である。したがって次が成り立つ。</p>
                <BlockMath math="M \cdot V_2(n, 1) = 2^{n-m} \cdot 2^m = 2^n" />
                <p>最小距離は <InlineMath math="d = 3 = 2 \cdot 1 + 1" /> なので、Definition 1.4-2 により完全符号である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.4-5 で、「あれば完全符号になる」と述べた <InlineMath math="(7, 16, 3)" /> の 2 元符号が、実際に存在します。</p>

            <ContentBox type="example" title="Example 2.5-3 ([7, 4, 3] 符号と球の分割)">
                <p><InlineMath math="\mathrm{Ham}(3)" /> は <InlineMath math="16" /> 個の符号語をもつ。各符号語の周りの半径 1 の球は、<InlineMath math="1 + 7 = 8" /> 個の語を含む。球は互いに素なので、合わせて <InlineMath math="16 \times 8 = 128 = 2^7" /> 個の語になり、長さ 7 の 2 元語 128 個の全体を、ちょうど 16 個の球に分割する。</p>
            </ContentBox>

            <p className="leading-relaxed">ハミング符号の復号は、シンドローム復号の特別な場合ですが、標準形の検査行列では、表を引く必要さえありません。シンドロームの 3 ビットを、2 進数として読めば、それが誤りの位置です。</p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (ハミング符号の復号)">
                <p>標準形の <InlineMath math="\mathrm{Ham}(m)" /> で、符号語にちょうど 1 個の誤りが入った受信語 <InlineMath math="y" /> のシンドローム <InlineMath math="s(y) = (s_1, \ldots, s_m)^T" /> は、誤りの位置 <InlineMath math="j" /> の 2 進表示に等しい。</p>
                <BlockMath math="j = s_1 + 2 s_2 + 4 s_3 + \cdots + 2^{m-1} s_m" />
                <p>シンドロームが零なら、誤りがない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>誤りが位置 <InlineMath math="j" /> のただ 1 つで、誤りの語が <InlineMath math="e_j" /> のとき、Proposition 2.4-1 (2) により <InlineMath math="s(y) = H e_j^T" /> で、これは <InlineMath math="H" /> の第 <InlineMath math="j" /> 列である。標準形では、第 <InlineMath math="j" /> 列が <InlineMath math="j" /> の 2 進表示なので、命題の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法で、実際に受信語を復号してみましょう。先に述べた <InlineMath math="m = 3" /> の標準形の <InlineMath math="H" /> を使います。</p>

            <ContentBox type="example" title="Example 2.5-4 (ハミング符号の復号)">
                <p>受信語 <InlineMath math="y = 1011011" /> について、<InlineMath math="H" /> の各行との内積を計算する。第 1 行は 1、3、5、7 番目の成分 <InlineMath math="1, 1, 0, 1" /> の和で <InlineMath math="1" />、第 2 行は 2、3、6、7 番目の成分 <InlineMath math="0, 1, 1, 1" /> の和で <InlineMath math="1" />、第 3 行は 4、5、6、7 番目の成分 <InlineMath math="1, 0, 1, 1" /> の和で <InlineMath math="1" /> である。シンドロームは <InlineMath math="(1, 1, 1)" /> で、2 進数として <InlineMath math="1 + 2 + 4 = 7" /> なので、第 7 成分が誤りである。第 7 成分を反転して、<InlineMath math="1011010" /> に復号する。これは符号語である（第 1 行の内積が <InlineMath math="1 + 1 + 0 + 0 = 0" /> など、各行で確かめられる）。</p>
            </ContentBox>

            <p className="leading-relaxed">この復号は、ベン図で理解できます。3 つの円は、検査行列の 3 つの行に対応し、円の中に入る位置の成分の和が、その行のシンドロームです。誤りが 1 つなら、その位置を含む円の和だけが 1 になります。7 つの位置は、3 つの円の入り方（7 通り）に 1 対 1 に対応するので、シンドロームから、位置が決まります。</p>

            <Figure label="Figure 2.5-1" caption={<>[7, 4] ハミング符号のベン図。青の円は第 1 行（1、3、5、7 番目）、赤の円は第 2 行（2、3、6、7 番目）、橙の円は第 3 行（4、5、6、7 番目）に対応する。Example 2.5-4 では 3 つの円の和がすべて 1 なので、3 円の共通部分の 7 番目が誤りである。</>}>
                <Fig2_5_1 />
            </Figure>

            <ContentBox type="remark" title="拡大ハミング符号と q 元ハミング符号">
                <p>ハミング符号に、全体の偶奇を表す検査記号を 1 つ付け足して、長さ 8 の符号 <InlineMath math="[8, 4, 4]" /> を作ることができます。この拡大ハミング符号は、1 個の誤りを訂正しながら、2 個の誤りを検出できます。計算機のメモリの誤り訂正（SEC-DED、1 ビット訂正・2 ビット検出）に、この種の符号が使われています。</p>
                <p><InlineMath math="q" /> 元の場合には、<InlineMath math="\mathbb{F}_q^m" /> の零でないベクトルのうち、スカラー倍で重なるものは 1 本だけ選んで列にします。このとき、長さ <InlineMath math="(q^m - 1)/(q - 1)" />、次元 <InlineMath math="n - m" />、最小距離 3 の <InlineMath math="q" /> 元ハミング符号が得られ、これも完全符号になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、検査行列の列に、零でないベクトルをすべて並べた、ハミング符号を構成しました。最小距離 3 の符号として、符号化率が最も高く、完全符号であり、復号も簡単です。次の節では、符号に対して、その「双対」を考え、符号と双対の重みの分布を結びつけるマクウィリアムス恒等式を示します。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ハミング符号 <InlineMath math="\mathrm{Ham}(m)" /> は、検査行列の列が、零でないベクトルすべてである符号である（Definition 2.5-1）。</li>
                    <li>パラメータは <InlineMath math="[2^m - 1, 2^m - 1 - m, 3]" /> である（Theorem 2.5-1）。</li>
                    <li>1 個の誤りを訂正する完全符号である（Theorem 2.5-2）。</li>
                    <li>標準形では、シンドロームを 2 進数として読むと、誤りの位置になる（Proposition 2.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
