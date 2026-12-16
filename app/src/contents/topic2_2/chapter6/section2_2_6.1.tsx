import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HessianMatrixDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                1変数関数の極値問題では、1階微分 <InlineMath math="f'(x) = 0" /> となる点を探し、
                そこで2階微分 <InlineMath math="f''(x)" /> の符号を調べることで極大・極小を判定しました。
                多変数関数の場合も基本的なアイディアは同じですが、「2階微分」は1つの数値ではなく、
                すべての2階偏導関数を並べた<strong>行列</strong>として現れます。
                本章の主役となるこの行列を「ヘッセ行列」と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘッセ行列の定義</h2>

            <p>
                1変数関数の極値は2階導関数の符号で調べられました。多変数では2階偏導関数が多数現れるので、これらを一つの行列にまとめて扱うのが自然です。この行列をヘッセ行列と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (ヘッセ行列)">
                <p className="leading-relaxed">
                    <InlineMath math="n" /> 変数関数 <InlineMath math="f(x_1, \dots, x_n)" /> が2階偏微分可能であるとき、
                    2階偏導関数 <InlineMath math="f_{x_i x_j} = \frac{\partial^2 f}{\partial x_i \partial x_j}" /> を <InlineMath math="(i, j)" /> 成分に持つ <InlineMath math="n \times n" /> 行列
                </p>
                <BlockMath math="H(x_1, \dots, x_n) = \begin{pmatrix} 
                f_{x_1 x_1} & f_{x_1 x_2} & \cdots & f_{x_1 x_n} \\
                f_{x_2 x_1} & f_{x_2 x_2} & \cdots & f_{x_2 x_n} \\
                \vdots & \vdots & \ddots & \vdots \\
                f_{x_n x_1} & f_{x_n x_2} & \cdots & f_{x_n x_n}
                \end{pmatrix}" />
                <p className="leading-relaxed">
                    を <InlineMath math="f" /> の<b>ヘッセ行列</b>（Hessian matrix）と呼ぶ。
                    しばしば <InlineMath math="\nabla^2 f" /> や <InlineMath math="D^2 f" /> とも表記される。
                </p>
                <p className="leading-relaxed mt-2">
                    特に2変数関数 <InlineMath math="f(x, y)" /> の場合、ヘッセ行列は次の <InlineMath math="2 \times 2" /> 行列となる：
                </p>
                <BlockMath math="H(x, y) = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (ヘッセ行列の計算)">
                <p><InlineMath math="f(x,y) = x^2y + y^3" /> では、<InlineMath math="f_x = 2xy" />、<InlineMath math="f_y = x^2 + 3y^2" /> であるから <InlineMath math="f_{xx} = 2y" />、<InlineMath math="f_{xy} = 2x" />、<InlineMath math="f_{yx} = 2x" />、<InlineMath math="f_{yy} = 6y" /> となり、<InlineMath math="H(x,y) = \begin{pmatrix}2y & 2x \\ 2x & 6y\end{pmatrix}" /> である。点 <InlineMath math="(1, 1)" /> では <InlineMath math="H(1,1) = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}" /> である。</p>
            </ContentBox>

            <p>
                ヤコビ行列（Chapter 5）が「1階偏微分を並べたもの」だったのに対し、
                ヘッセ行列は「2階偏微分を並べたもの」です。
                実のところ、ヘッセ行列は「勾配ベクトル（ヤコビ行列の特殊な場合）のヤコビ行列」として定義することもできます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称性</h2>

            <ContentBox type="proposition" title={<span>Proposition 6.1-1 (<InlineMath math="C^2" /> 級関数のヘッセ行列は対称行列)</span>}>
                <p className="leading-relaxed">
                    関数 <InlineMath math="f(x_1, \dots, x_n)" /> が <InlineMath math="C^2" /> 級（すべての2階偏導関数が存在して連続）であるとする。
                    このとき、ヘッセ行列 <InlineMath math="H" /> は<strong>対称行列</strong>（<InlineMath math="H^T = H" />）である。
                    すなわち、任意の <InlineMath math="i, j" /> に対して
                </p>
                <BlockMath math="f_{x_i x_j} = f_{x_j x_i}" />
                <p className="leading-relaxed">
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="f" /> が <InlineMath math="C^2" /> 級であるため、任意の変数 <InlineMath math="x_i, x_j" /> について混合偏導関数 <InlineMath math="f_{x_i x_j}" /> と <InlineMath math="f_{x_j x_i}" /> は連続である。
                    したがって、Chapter 5 で証明した「シュワルツの定理（Theorem 5.3-1）」より、
                    偏微分の順序は交換可能であり、<InlineMath math="f_{x_i x_j} = f_{x_j x_i}" /> が成り立つ。
                    行列の言葉で言えば、<InlineMath math="(i, j)" /> 成分と <InlineMath math="(j, i)" /> 成分が等しいため、ヘッセ行列は対称行列である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                3変数の例で、対称性を実際に確かめておきます。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (3変数関数のヘッセ行列)">
                <p><InlineMath math="f(x,y,z) = xyz + x^2" /> では、<InlineMath math="f_x = yz + 2x" />、<InlineMath math="f_y = xz" />、<InlineMath math="f_z = xy" /> であるから、<InlineMath math="H = \begin{pmatrix}2 & z & y \\ z & 0 & x \\ y & x & 0\end{pmatrix}" /> となり、確かに対称行列である。</p>
            </ContentBox>

            <p>
                この対称性が、線形代数の理論とどのように結びつくのかを補足します。
            </p>

            <ContentBox type="remark" title="対称行列であることの絶大な恩恵">
                <p className="leading-relaxed">
                    ヘッセ行列が対称行列になることは、線形代数学の観点から決定的な意味を持ちます。
                    線形代数学の「<strong>実対称行列のスペクトル定理</strong>」（2-1 線形代数学II の Theorem 11.3-1）により、
                    要素が実数の対称行列は、<strong>必ず直交行列によって対角化可能であり、すべての固有値が実数になる</strong>ことが保証されているからです。
                </p>
                <p className="leading-relaxed mt-2">
                    つまり、どんなに複雑な多変数関数であっても、極値の近くで座標軸をうまく回転（直交変換）させれば、
                    混合項（<InlineMath math="xy" /> など）が消え、「各軸方向の放物線の足し合わせ」に分解できるのです。
                    ヘッセ行列の「固有値の符号」を調べることがそのまま「極値の判定」となる理由は、この対称性にあります。
                </p>
            </ContentBox>



            <p>
                ヘッセ行列の対称性は線形代数との接点でした。ここからは、この行列が実際に関数の近似式の2次の項を作ることを、テイラーの定理の多変数版として示します。これが次節の極値判定の核心になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">多変数のテイラーの定理</h2>

            <p>
                関数 <InlineMath math="f" /> を点 <InlineMath math="\boldsymbol{a}" /> の近くで近似するとき、1変数のテイラーの定理（Theorem 3.1-1）と同じ形で、勾配が1次の項を、ヘッセ行列が2次の項を与えます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (2次の多変数テイラーの定理)">
                <p><InlineMath math="f" /> が <InlineMath math="C^2" /> 級で、線分 <InlineMath math="\{\boldsymbol{a} + t\boldsymbol{h} : 0 \leq t \leq 1\}" /> を含む開集合で定義されているとする。このとき、ある <InlineMath math="\theta \in (0, 1)" /> が存在して</p>
                <BlockMath math="\begin{aligned} f(\boldsymbol{a} + \boldsymbol{h}) &= f(\boldsymbol{a}) + \nabla f(\boldsymbol{a}) \cdot \boldsymbol{h} \\ &\quad + \dfrac{1}{2}\boldsymbol{h}^T H_f(\boldsymbol{a} + \theta\boldsymbol{h})\boldsymbol{h} \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(t) = f(\boldsymbol{a} + t\boldsymbol{h})" /> とおく。<InlineMath math="f" /> は <InlineMath math="C^1" /> 級であるから Theorem 4.4-1 より全微分可能であり、連鎖律（Theorem 5.1-1）より <InlineMath math="\displaystyle \varphi'(t) = \sum_i f_{x_i}(\boldsymbol{a} + t\boldsymbol{h})h_i = \nabla f(\boldsymbol{a} + t\boldsymbol{h}) \cdot \boldsymbol{h}" /> である。<InlineMath math="f_{x_i}" /> も <InlineMath math="C^1" /> 級であるから、もう一度連鎖律を適用して</p>
                <BlockMath math="\begin{aligned} \varphi''(t) &= \sum_{i,j} f_{x_ix_j}(\boldsymbol{a} + t\boldsymbol{h})h_ih_j \\ &= \boldsymbol{h}^T H_f(\boldsymbol{a} + t\boldsymbol{h})\boldsymbol{h} \end{aligned}" />
                <p className="mt-2">を得る。<InlineMath math="\varphi" /> は <InlineMath math="[0, 1]" /> で <InlineMath math="C^2" /> 級であるから、Theorem 3.1-1（<InlineMath math="n = 1" />）より、ある <InlineMath math="\theta \in (0, 1)" /> が存在して <InlineMath math="\varphi(1) = \varphi(0) + \varphi'(0) + \dfrac{1}{2}\varphi''(\theta)" /> となる。これを書き直せば主張の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                2次近似の具体例を求めてみます。
            </p>

            <ContentBox type="example" title="Example 6.1-3 (2変数関数の2次近似)">
                <p><InlineMath math="f(x,y) = e^x\cos y" /> の原点での2次近似を求める。<InlineMath math="\nabla f(0,0) = (e^x\cos y, -e^x\sin y)|_{(0,0)} = (1, 0)" />、<InlineMath math="H_f(0,0) = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}" /> であるから、<InlineMath math="f(x,y) \approx 1 + x + \dfrac{1}{2}(x^2 - y^2)" /> である。</p>
            </ContentBox>

            <p>
                臨界点では1次の項が消えるので、2次形式が主要項になります。次節の極値判定の考え方は、この観察に尽きます。
            </p>

            <ContentBox type="remark" title="2次近似の意味">
                <p>勾配が <InlineMath math="\boldsymbol{0}" /> の点（臨界点）では、テイラーの定理の1次の項 <InlineMath math="\nabla f \cdot \boldsymbol{h}" /> が消えます。すると <InlineMath math="f(\boldsymbol{a} + \boldsymbol{h}) - f(\boldsymbol{a})" /> の符号は、ほぼ2次形式 <InlineMath math="\boldsymbol{h}^T H \boldsymbol{h}" /> の符号で決まります。1変数の場合に <InlineMath math="f'(a) = 0" /> のとき <InlineMath math="f''(a)" /> の符号で極大・極小が決まったことの、多変数版にあたります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「ヘッセ行列の定義」を学びました。大切な点を次に整理します。続く §6.2 では「臨界点の分類（極値判定）」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヘッセ行列 <InlineMath math="H" /> は、関数のすべての2階偏導関数を並べた正方行列である（Definition 6.1-1）。</li>
                    <li>関数が <InlineMath math="C^2" /> 級ならば、シュワルツの定理よりヘッセ行列は対称行列になる（Proposition 6.1-1）。</li>
                    <li>対称行列であるため、実固有値を持ち、直交行列で対角化できる。これが極値判定の理論的基盤となる。</li>
                    <li>2次の多変数テイラーの定理は、1次の項を勾配、2次の項をヘッセ行列で与える（Theorem 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
