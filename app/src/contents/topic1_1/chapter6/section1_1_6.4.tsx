import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function Diagonalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列の対角化（diagonalization）は、複雑な行列を扱いやすい「対角行列」に変形する操作です。
                行列のべき乗 <InlineMath math="A^k" /> の計算や、連立微分方程式の解法などに絶大な威力を発揮します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 対角化の定義
            ────────────────────────────── */}
            <p className="leading-relaxed">これまでに求めた固有値と固有ベクトルを組み合わせると、行列そのものを単純な形に書き直せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化とは</h2>

            {/* Definition 6.4-1 */}
            <p className="leading-relaxed">対角行列は、各座標を別々に何倍かするだけの、最も単純な行列でした。固有ベクトルを座標の軸に選び直せば、一般の行列もこの形に見えるはずです。この座標の取り替えを、正則行列 <InlineMath math="P" /> を使って表します。</p>

            <ContentBox type="definition" title="Definition 6.4-1 （対角化）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> に対して、ある正則行列 <InlineMath math="P" /> と対角行列 <InlineMath math="D" /> が存在して
                </p>
                <BlockMath math="P^{-1}AP = D" />
                <p>
                    となるとき、<InlineMath math="A" /> は<strong>対角化可能</strong>（diagonalizable）であるという。
                    このような <InlineMath math="P" /> を求めて <InlineMath math="A" /> を <InlineMath math="D" /> に変形することを、<InlineMath math="A" /> の<strong>対角化</strong>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 （対角化の確認）">
                <p>
                    <InlineMath math="A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}" />、<InlineMath math="P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> とする。
                    <InlineMath math="\det P = 1 \neq 0" /> なので <InlineMath math="P" /> は正則で、<InlineMath math="P^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}" /> である。
                    計算すると
                </p>
                <BlockMath math="
                    \begin{aligned}
                    AP &= \begin{pmatrix} 1 & 3 \\ 0 & 3 \end{pmatrix}, \\
                    P^{-1}AP &= \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    となり、<InlineMath math="A" /> は対角化可能である。
                    なお、対角行列 <InlineMath math="D" /> は <InlineMath math="P = I" /> とすれば <InlineMath math="I^{-1}DI = D" /> なので、それ自身が対角化可能である。
                </p>
            </ContentBox>

            <p className="mt-4">
                すべての行列が対角化できるわけではありません。
                上の例の <InlineMath math="P" /> がどこから来たのかも含めて、対角化できる条件と具体的な手順を次に調べます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 対角化の手順
            ────────────────────────────── */}
            <p className="leading-relaxed">対角化できるかどうかを決めるのは、一次独立な固有ベクトルが次数の本数だけ集まるかどうかです。その場合の具体的な手順を見ます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化の手順</h2>

            <p>
                以下では、<InlineMath math="n" /> 本の列ベクトル <InlineMath math="\mathbf{p}_1, \dots, \mathbf{p}_n" /> を左から順に並べてできる <InlineMath math="n \times n" /> 行列を <InlineMath math="[\mathbf{p}_1, \dots, \mathbf{p}_n]" /> と書きます。
                行列の積の定義から、<InlineMath math="A[\mathbf{p}_1, \dots, \mathbf{p}_n] = [A\mathbf{p}_1, \dots, A\mathbf{p}_n]" /> が成り立ちます（積の第 <InlineMath math="j" /> 列は、<InlineMath math="A" /> と右の行列の第 <InlineMath math="j" /> 列との積だからです）。
                対角化を行うための行列 <InlineMath math="P" /> と <InlineMath math="D" /> は、固有値と固有ベクトルを使って構成できます。
            </p>

            {/* Theorem 6.4-1 */}
            <ContentBox type="theorem" title="Theorem 6.4-1 （対角化可能の条件と対角化の方法）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> が対角化可能であるための必要十分条件は、
                    <InlineMath math="A" /> が <InlineMath math="n" /> 本の一次独立な固有ベクトルを持つことである。
                </p>
                <p className="mt-2">
                    さらに、一次独立な固有ベクトル <InlineMath math="\mathbf{p}_1, \dots, \mathbf{p}_n" /> の固有値をそれぞれ <InlineMath math="\lambda_1, \dots, \lambda_n" /> とし、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    P &= [\mathbf{p}_1, \dots, \mathbf{p}_n], \\
                    D &= \begin{pmatrix} \lambda_1 & & 0 \\ & \ddots & \\ 0 & & \lambda_n \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    とおくと、<InlineMath math="P" /> は正則であり、次が成り立つ。
                </p>
                <BlockMath math="P^{-1}AP = D" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    まず準備として、<InlineMath math="n" /> 本の列ベクトルを並べた行列 <InlineMath math="P = [\mathbf{p}_1, \dots, \mathbf{p}_n]" /> について、
                    「<InlineMath math="\mathbf{p}_1, \dots, \mathbf{p}_n" /> が一次独立 <InlineMath math="\iff" /> <InlineMath math="P" /> が正則」を示す。
                    <InlineMath math="\mathbf{c} = {}^t(c_1, \dots, c_n)" /> とすると <InlineMath math="P\mathbf{c} = c_1\mathbf{p}_1 + \dots + c_n\mathbf{p}_n" /> なので、
                    一次独立であることは、同次方程式 <InlineMath math="P\mathbf{c} = \mathbf{0}" /> の解が <InlineMath math="\mathbf{c} = \mathbf{0}" /> だけであることと同じである。
                    Theorem 3.4-1 より、これは <InlineMath math="\mathrm{rank}(P) = n" />、すなわち <InlineMath math="P" /> の簡約行階段形が <InlineMath math="I" /> であることと同値である。
                    Proposition 5.3-1 より、これは <InlineMath math="P" /> が正則であることと同値である。
                </p>
                <p>
                    次に、列ごとに積を計算すると
                </p>
                <BlockMath math="
                    \begin{aligned}
                    AP &= [A\mathbf{p}_1, \dots, A\mathbf{p}_n], \\
                    PD &= [\lambda_1\mathbf{p}_1, \dots, \lambda_n\mathbf{p}_n]
                    \end{aligned}
                " />
                <p>
                    である（<InlineMath math="PD" /> の第 <InlineMath math="j" /> 列は、<InlineMath math="P" /> と <InlineMath math="D" /> の第 <InlineMath math="j" /> 列 <InlineMath math="\lambda_j \mathbf{e}_j" /> との積 <InlineMath math="\lambda_j \mathbf{p}_j" /> である）。
                    よって、<InlineMath math="AP = PD" /> は「すべての <InlineMath math="j" /> について <InlineMath math="A\mathbf{p}_j = \lambda_j\mathbf{p}_j" />」と同値である。
                </p>
                <p>
                    （十分性と後半）<InlineMath math="\mathbf{p}_j" /> が固有値 <InlineMath math="\lambda_j" /> の固有ベクトルで一次独立なら、準備より <InlineMath math="P" /> は正則で、上より <InlineMath math="AP = PD" /> である。
                    左から <InlineMath math="P^{-1}" /> を掛けて <InlineMath math="P^{-1}AP = D" /> を得る。
                </p>
                <p>
                    （必要性）<InlineMath math="P^{-1}AP = D" /> となる正則行列 <InlineMath math="P" /> と対角行列 <InlineMath math="D" /> があるとする。
                    左から <InlineMath math="P" /> を掛けると <InlineMath math="AP = PD" /> なので、<InlineMath math="P" /> の第 <InlineMath math="j" /> 列 <InlineMath math="\mathbf{p}_j" /> と <InlineMath math="D" /> の第 <InlineMath math="j" /> 対角成分 <InlineMath math="\lambda_j" /> について <InlineMath math="A\mathbf{p}_j = \lambda_j\mathbf{p}_j" /> が成り立つ。
                    準備より <InlineMath math="\mathbf{p}_1, \dots, \mathbf{p}_n" /> は一次独立なので、どれも <InlineMath math="\mathbf{0}" /> ではない（<InlineMath math="\mathbf{0}" /> を含むと、その係数だけ <InlineMath math="1" /> にした一次関係ができる）。
                    よって各 <InlineMath math="\mathbf{p}_j" /> は固有ベクトルであり、<InlineMath math="A" /> は <InlineMath math="n" /> 本の一次独立な固有ベクトルを持つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            {/* Example 6.4-2 */}
            <p className="leading-relaxed">証明の中の式 <InlineMath math="AP = PD" /> は、各列ごとに見ると固有ベクトルの定義式そのものです。<InlineMath math="P" /> の列に並べる固有ベクトルの順序と、<InlineMath math="D" /> の対角線に並べる固有値の順序は、対応させなければなりません。</p>

            <ContentBox type="example" title="Example 6.4-2">
                <p>
                    Example 6.2-1, 6.3-1 の行列 <InlineMath math="A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}" /> を対角化せよ。
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>
                    これまでの計算結果より、
                    固有値 <InlineMath math="\lambda_1 = 2" /> に対する固有ベクトル <InlineMath math="\mathbf{p}_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}" />、
                    固有値 <InlineMath math="\lambda_2 = 5" /> に対する固有ベクトル <InlineMath math="\mathbf{p}_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}" /> が得られている。
                </p>
                <p>
                    これらを並べて行列 <InlineMath math="P" /> を作る。
                </p>
                <BlockMath math="P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}" />
                <p>
                    <InlineMath math="\det P = 1 - (-2) = 3 \neq 0" /> なので <InlineMath math="P" /> は正則であり、<InlineMath math="\mathbf{p}_1, \mathbf{p}_2" /> は一次独立である。
                    逆行列を求めると（Theorem 5.2-1）、
                </p>
                <BlockMath math="P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}" />
                <p>
                    これを用いて <InlineMath math="P^{-1}AP" /> を計算すると、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    AP &= \begin{pmatrix} 2 & 5 \\ -4 & 5 \end{pmatrix}, \\
                    P^{-1}AP
                    &= \frac{1}{3} \begin{pmatrix} 6 & 0 \\ 0 & 15 \end{pmatrix} \\
                    &= \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    となり、対角成分に固有値 <InlineMath math="2, 5" /> が並ぶ対角行列になることが確認できる。
                </p>
            </ContentBox>

            {/* ──────────────────────────────
                 対角化の応用：行列のk乗
            ────────────────────────────── */}
            <p className="leading-relaxed">対角化ができると、もとの行列についての計算を、対角行列についての計算に置き換えられます。その代表例がべき乗です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化の応用：行列の <InlineMath math="k" /> 乗</h2>

            <p>
                対角化の最大のメリットは、行列のべき乗 <InlineMath math="A^k" />（<InlineMath math="k" /> は正の整数）の計算が簡単になることです。
                <InlineMath math="P^{-1}AP = D" /> ならば、左から <InlineMath math="P" />、右から <InlineMath math="P^{-1}" /> を掛けて <InlineMath math="A = PDP^{-1}" /> です。
                積の結合法則（Theorem 2.2-1）から、間の <InlineMath math="P^{-1}P = I" /> が次々に消えて、
            </p>
            <BlockMath math="
                \begin{aligned}
                A^k &= (PDP^{-1})(PDP^{-1})\cdots(PDP^{-1}) \\
                &= PD^k P^{-1}
                \end{aligned}
            " />
            <p>
                となります。対角行列 <InlineMath math="D" /> の <InlineMath math="k" /> 乗は対角成分を <InlineMath math="k" /> 乗するだけなので、計算が非常に楽になります。
            </p>

            {/* Example 6.4-3 */}
            <ContentBox type="example" title="Example 6.4-3 （行列の k 乗）">
                <p>
                    Example 6.4-2 の行列 <InlineMath math="A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}" /> について、<InlineMath math="A^k" /> を求めよ。
                </p>
                <p className="font-bold mt-4">解．</p>
                <p>
                    Example 6.4-2 より <InlineMath math="P^{-1}AP = D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}" /> であり、
                    <InlineMath math="P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}" />、<InlineMath math="P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}" /> であった。
                    よって
                </p>
                <BlockMath math="
                    \begin{aligned}
                    A^k &= P D^k P^{-1} \\
                    &= \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} 2^k & 0 \\ 0 & 5^k \end{pmatrix} \cdot \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    これを計算する。まず後ろの2つを掛けると、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    D^k P^{-1} &= \frac{1}{3} \begin{pmatrix} 2^k & 0 \\ 0 & 5^k \end{pmatrix} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix} \\
                    &= \frac{1}{3} \begin{pmatrix} 2^k & -2^k \\ 2 \cdot 5^k & 5^k \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    これに左から <InlineMath math="P" /> を掛けて、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    A^k &= \frac{1}{3} \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix} \begin{pmatrix} 2^k & -2^k \\ 2 \cdot 5^k & 5^k \end{pmatrix} \\
                    &= \frac{1}{3} \begin{pmatrix} 2^k + 2 \cdot 5^k & -2^k + 5^k \\ -2^{k+1} + 2 \cdot 5^k & 2^{k+1} + 5^k \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    <InlineMath math="k = 1" /> とすると <InlineMath math="\frac{1}{3}\begin{pmatrix} 12 & 3 \\ 6 & 9 \end{pmatrix} = A" /> となり、結果が正しいことを確かめられる。
                </p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの例はすべて対角化できました。最後に、Theorem 6.4-1 の条件が満たされず、対角化できない行列の例を見ておきます。</p>

            <ContentBox type="remark" title="対角化できない行列">
                <p>
                    <InlineMath math="J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> を考えます。
                    特性方程式は <InlineMath math="(1 - \lambda)^2 = 0" /> なので、固有値は <InlineMath math="1" />（重解）だけです。
                    <InlineMath math="(J - I)\mathbf{x} = \mathbf{0}" /> は <InlineMath math="y = 0" /> となるので、固有ベクトルは <InlineMath math="c\,{}^t(1, 0)" />（<InlineMath math="c \neq 0" />）だけです。
                    これらはどの2本をとっても一方が他方の定数倍なので、一次独立な固有ベクトルは1本しか取れません。
                    よって Theorem 6.4-1 より、<InlineMath math="J" /> は対角化できません。Example 6.3-2 の行列 <InlineMath math="B" /> も同じ理由で対角化できません。
                </p>
                <p className="mt-2">
                    このように、特性方程式が重解を持ち、その固有値に対する一次独立な固有ベクトルの本数が重解の重複度より少ないと、対角化に必要な本数の固有ベクトルが集まりません。
                    固有値 <InlineMath math="\lambda" /> の固有ベクトルに <InlineMath math="\mathbf{0}" /> を加えた集合を<b>固有空間</b>といい、その一次独立なベクトルの最大本数（次元）を<b>幾何学的重複度</b>、重解としての重複度を<b>代数的重複度</b>といいます。
                    幾何学的重複度が代数的重複度を超えないことなどの証明は、線形代数学IIで扱います。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">対角化は、行列の計算を数の計算に帰着させる手法でした。固有ベクトルが足りない行列は対角化できませんが、その場合にも近い形へ変形する方法があり、線形代数学IIでジョルダン標準形として学びます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則行列 <InlineMath math="P" /> により <InlineMath math="P^{-1}AP = D" />（対角行列）に変形することを対角化という。</li>
                    <li>対角化可能であることは、一次独立な固有ベクトルが <InlineMath math="n" /> 本あることと同値である。</li>
                    <li>変換行列 <InlineMath math="P" /> は固有ベクトルを並べたもの、<InlineMath math="D" /> は対応する固有値を並べたものである。</li>
                    <li>対角化により、行列の計算（特にべき乗 <InlineMath math="A^k = PD^kP^{-1}" />）が非常に簡単になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
