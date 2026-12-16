import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1 } from '../figures/Figures';

export default function EigenvalueAndEigenvector() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章から、「固有値・固有ベクトル」という線形代数学において極めて重要なトピックに入ります。<br />
                行列（あるいは線形変換）の振る舞いを理解するには、その行列を掛けても「方向が変わらないような特別なベクトル」に注目することが非常に有効です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>

            <p className="leading-relaxed">
                正方行列 <InlineMath math="A" /> をベクトル <InlineMath math="\boldsymbol{v}" /> に掛けると、一般には向きも長さも変わってしまいます。ところが、特別なベクトルについては、向きが変わらず長さだけが定数倍になることがあります。このようなベクトルと、その倍率に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 （固有値・固有ベクトル / Eigenvalue & Eigenvector）">
                <p>
                    <InlineMath math="V" /> を体 <InlineMath math="K" /> 上のベクトル空間とし、<InlineMath math="f: V \to V" /> を線形変換（自己準同型）とする。<br />
                    ある<b>零ベクトルでない</b>ベクトル <InlineMath math="\boldsymbol{v} \in V \setminus \{\boldsymbol{0}\}" /> とスカラー <InlineMath math="\lambda \in K" /> が存在して、
                </p>
                <BlockMath math="f(\boldsymbol{v}) = \lambda \boldsymbol{v}" />
                <p>
                    を満たすとき、<br />
                    <InlineMath math="\lambda" /> を <InlineMath math="f" /> の<b>固有値（Eigenvalue）</b>と呼び、<br />
                    <InlineMath math="\boldsymbol{v}" /> を固有値 <InlineMath math="\lambda" /> に属する<b>固有ベクトル（Eigenvector）</b>と呼ぶ。
                </p>

                <h3 className="text-lg font-bold mt-4 mb-2">行列の場合</h3>
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> によって定まる線形変換 <InlineMath math="f(\boldsymbol{x}) = A\boldsymbol{x}" /> を考える場合も同様である。<br />
                    <InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" /> となるベクトル <InlineMath math="\boldsymbol{v} \in \mathbb{R}^n" />（または <InlineMath math="\mathbb{C}^n" />）とスカラー <InlineMath math="\lambda" /> について、
                </p>
                <BlockMath math="A\boldsymbol{v} = \lambda \boldsymbol{v}" />
                <p>
                    が成り立つとき、<InlineMath math="\lambda" /> を行列 <InlineMath math="A" /> の固有値、<InlineMath math="\boldsymbol{v}" /> を <InlineMath math="A" /> の固有ベクトルと呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 （固有値・固有ベクトルの例）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> に対して <InlineMath math="A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}=3\begin{pmatrix}1\\1\end{pmatrix}" /> であるから、<InlineMath math="3" /> は固有値であり <InlineMath math="(1,1)^T" /> は固有ベクトルである。また <InlineMath math="A\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}1\\-1\end{pmatrix}" /> であるから、<InlineMath math="1" /> も固有値で <InlineMath math="(1,-1)^T" /> が固有ベクトルである。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> の固有ベクトル。<InlineMath math="v=(1,1)" /> は <InlineMath math="3" /> 倍に、<InlineMath math="u=(1,-1)" /> はそのままになり、向きを変えない。一般のベクトル <InlineMath math="w" /> は向きが変わる。</>}>
                <Fig5_1_1 />
            </Figure>

            <p className="leading-relaxed">
                定義で零ベクトルを除外している理由を、補足しておきます。
            </p>


            <ContentBox type="remark" title="Note: なぜ零ベクトルを除外するのか">
                <p>
                    定義において「<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" />」という条件が非常に重要です。<br />
                    もし <InlineMath math="\boldsymbol{v} = \boldsymbol{0}" /> を許してしまうと、<InlineMath math="A\boldsymbol{0} = \boldsymbol{0} = \lambda \boldsymbol{0}" /> は<strong>どんなスカラー <InlineMath math="\lambda" /> に対しても成り立ってしまい</strong>、全く意味のない（有益な情報を持たない）定義になってしまうからです。
                </p>
                <p>
                    一方で、固有値 <InlineMath math="\lambda" /> 自身が <InlineMath math="0" /> になることは全く問題ありません（その場合、<InlineMath math="A\boldsymbol{v} = \boldsymbol{0}" />、つまり <InlineMath math="\boldsymbol{v} \in \ker A" /> となります）。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                対角行列の場合に、固有値と固有ベクトルがどのように見えるかを確かめましょう。
            </p>


            <ContentBox type="example" title="Example 5.1-2 （対称な拡大の例）">
                <p>
                    次のような対角行列を考える。
                </p>
                <BlockMath math="A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}" />
                <p>
                    この行列に基本ベクトル <InlineMath math="\boldsymbol{e}_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}" /> と <InlineMath math="\boldsymbol{e}_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}" /> を掛けてみる。
                </p>
                <BlockMath math="A\boldsymbol{e}_1 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix} = 2\boldsymbol{e}_1" />
                <BlockMath math="A\boldsymbol{e}_2 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 0 \\ 3 \end{pmatrix} = 3\boldsymbol{e}_2" />
                <p>
                    これは、<InlineMath math="x" /> 軸方向のベクトル（<InlineMath math="\boldsymbol{e}_1" />）は向きが変わらず長さが <InlineMath math="2" /> 倍になり、<InlineMath math="y" /> 軸方向のベクトル（<InlineMath math="\boldsymbol{e}_2" />）も向きが変わらず長さが <InlineMath math="3" /> 倍になるという関係を表している。<br />
                    したがって、固有値は <InlineMath math="2" /> と <InlineMath math="3" /> であり、それぞれに対応する固有ベクトルは <InlineMath math="\boldsymbol{e}_1" /> と <InlineMath math="\boldsymbol{e}_2" /> のスカラー倍である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 （固有ベクトルの検証）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> に <InlineMath math="(1,1)^T" /> と <InlineMath math="(1,-1)^T" /> を掛けて確かめる。<InlineMath math="A(1,1)^T=(2+1,\,1+2)^T=(3,3)^T=3(1,1)^T" /> であるから、<InlineMath math="(1,1)^T" /> は固有値 <InlineMath math="3" /> の固有ベクトルである。また <InlineMath math="A(1,-1)^T=(2-1,\,1-2)^T=(1,-1)^T=1\cdot(1,-1)^T" /> であるから、<InlineMath math="(1,-1)^T" /> は固有値 <InlineMath math="1" /> の固有ベクトルである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 （固有ベクトルでない例）">
                <p>同じ <InlineMath math="A" /> に対し <InlineMath math="A(1,0)^T=(2,1)^T" /> である。<InlineMath math="(2,1)^T" /> は <InlineMath math="(1,0)^T" /> のどのスカラー倍でもない（第2成分が <InlineMath math="0" /> でないため）から、<InlineMath math="(1,0)^T" /> は <InlineMath math="A" /> の固有ベクトルではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何学的意味と関数空間の例</h2>

            <p>
                固有ベクトルと固有値の幾何学的な意味を考えてみましょう。
            </p>

            <ContentBox type="remark" title="幾何学的解釈：方向が変わらないベクトル">
                <p>
                    行列 <InlineMath math="A" /> をベクトル <InlineMath math="\boldsymbol{x}" /> に掛けるという操作は、一般的にはベクトルの<strong>「向き」</strong>と<strong>「大きさ」</strong>の両方を変えてしまいます。<br />
                    しかし、特殊なベクトル <InlineMath math="\boldsymbol{v}" /> を選ぶと、<InlineMath math="A" /> を掛けても<strong>「向きが元のままで、単に定数倍されるだけ」</strong>になります。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>固有ベクトル <InlineMath math="\boldsymbol{v}" />：</strong> 変換によって「向きが変わらない（あるいは真逆になる）」方向</li>
                    <li><strong>固有値 <InlineMath math="\lambda" />：</strong> その方向に沿ってベクトルが何倍に伸び縮みするかを表す「スケール因子（倍率）」</li>
                </ul>
                <p className="mt-4">
                    例えば <InlineMath math="\lambda = 2" /> であればその方向の矢印は「同じ向きで長さが2倍」になり、<InlineMath math="\lambda = -1" /> であれば「真逆の向きで長さが同じ」になります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、固有値が 0 になる場合と、関数空間での例を見てみましょう。
            </p>


            <ContentBox type="example" title="Example 5.1-5 （固有値 0 の意味）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\2&4\end{pmatrix}" /> に対し <InlineMath math="A(2,-1)^T=(2-2,\,4-4)^T=(0,0)^T=0\cdot(2,-1)^T" /> であるから、<InlineMath math="0" /> は <InlineMath math="A" /> の固有値であり、<InlineMath math="(2,-1)^T" /> はそれに属する固有ベクトルである。このとき <InlineMath math="A\boldsymbol{v}=\boldsymbol{0}" /> が零でない解 <InlineMath math="\boldsymbol{v}" /> をもつので <InlineMath math="A" /> は正則でない。実際 <InlineMath math="\det A=1\cdot 4-2\cdot 2=0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-6 （関数空間の固有値）">
                <p><InlineMath math="C^\infty(\mathbb{R})" /> 上の微分作用素 <InlineMath math="D=d/dx" /> は線形変換である。<InlineMath math="D(e^{2x})=2e^{2x}" /> であるから、<InlineMath math="e^{2x}" /> は固有値 <InlineMath math="2" /> に属する固有ベクトルである。関数空間では固有ベクトルを固有関数（Eigenfunction）ともいう。同様に <InlineMath math="D(e^{ax})=ae^{ax}" /> から、任意の実数 <InlineMath math="a" /> が <InlineMath math="D" /> の固有値となる。</p>
            </ContentBox>



            <p className="leading-relaxed">
                以上で「固有値・固有ベクトルの定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「固有多項式と特性方程式」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="A\boldsymbol{v} = \lambda \boldsymbol{v}" />（<InlineMath math="\boldsymbol{v} \neq \boldsymbol{0}" />）を満たすスカラー <InlineMath math="\lambda" /> を<strong>固有値</strong>、ベクトル <InlineMath math="\boldsymbol{v}" /> を<strong>固有ベクトル</strong>と呼ぶ。</li>
                    <li>固有ベクトルとは、行列の変換によって<strong>「方向が変化しない」</strong>特別なベクトルである。</li>
                    <li>固有値とは、その方向に対する<strong>「スケール因子（倍率）」</strong>を表す。</li>
                    <li>固有値 <InlineMath math="0" /> は <InlineMath math="A" /> が正則でないことに対応し、関数空間でも微分作用素の固有関数 <InlineMath math="e^{ax}" /> のように固有値を考えられる（Example 5.1-5, 5.1-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
