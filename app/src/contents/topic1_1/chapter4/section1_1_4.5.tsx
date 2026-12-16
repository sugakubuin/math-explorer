import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function DeterminantProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列式には、計算を劇的に簡単にするいくつかの重要な性質があります。
                これらの性質（特に多重線形性と交代性）は行列式の定義そのものとも言える重要な要素です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 行列式の性質
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">行列式の基本的な性質</h2>

            {/* Theorem 4.5-1 */}
            <p className="leading-relaxed">行列式を定義どおりに計算すると、手間がかかります。行や列に対する操作で値がどう変わるかを知っていれば、値を追跡しながら行列を簡単な形へ直せます。最初に、行と列が対等であることを保証する定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 （転置行列の行列式）">
                <p>
                    正方行列を転置しても、行列式の値は変わらない。
                </p>
                <BlockMath math="\det({}^t A) = \det(A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Theorem 4.4-1 より、行列式は置換の和 <InlineMath math="D" /> に等しい。Proposition 4.4-1 より <InlineMath math="D({}^t A) = D(A)" /> なので、<InlineMath math="\det({}^t A) = \det(A)" /> である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-8">
                転置すると行と列が入れ替わるので、この定理により、以下で述べる「行」に関する性質はすべて「列」に関しても成り立ちます。
                次に、行列式が持つ最も基本的な性質である「多重線形性」と「交代性」について見ていきましょう。
                少し難しそうな言葉ですが、計算上は「定数を外に出せる」「行を分解できる」「入れ替えると符号が変わる」という直感的な操作に対応します。
            </p>

            {/* Theorem 4.5-2 */}
            <ContentBox type="theorem" title="Theorem 4.5-2 （多重線形性と交代性）">
                <p><InlineMath math="n" /> 次の正方行列の行列式は、行に関して次の性質を持つ。列についても同様である。</p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                    <li>
                        <strong>定数倍</strong>: ある1つの行を <InlineMath math="c" /> 倍すると、行列式も <InlineMath math="c" /> 倍になる。
                    </li>
                    <li>
                        <strong>和の分解</strong>: ある1つの行が2つの行ベクトルの和 <InlineMath math="\mathbf{u} + \mathbf{v}" /> のとき、行列式は、その行を <InlineMath math="\mathbf{u}" /> にした行列式と <InlineMath math="\mathbf{v}" /> にした行列式の和になる（他の行は共通）。
                    </li>
                    <li>
                        <strong>交代性</strong>: 2つの行を入れ替えると、行列式の符号は反転する。
                    </li>
                </ol>
                <p className="mt-2">たとえば <InlineMath math="2 \times 2" /> 行列では、それぞれ次のようになる。</p>
                <BlockMath math="\begin{vmatrix} c a_1 & c a_2 \\ b_1 & b_2 \end{vmatrix} = c \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}" />
                <BlockMath math="\begin{aligned} &\begin{vmatrix} a_1+a'_1 & a_2+a'_2 \\ b_1 & b_2 \end{vmatrix} \\ &\quad = \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix} + \begin{vmatrix} a'_1 & a'_2 \\ b_1 & b_2 \end{vmatrix} \end{aligned}" />
                <BlockMath math="\begin{vmatrix} a & b \\ c & d \end{vmatrix} = - \begin{vmatrix} c & d \\ a & b \end{vmatrix}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    Theorem 4.4-1 より、行列式を置換の和で表す。
                </p>
                <BlockMath math="\det(A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{1\sigma(1)} \cdots a_{n\sigma(n)}" />
                <p>
                    1, 2. 各項 <InlineMath math="a_{1\sigma(1)} \cdots a_{n\sigma(n)}" /> は、第 <InlineMath math="i" /> 行の成分をちょうど1つ（<InlineMath math="a_{i\sigma(i)}" />）含む。
                    第 <InlineMath math="i" /> 行を <InlineMath math="c" /> 倍すると各項が <InlineMath math="c" /> 倍になり、第 <InlineMath math="i" /> 行が <InlineMath math="\mathbf{u} + \mathbf{v}" /> なら各項は <InlineMath math="u_{\sigma(i)}" /> を含む項と <InlineMath math="v_{\sigma(i)}" /> を含む項の和に分かれる。
                    これを <InlineMath math="\sigma" /> について足せば 1、2 を得る。
                </p>
                <p>
                    3. 第 <InlineMath math="p" /> 行と第 <InlineMath math="q" /> 行を入れ替えた行列を <InlineMath math="A'" /> とし、互換 <InlineMath math="\tau = (p\; q)" /> を使うと <InlineMath math="a'_{ij} = a_{\tau(i) j}" /> である。
                    積の順序を並べ替えると <InlineMath math="a'_{1\sigma(1)} \cdots a'_{n\sigma(n)} = a_{1, \sigma\tau(1)} \cdots a_{n, \sigma\tau(n)}" /> となる（第 <InlineMath math="p" /> 因子と第 <InlineMath math="q" /> 因子が入れ替わるだけである）。
                    <InlineMath math="\rho = \sigma \circ \tau" /> とおくと、<InlineMath math="\sigma" /> が <InlineMath math="S_n" /> 全体を動くとき <InlineMath math="\rho" /> も全体を動き、Lemma 4.4-1 より <InlineMath math="\mathrm{sgn}(\sigma) = -\mathrm{sgn}(\rho)" /> である。よって
                </p>
                <BlockMath math="\det(A') = -\sum_{\rho \in S_n} \mathrm{sgn}(\rho)\, a_{1\rho(1)} \cdots a_{n\rho(n)} = -\det(A)." />
                <p>列についての主張は、Theorem 4.5-1 により転置行列の行についての主張に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="mt-4">
                この定理から、行列式の計算で何度も使う3つの性質がすぐに導けます。特に2番目は、行基本変形のうち第3種の操作で行列式が変わらないことを述べています。
            </p>

            <ContentBox type="proposition" title="Proposition 4.5-1 （行列式が 0 になる場合と変わらない操作）">
                <p><InlineMath math="A" /> を正方行列とする。</p>
                <p>(1) <InlineMath math="A" /> の2つの行が等しければ、次が成り立つ。</p>
                <BlockMath math="\det(A) = 0" />
                <p>(2) <InlineMath math="A" /> のある行に、別の行の定数倍を加えても、行列式の値は変わらない。</p>
                <p>(3) <InlineMath math="A" /> のある行がすべて <InlineMath math="0" /> ならば、<InlineMath math="\det(A) = 0" /> である。</p>
                <p>列についても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    (1) 等しい2つの行を入れ替えても行列は変わらないが、Theorem 4.5-2 の 3 より行列式の符号は反転する。よって <InlineMath math="\det(A) = -\det(A)" /> であり、<InlineMath math="\det(A) = 0" /> である。
                </p>
                <p>
                    (2) 第 <InlineMath math="i" /> 行 <InlineMath math="\mathbf{a}_i" /> を <InlineMath math="\mathbf{a}_i + c\mathbf{a}_k" />（<InlineMath math="k \neq i" />）に変えた行列の行列式は、Theorem 4.5-2 の 1、2 より、
                    <InlineMath math="\det(A)" /> と「第 <InlineMath math="i" /> 行を <InlineMath math="\mathbf{a}_k" /> にした行列の行列式の <InlineMath math="c" /> 倍」の和である。
                    後者の行列は第 <InlineMath math="i" /> 行と第 <InlineMath math="k" /> 行が等しいので、(1) より行列式は <InlineMath math="0" /> である。
                </p>
                <p>
                    (3) その行は <InlineMath math="0" /> 倍した行とみなせるので、Theorem 4.5-2 の 1 で <InlineMath math="c = 0" /> とすれば <InlineMath math="\det(A) = 0 \cdot \det(A) = 0" /> である。
                </p>
                <p>列についての主張は、Theorem 4.5-1 により行の場合に帰着する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(2)・(3) から、§4.2 で見た「行どうしが一次従属なら行列式は <InlineMath math="0" />」も説明できます。たとえば第3行が第1行と第2行の一次結合なら、(2) を使って第3行から第1行・第2行の定数倍を引くと第3行がすべて <InlineMath math="0" /> になり、(3) より値は <InlineMath math="0" /> です。(2) の操作で成分を <InlineMath math="0" /> にしていくのが、行列式の計算の基本方針です。</p>

            {/* ──────────────────────────────
                 対角行列・三角行列
            ────────────────────────────── */}
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角行列・三角行列</h2>

            <p>
                行列式の計算において、目指すべき「ゴール」とも言えるのが対角行列や三角行列です。
                これらの行列の行列式は計算が非常に簡単だからです。対角行列は Definition 2.4-3 で定義しましたが、ここでは片側だけが <InlineMath math="0" /> の行列もあわせて扱います。
            </p>

            {/* Definition 4.5-1 */}
            <ContentBox type="definition" title="Definition 4.5-1 （対角行列・三角行列）">
                <p>正方行列 <InlineMath math="A = [a_{ij}]" /> について、次のように呼ぶ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        <strong>対角行列</strong> (diagonal matrix): 対角成分以外の成分がすべて <InlineMath math="0" /> である行列（Definition 2.4-3）。
                    </li>
                    <li>
                        <strong>上三角行列</strong> (upper triangular matrix): 対角成分より下の成分がすべて <InlineMath math="0" />、すなわち <InlineMath math="i > j" /> ならば <InlineMath math="a_{ij} = 0" /> である行列。
                    </li>
                    <li>
                        <strong>下三角行列</strong> (lower triangular matrix): 対角成分より上の成分がすべて <InlineMath math="0" />、すなわち <InlineMath math="i < j" /> ならば <InlineMath math="a_{ij} = 0" /> である行列。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 （三角行列）">
                <BlockMath math="U = \begin{pmatrix} 2 & 1 & 5 \\ 0 & 3 & -1 \\ 0 & 0 & 4 \end{pmatrix}, \qquad L = \begin{pmatrix} 1 & 0 & 0 \\ 7 & -2 & 0 \\ 3 & 6 & 5 \end{pmatrix}" />
                <p>
                    <InlineMath math="U" /> は上三角行列、<InlineMath math="L" /> は下三角行列である。<InlineMath math="{}^t U" /> は下三角行列になる。
                    対角行列は、上三角行列でも下三角行列でもある。行階段形（Definition 3.2-2）の正方行列は上三角行列である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">上三角行列を第1列で余因子展開すると、第1列には <InlineMath math="a_{11}" /> 以外に <InlineMath math="0" /> でない成分がないので、項が1つしか残りません。これを繰り返すと、次の定理が得られます。</p>

            {/* Theorem 4.5-3 */}
            <ContentBox type="theorem" title="Theorem 4.5-3 （三角行列の行列式）">
                <p>
                    対角行列、上三角行列、下三角行列の行列式は、その対角成分の積に等しい。
                </p>
                <BlockMath math="\det(A) = a_{11} a_{22} \cdots a_{nn}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    次数 <InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> では明らかである。
                    <InlineMath math="A" /> が上三角行列のとき、第1列について余因子展開をする（Theorem 4.3-1）。<InlineMath math="a_{21} = \dots = a_{n1} = 0" /> なので、
                    <InlineMath math="\det(A) = a_{11} C_{11} = a_{11} |M_{11}|" /> となる。
                    <InlineMath math="M_{11}" /> は対角成分が <InlineMath math="a_{22}, \ldots, a_{nn}" /> の <InlineMath math="(n-1)" /> 次の上三角行列なので、帰納法の仮定より <InlineMath math="|M_{11}| = a_{22} \cdots a_{nn}" /> である。
                    下三角行列のときは、第1行で展開（Definition 4.3-2）すれば、<InlineMath math="a_{12} = \dots = a_{1n} = 0" /> から同様に従う。
                    対角行列は上三角行列でもあるので、これに含まれる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="mt-8">
                最後に、行列の積に関する性質を紹介します。
                これは「積の行列式は行列式の積」という非常に美しい関係です。
            </p>

            {/* Theorem 4.5-4 */}
            <ContentBox type="theorem" title="Theorem 4.5-4 （行列の積と行列式）">
                <p>
                    <InlineMath math="A, B" /> を <InlineMath math="n" /> 次の正方行列とする。積の行列式は、行列式の積に等しい。
                </p>
                <BlockMath math="\det(AB) = \det(A) \det(B)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="B" /> の第 <InlineMath math="k" /> 行を <InlineMath math="\mathbf{b}_k" /> と書く。積の定義より、<InlineMath math="AB" /> の第 <InlineMath math="i" /> 行は <InlineMath math="\displaystyle \sum_{k=1}^{n} a_{ik} \mathbf{b}_k" /> である。
                    行列式を「行ベクトルを <InlineMath math="n" /> 本並べたもの」の関数として <InlineMath math="\det(\mathbf{r}_1, \ldots, \mathbf{r}_n)" /> と書くと、Theorem 4.5-2 の 1、2 を各行に順に使って
                </p>
                <BlockMath math="\begin{aligned} \det(AB) &= \sum_{k_1=1}^{n} \cdots \sum_{k_n=1}^{n} a_{1k_1} \cdots a_{nk_n} \\ &\qquad \times \det(\mathbf{b}_{k_1}, \ldots, \mathbf{b}_{k_n}) \end{aligned}" />
                <p>
                    となる。<InlineMath math="k_1, \ldots, k_n" /> に同じ値が2つあれば、Proposition 4.5-1 (1) より <InlineMath math="\det(\mathbf{b}_{k_1}, \ldots, \mathbf{b}_{k_n}) = 0" /> である。
                    残るのは <InlineMath math="k_1, \ldots, k_n" /> がすべて異なる項、すなわち置換 <InlineMath math="\sigma" /> を使って <InlineMath math="k_i = \sigma(i)" /> と書ける項だけである。
                </p>
                <p>
                    このとき <InlineMath math="\det(\mathbf{b}_{\sigma(1)}, \ldots, \mathbf{b}_{\sigma(n)}) = \mathrm{sgn}(\sigma) \det(B)" /> である。
                    実際、並び <InlineMath math="\sigma(1), \ldots, \sigma(n)" /> で隣り合う2つが転倒しているとき、その2行を入れ替えると転倒の個数はちょうど <InlineMath math="1" /> 減る。
                    これを転倒がなくなるまで <InlineMath math="\mathrm{inv}(\sigma)" /> 回繰り返すと並びは <InlineMath math="1, \ldots, n" /> になり、各回の入れ替えで行列式の符号が反転する（Theorem 4.5-2 の 3）からである。したがって
                </p>
                <BlockMath math="\det(AB) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{1\sigma(1)} \cdots a_{n\sigma(n)} \det(B)" />
                <p>であり、Theorem 4.4-1 より右辺は <InlineMath math="\det(A)\det(B)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            {/* Example 4.5-2 */}
            <p className="leading-relaxed">積の行列式の公式は、行列式を面積や体積の拡大率と見ると理解しやすくなります。続けて2つの変換を行えば、拡大率は掛け合わされます。一方で、和については同じような公式はありません。</p>

            <ContentBox type="remark" title="和の行列式は行列式の和ではない">
                <p>
                    <InlineMath math="\det(A + B)" /> は一般に <InlineMath math="\det A + \det B" /> と一致しません。
                    たとえば <InlineMath math="A = B = I_2" /> とすると、<InlineMath math="\det(A + B) = \det(2I_2) = 4" /> ですが、<InlineMath math="\det A + \det B = 2" /> です。
                    同様に、<InlineMath math="n" /> 次の正方行列では <InlineMath math="\det(cA) = c^n \det(A)" /> であって、<InlineMath math="c\det(A)" /> ではありません（Theorem 4.5-2 の 1 を <InlineMath math="n" /> 本の行それぞれに使います）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの性質を組み合わせると、大きな数が並んだ行列式も、展開せずに求められることがあります。</p>

            <ContentBox type="example" title="Example 4.5-2 （性質を利用した計算）">
                <p>次の行列式を工夫して計算せよ。</p>
                <BlockMath math="A = \begin{pmatrix} 2024 & 2025 & 2026 \\ 2025 & 2026 & 2027 \\ 1 & 2 & 3 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    そのまま展開すると計算が大変だが、ある行に他の行の定数倍を加えても行列式は変わらないこと（Proposition 4.5-1 (2)）を利用する。
                    <br />
                    第2行から第1行を引く：
                </p>
                <BlockMath math="|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{vmatrix}" />
                <p>
                    さらに、第1行から第3行の2000倍などを引いて数字を小さくしてもよいが、ここで第3行から第2行を引くと：
                </p>
                <BlockMath math="|A| = \begin{vmatrix} 2024 & 2025 & 2026 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}" />
                <p>
                    ここで余因子展開などを用いてもよいが、さらに第1行から（第2行 <InlineMath math="\times" /> 2024）を引くと：
                </p>
                <BlockMath math="|A| = \begin{vmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}" />
                <p>
                    第1行と第3行が同じになったので、Proposition 4.5-1 (1) より行列式は <InlineMath math="0" /> である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例のように、行の操作で成分を小さくしたり <InlineMath math="0" /> にしたりしてから、余因子展開や三角行列の公式を使うのが、手計算での定石です。次節では、行列式を連立1次方程式の解の公式に応用します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>転置</strong>: <InlineMath math="\det({}^t A) = \det(A)" />。行と列は対等。</li>
                    <li><strong>交代性</strong>: 行（列）を入れ替えると符号反転。</li>
                    <li><strong>積</strong>: <InlineMath math="\det(AB) = \det(A)\det(B)" />。</li>
                    <li><strong>行基本変形の利用</strong>: ある行に他行の定数倍を加えても行列式は不変。これを使って成分を0にしてから展開するのが定石。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
