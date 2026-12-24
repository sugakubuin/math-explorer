import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PivotOperations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の単体法では、毎回、基底行列の逆行列 <InlineMath math="A_B^{-1}" /> を使って、基底表現と縮小費用係数を計算しました。しかし、基底が 1 本の列だけ入れ替わるたびに、逆行列を最初から計算し直すのは無駄です。実際には、入れ替えの前後で、逆行列はごく簡単な行列で結びつくので、その行列を使って更新できます。</p>

            <p className="leading-relaxed">この節では、まず、基底表現を 1 枚の表（単体表）にまとめ、基底の入れ替えが、線形代数学のガウス消去法（掃き出し法）と同じ行の操作に当たることを示します。次に、その操作を行列の積として書き、逆行列の更新公式を導きます。更新に必要な計算量が、逆行列を計算し直す場合より少ないことも確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体表とピボット演算</h2>

            <p className="leading-relaxed">基底 <InlineMath math="B" />（添字を並べた <InlineMath math="B = (b_1, \ldots, b_m)" />）に対して、Lemma 2.1-1 の 2 つの式に現れる量を、次の表にまとめます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (単体表)">
                <p>基底 <InlineMath math="B" /> に対し、<InlineMath math="m \times (n+1)" /> 行列 <InlineMath math="T(B) = A_B^{-1} [A \mid b]" /> と、次の行ベクトルの組を<b>単体表</b>（simplex tableau、シンプレックス・タブロー）という。</p>
                <BlockMath math="\bigl[ \bar{c}_1 \ \cdots \ \bar{c}_n \mid -c_B^{\top} A_B^{-1} b \bigr] = [c^{\top} \mid 0] - c_B^{\top} T(B)" />
                <p>ここで <InlineMath math="T(B)" /> の第 <InlineMath math="r" /> 行は、基底変数 <InlineMath math="x_{b_r}" /> の式に対応し、最後の列は基底変数の値 <InlineMath math="x_B = A_B^{-1} b" /> である。縮小費用係数の行の右端は、目的関数の値の符号を反転したものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (単体表の例)">
                <p>Example 2.1-1 の問題で、基底 <InlineMath math="B = (3, 4)" /> では、<InlineMath math="A_B = I" />、<InlineMath math="c_B = 0" /> なので、単体表は次のとおりである。</p>
                <BlockMath math="\begin{array}{cccc|c} 1 & 2 & 1 & 0 & 8 \\ 3 & 2 & 0 & 1 & 12 \\ \hline -3 & -4 & 0 & 0 & 0 \end{array}" />
                <p>上の 2 行が <InlineMath math="T(B)" />、最下行が縮小費用係数と、目的関数の値の符号を反転したものである。</p>
            </ContentBox>

            <p className="leading-relaxed">基底が入れ替わったあとの単体表は、前の単体表に行の基本変形を施したものになります。入基底変数の列が単位ベクトルになるように掃き出す操作を、ピボット演算といいます。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (ピボット演算)">
                <p>基底 <InlineMath math="B = (b_1, \ldots, b_m)" /> の単体表を <InlineMath math="T = T(B)" /> とし、入基底変数 <InlineMath math="j" />、出基底変数 <InlineMath math="b_r" /> を選ぶ。<InlineMath math="u = A_B^{-1} a_j" />（<InlineMath math="T" /> の第 <InlineMath math="j" /> 列）の <InlineMath math="u_r > 0" /> とする。このとき、新しい基底 <InlineMath math="B'" />（<InlineMath math="b_r" /> を <InlineMath math="j" /> に置き換えたもの）の単体表は、次の操作で得られる。</p>
                <p>(1) 第 <InlineMath math="r" /> 行（ピボット行）を <InlineMath math="u_r" /> で割る。</p>
                <p className="mt-2">(2) 第 <InlineMath math="i \ne r" /> 行から、新しい第 <InlineMath math="r" /> 行の <InlineMath math="u_i" /> 倍を引く。</p>
                <p className="mt-2">(3) 縮小費用係数の行から、新しい第 <InlineMath math="r" /> 行の <InlineMath math="\bar{c}_j" /> 倍を引く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_j = A_B u" /> なので、<InlineMath math="A_{B'}" /> は、<InlineMath math="A_B" /> の第 <InlineMath math="r" /> 列を <InlineMath math="a_j = A_B u" /> に置き換えたものであり、<InlineMath math="A_{B'} = A_B E" /> と書ける。ここで <InlineMath math="E" /> は、単位行列の第 <InlineMath math="r" /> 列を <InlineMath math="u" /> に置き換えた行列で、<InlineMath math="E = I + (u - e_r) e_r^{\top}" /> である。<InlineMath math="E" /> の逆行列は、次の式で与えられる。</p>
                <BlockMath math="E^{-1} = I - \frac{1}{u_r} (u - e_r) e_r^{\top}" />
                <p className="mt-2">実際、<InlineMath math="v = u - e_r" /> とおくと、<InlineMath math="e_r^{\top} v = u_r - 1" /> なので、次の計算で <InlineMath math="E E^{-1} = I" /> を確かめられる。</p>
                <BlockMath math="\begin{aligned} E E^{-1} &= I + v e_r^{\top} - \tfrac{1}{u_r} v e_r^{\top} - \tfrac{u_r - 1}{u_r} v e_r^{\top} \\ &= I \end{aligned}" />
                <p className="mt-2">したがって <InlineMath math="A_{B'}^{-1} = E^{-1} A_B^{-1}" /> で、<InlineMath math="T(B') = E^{-1} T" /> である。<InlineMath math="E^{-1} T" /> の第 <InlineMath math="i" /> 行は、<InlineMath math="i \ne r" /> のとき <InlineMath math="T_i - (u_i / u_r) T_r" />、<InlineMath math="i = r" /> のとき <InlineMath math="T_r - ((u_r - 1)/u_r) T_r = T_r / u_r" /> である。これが (1)、(2) である。</p>
                <p className="mt-2">(3) を示す。<InlineMath math="c_{B'} = c_B + (c_j - c_{b_r}) e_r" /> である。<InlineMath math="c_B^{\top} E^{-1} = c_B^{\top} - \frac{c_B^{\top} u - c_{b_r}}{u_r} e_r^{\top}" /> を使うと、次を得る。</p>
                <BlockMath math="c_{B'}^{\top} E^{-1} = c_B^{\top} - \frac{c_B^{\top} u - c_j}{u_r} e_r^{\top} = c_B^{\top} + \frac{\bar{c}_j}{u_r} e_r^{\top}" />
                <p className="mt-2">ここで <InlineMath math="\bar{c}_j = c_j - c_B^{\top} u" /> を使った。新しい縮小費用係数の行は <InlineMath math="[c^{\top} \mid 0] - c_{B'}^{\top} T(B')" /> で、これは、古い行から <InlineMath math="(\bar{c}_j / u_r) T_r" /> を引いたものに等しい。<InlineMath math="T_r / u_r" /> が新しい第 <InlineMath math="r" /> 行なので、(3) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この操作は、入基底変数の列を単位ベクトル <InlineMath math="e_r" /> にする、ガウス消去法の掃き出しそのものです。Example 2.1-2 と 2.1-3 の 2 回の反復を、単体表の操作として実行します。</p>

            <ContentBox type="example" title="Example 2.2-2 (単体表による 2 回の反復)">
                <p>Example 2.2-1 の表で、<InlineMath math="j = 2" /> を入れる。第 2 列は <InlineMath math="u = (2, 2)^{\top}" />、比率は <InlineMath math="8/2 = 4" />、<InlineMath math="12/2 = 6" /> で、ピボットは第 1 行の 2 である。第 1 行を 2 で割り、第 2 行から 1 倍を引き、最下行に 4 倍を足すと、次の表を得る。</p>
                <BlockMath math="\begin{array}{cccc|c} 1/2 & 1 & 1/2 & 0 & 4 \\ 2 & 0 & -1 & 1 & 4 \\ \hline -1 & 0 & 2 & 0 & 16 \end{array}" />
                <p>基底は <InlineMath math="(2, 4)" /> で、目的関数の値は <InlineMath math="-16" /> である。次に <InlineMath math="j = 1" /> を入れる。第 1 列は <InlineMath math="(1/2, 2)^{\top}" />、比率は <InlineMath math="4 / (1/2) = 8" />、<InlineMath math="4/2 = 2" /> で、ピボットは第 2 行の 2 である。第 2 行を 2 で割り、第 1 行から新しい第 2 行の <InlineMath math="1/2" /> 倍を引き、最下行に新しい第 2 行を足すと、次の表を得る。</p>
                <BlockMath math="\begin{array}{cccc|c} 0 & 1 & 3/4 & -1/4 & 3 \\ 1 & 0 & -1/2 & 1/2 & 2 \\ \hline 0 & 0 & 3/2 & 1/2 & 18 \end{array}" />
                <p>基底は <InlineMath math="(2, 1)" />、<InlineMath math="x_2 = 3" />、<InlineMath math="x_1 = 2" /> で、最下行の縮小費用係数 <InlineMath math="3/2, 1/2" /> は、Example 2.1-3 の値と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底行列の逆行列の更新</h2>

            <p className="leading-relaxed">単体表を実際に保持する代わりに、基底行列の逆行列 <InlineMath math="A_B^{-1}" /> だけを保持する実装（改訂単体法）もあります。このとき必要になるのが、Proposition 2.2-1 の証明で得た関係を、逆行列の更新公式として書いたものです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (基底行列の逆行列の更新公式)">
                <p>基底 <InlineMath math="B" /> の第 <InlineMath math="r" /> 番目の列を <InlineMath math="a_j" /> に置き換えた基底を <InlineMath math="B'" /> とし、<InlineMath math="u = A_B^{-1} a_j" />（<InlineMath math="u_r \ne 0" />）とする。このとき <InlineMath math="A_{B'}" /> は正則で、次が成り立つ。</p>
                <BlockMath math="A_{B'}^{-1} = \Bigl( I - \frac{1}{u_r} (u - e_r) e_r^{\top} \Bigr) A_B^{-1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_{B'} = A_B E" />、<InlineMath math="E = I + (u - e_r) e_r^{\top}" /> である。<InlineMath math="E" /> の第 <InlineMath math="r" /> 列以外は単位ベクトルで、<InlineMath math="\det E = u_r \ne 0" /> なので <InlineMath math="E" /> は正則である。Proposition 2.2-1 の証明で、<InlineMath math="E E^{-1} = I" /> を確かめた式から <InlineMath math="E^{-1}" /> は上の形で、<InlineMath math="A_{B'}^{-1} = E^{-1} A_B^{-1}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">更新公式を、Example 2.2-2 の 2 回目の反復で確かめます。</p>

            <ContentBox type="example" title="Example 2.2-3 (更新公式の確認)">
                <p><InlineMath math="B = (2, 4)" />、<InlineMath math="A_B^{-1} = \begin{pmatrix} 1/2 & 0 \\ -1 & 1 \end{pmatrix}" />、<InlineMath math="j = 1" />、<InlineMath math="u = (1/2, 2)^{\top}" />、<InlineMath math="r = 2" /> とする。<InlineMath math="E^{-1}" /> の第 2 列は <InlineMath math="e_2 - \frac{1}{2}(u - e_2) = (-1/4, 1/2)^{\top}" /> で、第 1 列は <InlineMath math="e_1" /> なので、次を得る。</p>
                <BlockMath math="A_{B'}^{-1} = \begin{pmatrix} 1 & -1/4 \\ 0 & 1/2 \end{pmatrix} \begin{pmatrix} 1/2 & 0 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 3/4 & -1/4 \\ -1/2 & 1/2 \end{pmatrix}" />
                <p>これは、<InlineMath math="B' = (2, 1)" /> の <InlineMath math="A_{B'} = \begin{pmatrix} 2 & 1 \\ 2 & 3 \end{pmatrix}" /> の逆行列（行列式 4）と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この更新公式が、計算量の面でどれだけ有利かを考えます。</p>

            <ContentBox type="remark" title="計算量の比較">
                <p>逆行列を一から計算するには、<InlineMath math="m \times m" /> 行列のガウス消去で、およそ <InlineMath math="m^3" /> 回の演算が必要です。更新公式を使うと、<InlineMath math="E^{-1} A_B^{-1}" /> の計算は、<InlineMath math="E^{-1}" /> が単位行列とほぼ同じ形なので、およそ <InlineMath math="m^2" /> 回の演算で済みます。この節約が、単体法を大規模な問題に使える理由の 1 つです。実際の実装では、逆行列そのものではなく、LU 分解などの因数分解を更新する方法がよく使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">反復の計算が効率よくできるようになりました。次の節では、いつ止まるか（最適性の判定）と、無限に回り続けないか（サイクルの防止）という、単体法の正当性を調べます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単体表は、基底表現と縮小費用係数を 1 枚の表にまとめたものである。</li>
                    <li>基底の入れ替えは、ピボット行を <InlineMath math="u_r" /> で割り、他の行から掃き出す行基本変形で実行できる。</li>
                    <li>基底行列の逆行列は、<InlineMath math="E^{-1} = I - (u - e_r) e_r^{\top} / u_r" /> を左からかけて更新でき、計算量は <InlineMath math="m^3" /> から <InlineMath math="m^2" /> に減る。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
