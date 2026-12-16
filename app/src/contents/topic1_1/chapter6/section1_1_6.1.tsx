import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function EigenIntro() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                行列はあるベクトルを別のベクトルに変換（線形変換）する働きを持ちます。
                一般に、行列 <InlineMath math="A" /> をベクトル <InlineMath math="\mathbf{x}" /> に掛けると、
                <InlineMath math="\mathbf{x}" /> は向きも長さも変わってしまいます。
            </p>
            <p className="mt-2">
                しかし、中には「向きが変わらず、長さだけが <InlineMath math="\lambda" /> 倍になる」ような特別なベクトルが存在することがあります。
                それが「固有ベクトル」であり、その倍率 <InlineMath math="\lambda" /> が「固有値」です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 定義
            ────────────────────────────── */}
            <p className="leading-relaxed">この節では、言葉の定義と幾何学的な意味をおさえます。計算の方法は、次の2つの節で順に扱います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">固有値・固有ベクトルの定義</h2>

            {/* Definition 6.1-1 */}
            <p className="leading-relaxed">たいていのベクトルは、行列を掛けると別の方向を向きます。その中で方向が保たれるベクトルを見つけられれば、その方向に限っては、行列の働きはただの数の掛け算になります。これを正式に定義します。零ベクトルを除くことが大切な条件です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 （固有値・固有ベクトル）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> に対して、
                    <InlineMath math="\mathbf{0}" /> でないベクトル <InlineMath math="\mathbf{x}" /> とスカラー <InlineMath math="\lambda" /> が存在して、
                </p>
                <BlockMath math="A\mathbf{x} = \lambda \mathbf{x}" />
                <p>
                    を満たすとき、<InlineMath math="\lambda" /> を <InlineMath math="A" /> の<strong>固有値</strong>（eigenvalue）、
                    <InlineMath math="\mathbf{x}" /> を <InlineMath math="\lambda" /> に対する<strong>固有ベクトル</strong>（eigenvector）という。
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    注意: <InlineMath math="\mathbf{x} = \mathbf{0}" /> は定義より除外される（<InlineMath math="A\mathbf{0} = \lambda \mathbf{0}" /> はどんな <InlineMath math="\lambda" /> でも成り立ってしまうため）。
                    一方、固有値 <InlineMath math="\lambda" /> が <InlineMath math="0" /> になることはありうる。
                </p>
            </ContentBox>

            {/* Example 6.1-1 */}
            <ContentBox type="example" title="Example 6.1-1 （幾何学的意味）">
                <p>
                    次の行列 <InlineMath math="A" /> とベクトル <InlineMath math="\mathbf{x}" /> について考える。
                </p>
                <BlockMath math="A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}" />
                <p>
                    <InlineMath math="A" /> を <InlineMath math="\mathbf{x}" /> に掛けると、
                </p>
                <BlockMath math="A\mathbf{x} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \end{pmatrix} = 3 \begin{pmatrix} 1 \\ 0 \end{pmatrix} = 3\mathbf{x}" />
                <p>
                    となり、<InlineMath math="\mathbf{x}" /> は向きを変えずに長さが3倍になっている。
                    よって、<InlineMath math="\lambda = 3" /> は固有値であり、<InlineMath math="\mathbf{x} = {}^t(1, 0)" /> はその固有ベクトルである。
                    同様に <InlineMath math="A\,{}^t(0, 1) = {}^t(0, 1)" /> なので、<InlineMath math="1" /> も固有値である。
                </p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>行列 <InlineMath math="A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}" /> による単位円の像。<InlineMath math="\mathbf{e}_1, \mathbf{e}_2" /> は向きを変えずに伸縮されるが、一般のベクトル <InlineMath math="\mathbf{u}" /> は向きが変わる。</>}>
                <Fig6_1_1 />
            </Figure>

            <p className="leading-relaxed">例では、行列を掛けても向きが変わらないベクトルと、そのときの倍率を確かめました。ただし、ある固有値に対する固有ベクトルは1本には決まりません。</p>

            <ContentBox type="remark" title="固有ベクトルの定数倍">
                <p>
                    例えば上の例では <InlineMath math="\mathbf{x}' = {}^t(2, 0)" /> も <InlineMath math="A\mathbf{x}' = 3\mathbf{x}'" /> を満たすため、固有値3に対する固有ベクトルです。
                    一般に、固有ベクトル <InlineMath math="\mathbf{x}" /> の定数倍 <InlineMath math="c\mathbf{x}" />（<InlineMath math="c \neq 0" />）もまた固有ベクトルです。
                    実際、<InlineMath math="A(c\mathbf{x}) = c(A\mathbf{x}) = c\lambda\mathbf{x} = \lambda(c\mathbf{x})" /> であり、<InlineMath math="c\mathbf{x} \neq \mathbf{0}" /> だからです（Theorem 2.2-1）。
                    つまり意味があるのは個々のベクトルではなく、その方向です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">固有値と固有ベクトルがわかると、行列の働きを方向ごとの伸び縮みに分解して理解できます。ただし定義の式には未知のものが2つ含まれているので、そのままでは解けません。次節では、まず固有値だけを決める方程式を導きます。固有値という考え方は、振動の解析や微分方程式など、同じ変換を何度も繰り返す場面や時間変化を扱う場面で特に力を発揮します。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>固有値・固有ベクトル</strong>: 行列の作用によって「向きが変わらず、大きさだけが <InlineMath math="\lambda" /> 倍になる」ベクトルとその倍率。</li>
                    <li>定義式: <InlineMath math="A\mathbf{x} = \lambda \mathbf{x} \quad (\mathbf{x} \neq \mathbf{0})" />。</li>
                    <li>線形変換の性質を理解する上で最も重要な概念の一つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
