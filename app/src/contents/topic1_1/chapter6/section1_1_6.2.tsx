import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function CharacteristicEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                定義だけでは、無限にある <InlineMath math="\lambda" /> の候補からどのように固有値を見つければよいのかわかりません。
                ここでは、第4章で学んだ行列式を使って固有値を計算する方法を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 特性方程式の導出
            ────────────────────────────── */}
            <p className="leading-relaxed">固有値を先に求められれば、固有ベクトルは連立1次方程式を解くだけで得られます。そのための手がかりは、解が零ベクトル以外にも存在する、という条件です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">特性方程式の導出</h2>

            <p>
                固有値・固有ベクトルの定義式を変形してみましょう。<InlineMath math="\lambda\mathbf{x} = \lambda I\mathbf{x}" />（Theorem 2.4-2）に注意すると、次のように書き換えられます。
            </p>
            <BlockMath math="
                \begin{aligned}
                A\mathbf{x} = \lambda \mathbf{x}
                &\iff A\mathbf{x} - \lambda \mathbf{x} = \mathbf{0} \\
                &\iff (A - \lambda I)\mathbf{x} = \mathbf{0}
                \end{aligned}
            " />
            <p>
                ここで、<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> という条件が重要です。
                もし行列 <InlineMath math="A - \lambda I" /> が逆行列を持てば、
                <InlineMath math="\mathbf{x} = (A - \lambda I)^{-1}\mathbf{0} = \mathbf{0}" /> となってしまい、<InlineMath math="\mathbf{x} \neq \mathbf{0}" /> に矛盾します。
            </p>
            <p className="mt-2">
                逆に、<InlineMath math="A - \lambda I" /> が逆行列を持たなければ、同次方程式 <InlineMath math="(A - \lambda I)\mathbf{x} = \mathbf{0}" /> は自明でない解を持ちます。これは対偶で示せます。同次方程式が自明な解しか持たないならば、階数は <InlineMath math="n" /> で（Theorem 3.4-1）、<InlineMath math="A - \lambda I" /> は逆行列を持ちます（Theorem 5.1-2、Proposition 5.3-1）。
                したがって、<InlineMath math="\lambda" /> が固有値であることは、<InlineMath math="A - \lambda I" /> が逆行列を持たない（特異行列である）こと、つまりその行列式が <InlineMath math="0" /> であることと同じです。
            </p>

            {/* Definition 6.2-1 */}
            <p className="leading-relaxed">この条件は、ベクトルを含まず <InlineMath math="\lambda" /> だけを未知数とする方程式です。2次の行列なら2次方程式、一般に <InlineMath math="n" /> 次の行列なら <InlineMath math="n" /> 次方程式になります。この方程式に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 （特性方程式）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> に対し、<InlineMath math="\lambda" /> についての方程式
                </p>
                <BlockMath math="\det(A - \lambda I) = 0" />
                <p>
                    を <InlineMath math="A" /> の<strong>特性方程式</strong>（characteristic equation）または<strong>固有方程式</strong>といい、
                    左辺の多項式 <InlineMath math="\phi_A(\lambda) = \det(A - \lambda I)" /> を<strong>特性多項式</strong>（固有多項式）という。
                    上で見たとおり、<InlineMath math="A" /> の固有値は特性方程式の解である。
                </p>
            </ContentBox>

            {/* Example 6.2-1 */}
            <ContentBox type="example" title="Example 6.2-1">
                <p>次の行列の固有値を求めよ。</p>
                <BlockMath math="A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> を解く。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    A - \lambda I
                    &= \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} - \lambda \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \\
                    &= \begin{pmatrix} 4-\lambda & 1 \\ 2 & 3-\lambda \end{pmatrix}
                    \end{aligned}
                " />
                <p>
                    行列式を計算すると、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \det(A - \lambda I) &= (4-\lambda)(3-\lambda) - 1 \cdot 2 \\
                    &= \lambda^2 - 7\lambda + 12 - 2 \\
                    &= \lambda^2 - 7\lambda + 10 \\
                    &= (\lambda - 2)(\lambda - 5)
                    \end{aligned}
                " />
                <p>
                    よって、特性方程式 <InlineMath math="(\lambda - 2)(\lambda - 5) = 0" /> より、
                    固有値は <InlineMath math="\lambda = 2, 5" />。
                </p>
            </ContentBox>

            {/* Example 6.2-2 */}
            <ContentBox type="example" title="Example 6.2-2 （重解を持つ場合）">
                <p>次の行列の固有値を求めよ。</p>
                <BlockMath math="B = \begin{pmatrix} 3 & -1 \\ 1 & 1 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    特性方程式 <InlineMath math="\det(B - \lambda I) = 0" /> を解く。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \det(B - \lambda I) &= (3-\lambda)(1-\lambda) - (-1) \cdot 1 \\
                    &= \lambda^2 - 4\lambda + 3 + 1 \\
                    &= \lambda^2 - 4\lambda + 4 \\
                    &= (\lambda - 2)^2
                    \end{aligned}
                " />
                <p>
                    よって <InlineMath math="(\lambda - 2)^2 = 0" /> より、
                    固有値は <InlineMath math="\lambda = 2" /> （重解）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">2つの例では、行列式を成分から直接計算しました。行列の形によっては、計算するまでもなく固有値が読み取れることがあります。</p>

            <ContentBox type="remark" title="三角行列の固有値">
                <p>
                    対角行列や三角行列の固有値は、その対角成分と一致します。
                    <InlineMath math="A" /> が三角行列なら <InlineMath math="A - \lambda I" /> も三角行列なので、
                    その行列式は対角成分の積 <InlineMath math="(a_{11} - \lambda)(a_{22} - \lambda)\cdots(a_{nn} - \lambda)" /> になるからです（Theorem 4.5-3）。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 トレースと行列式
            ────────────────────────────── */}
            <p className="leading-relaxed">例で見たように、固有値が重解になることもあります。重解の場合にどのような違いが生じるかは、固有ベクトルを求める段階で明らかになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値とトレース・行列式の関係</h2>

            <p>
                固有値 <InlineMath math="\lambda_1, \lambda_2" /> と、行列の成分には美しい関係があります。
                その前に、新しい言葉を一つ定義しておきましょう。
            </p>

            {/* Definition 6.2-2 */}
            <ContentBox type="definition" title="Definition 6.2-2 （トレース）">
                <p>
                    <InlineMath math="n" /> 次正方行列 <InlineMath math="A = (a_{ij})" /> の対角成分の総和を、<InlineMath math="A" /> の<strong>トレース</strong>（trace）または<strong>跡</strong>（せき）といい、
                    <InlineMath math="\operatorname{tr}(A)" />、<InlineMath math="\operatorname{tr} A" />、<InlineMath math="\operatorname{Tr}(A)" /> などで表す。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \operatorname{tr}(A)
                    &= a_{11} + a_{22} + \dots + a_{nn} \\
                    &= \sum_{i=1}^n a_{ii}
                    \end{aligned}
                " />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 （トレースの計算）">
                <p>
                    Example 6.2-1 の行列 <InlineMath math="A" /> では <InlineMath math="\operatorname{tr}(A) = 4 + 3 = 7" /> である。
                    また、次の3次の行列 <InlineMath math="C" /> では、対角成分だけを足して <InlineMath math="\operatorname{tr}(C) = 1 + 5 + (-2) = 4" /> となる。
                    対角成分以外の成分は、トレースに影響しない。
                </p>
                <BlockMath math="C = \begin{pmatrix} 1 & 7 & 0 \\ 3 & 5 & 9 \\ -4 & 6 & -2 \end{pmatrix}" />
            </ContentBox>

            <p className="mt-4">
                このトレースと行列式は、実は固有値と非常に深い関係があります。
                ここでは、この節に限り、スカラーを複素数まで広げて考えます。すなわち、<InlineMath math="A\mathbf{x} = \lambda\mathbf{x}" /> の <InlineMath math="\lambda" /> や <InlineMath math="\mathbf{x}" /> の成分を複素数としてもよいことにし、固有値を複素数の範囲で考えます。特性方程式の重解は重複度の数だけ数えます。
                <InlineMath math="n" /> 次方程式は、複素数の範囲で重複度も込めてちょうど <InlineMath math="n" /> 個の解を持ちます（代数学の基本定理）。
            </p>

            {/* Theorem 6.2-1 */}
            <ContentBox type="theorem" title="Theorem 6.2-1 （解と係数の関係）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> の固有値を、複素数の範囲で重解を重複度の数だけ並べて <InlineMath math="\lambda_1, \lambda_2, \dots, \lambda_n" /> とすると、
                    次の関係が成り立つ。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \sum_{i=1}^n \lambda_i &= \operatorname{tr}(A), \\
                    \prod_{i=1}^n \lambda_i &= \det(A)
                    \end{aligned}
                " />
                <p>
                    すなわち、固有値の総和はトレースに等しく、固有値の総積は行列式に等しい。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    特性多項式 <InlineMath math="\phi_A(\lambda) = \det(A - \lambda I)" /> を、置換による公式（Theorem 4.4-1）で展開する。
                    <InlineMath math="A - \lambda I" /> の <InlineMath math="(i, j)" /> 成分は、<InlineMath math="i = j" /> のとき <InlineMath math="a_{ii} - \lambda" />、<InlineMath math="i \neq j" /> のとき <InlineMath math="a_{ij}" /> である。
                </p>
                <p>
                    恒等置換に対応する項は、対角成分の積 <InlineMath math="(a_{11}-\lambda)(a_{22}-\lambda)\cdots(a_{nn}-\lambda)" /> である。
                    恒等置換でない置換 <InlineMath math="\sigma" /> では、<InlineMath math="\sigma(i) \neq i" /> となる <InlineMath math="i" /> が少なくとも2つある（1つだけ動かす全単射はないため）。
                    よってその項は対角成分を高々 <InlineMath math="n-2" /> 個しか含まず、<InlineMath math="\lambda" /> について高々 <InlineMath math="n-2" /> 次である。
                    したがって <InlineMath math="\lambda^n" /> と <InlineMath math="\lambda^{n-1}" /> の係数は対角成分の積だけから決まり、
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \phi_A(\lambda)
                    &= (-1)^n \lambda^n \\
                    &\quad + (-1)^{n-1} \operatorname{tr}(A)\, \lambda^{n-1} + \cdots
                    \end{aligned}
                " />
                <p>
                    となる。一方、<InlineMath math="\phi_A" /> の最高次の係数は <InlineMath math="(-1)^n" /> で、根は <InlineMath math="\lambda_1, \dots, \lambda_n" /> なので、
                </p>
                <BlockMath math="\phi_A(\lambda) = (-1)^n (\lambda - \lambda_1)(\lambda - \lambda_2) \cdots (\lambda - \lambda_n)" />
                <p>
                    と因数分解できる。この右辺の <InlineMath math="\lambda^{n-1}" /> の係数は <InlineMath math="\displaystyle (-1)^n \cdot \Bigl(-\sum_{i=1}^n \lambda_i\Bigr) = (-1)^{n-1} \sum_{i=1}^n \lambda_i" /> である。
                    係数を比べて <InlineMath math="\displaystyle \sum_{i=1}^n \lambda_i = \operatorname{tr}(A)" /> を得る。
                </p>
                <p>
                    次に、両辺に <InlineMath math="\lambda = 0" /> を代入する。左辺は <InlineMath math="\phi_A(0) = \det(A)" /> である。
                    右辺は <InlineMath math="\displaystyle (-1)^n (-\lambda_1)\cdots(-\lambda_n) = (-1)^{2n} \prod_{i=1}^n \lambda_i = \prod_{i=1}^n \lambda_i" /> である。
                    よって <InlineMath math="\displaystyle \prod_{i=1}^n \lambda_i = \det(A)" /> が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、求めた固有値が正しいかどうかを確かめるのに使えます。先ほどの例で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 6.2-4 （固有値の検算）">
                <p>
                    Example 6.2-1 の行列 <InlineMath math="A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}" /> の固有値は <InlineMath math="2, 5" /> であった。
                </p>
                <ul className="list-disc list-inside mt-2">
                    <li>和: <InlineMath math="2 + 5 = 7" />。一方 <InlineMath math="\operatorname{tr}(A) = 4 + 3 = 7" /> で、一致する。</li>
                    <li>積: <InlineMath math="2 \cdot 5 = 10" />。一方 <InlineMath math="\det(A) = 12 - 2 = 10" /> で、一致する。</li>
                </ul>
                <p>
                    Example 6.2-2 の行列 <InlineMath math="B" /> でも、固有値を重複度の数だけ並べた <InlineMath math="2, 2" /> について、
                    和 <InlineMath math="4 = \operatorname{tr}(B)" />、積 <InlineMath math="4 = \det(B)" /> が成り立つ。
                </p>
            </ContentBox>

            <p className="leading-relaxed">固有値の和はトレースに、積は行列式に一致します。この2つは成分からすぐに計算できるので、求めた固有値の検算に使えます。また、積が行列式に等しいことから、固有値に <InlineMath math="0" /> があることと、行列が正則でないことは同じ条件です。実数の行列でも、スカラーを複素数まで広げて考えると、固有値が虚数になることがあります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">最後に、この節で学んだ内容を整理しておきます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固有値は特性方程式 <InlineMath math="\det(A - \lambda I) = 0" /> の解として求まる。</li>
                    <li>特性方程式は <InlineMath math="n" /> 次方程式であり、複素数の範囲で重解も込めてちょうど <InlineMath math="n" /> 個の解を持つ。</li>
                    <li>三角行列の固有値は対角成分である。</li>
                    <li>固有値の和はトレース、積は行列式に等しい。</li>
                </ul>
            </ContentBox>
        </section >
    );
}
