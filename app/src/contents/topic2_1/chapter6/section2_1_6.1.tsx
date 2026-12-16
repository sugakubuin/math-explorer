import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function DiagonalizationConditions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                行列の振る舞いを最もシンプルに表現できる形、それが「対角行列」です。<br />
                対角行列は、対角線上に固有値が並び、それ以外の成分がすべて <InlineMath math="0" /> となる行列であり、各成分が互いに独立してスケール変換されるだけという極めて見通しの良い構造を持ちます。<br />
                一般の行列をこの対角行列に変換（相似変換）する操作を<strong>対角化（Diagonalization）</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化可能性の定義</h2>

            <p>
                すべての行列が対角化できるわけではなく、ある特定の条件を満たす必要があります。<br />
                まずは「対角化できる」ことの正確な定義を確認しましょう。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 （対角化可能 / Diagonalizable）">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> が<b>対角化可能</b>であるとは、ある正則行列（逆行列を持つ行列）<InlineMath math="P" /> が存在して、
                </p>
                <BlockMath math="P^{-1} A P = D" />
                <p>
                    （ただし <InlineMath math="D" /> は対角行列）と表せることである。
                </p>
                <p>
                    この式は、<InlineMath math="A P = P D" /> と変形して列ベクトルごとに比較すると、<InlineMath math="P" /> の各列が <InlineMath math="A" /> の<b>固有ベクトル</b>であり、<InlineMath math="D" /> の対角成分がそれぞれに対応する<b>固有値</b>である（Proposition 6.1-1）。<br />
                    すなわち、「対角化可能」であることは、「<b><InlineMath math="n" /> 個の線形独立な固有ベクトルが存在し、それらを行列の基底として選べること</b>」と全く同じ意味になる。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 （対角化の確認）">
                <p><InlineMath math="A=\begin{pmatrix}4&2\\1&3\end{pmatrix}" /> の固有値 <InlineMath math="5" />、<InlineMath math="2" /> の固有ベクトル <InlineMath math="(2,1)^T" />、<InlineMath math="(1,-1)^T" /> を並べて <InlineMath math="P=\begin{pmatrix}2&1\\1&-1\end{pmatrix}" /> とする。<InlineMath math="\det P=-3\neq 0" /> より <InlineMath math="P" /> は正則で、<InlineMath math="P^{-1}=\frac{1}{3}\begin{pmatrix}1&1\\1&-2\end{pmatrix}" /> である。<InlineMath math="AP=\begin{pmatrix}10&2\\5&-2\end{pmatrix}" /> であるから、<InlineMath math="P^{-1}AP=\frac{1}{3}\begin{pmatrix}15&0\\0&6\end{pmatrix}=\begin{pmatrix}5&0\\0&2\end{pmatrix}" /> となり、固有値を対角成分とする対角行列が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.1-1 で見たように、<InlineMath math="P" /> の列には固有ベクトルが並んでいます。この対応を一般の形で述べます。
            </p>


            <ContentBox type="proposition" title="Proposition 6.1-1 （対角化可能性と固有ベクトルの基底）">
                <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> が対角化可能であることは、<InlineMath math="A" /> の固有ベクトルからなる <InlineMath math="K^n" /> の基底が存在することと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                対角化の式の両辺に <InlineMath math="P" /> を掛け、列ごとに読み解くことで示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P=(\boldsymbol{p}_1,\dots,\boldsymbol{p}_n)" />、<InlineMath math="D=\mathrm{diag}(d_1,\dots,d_n)" /> とおく。<InlineMath math="P^{-1}AP=D" /> は <InlineMath math="P" /> が正則であるとき <InlineMath math="AP=PD" /> と同値である。この両辺の第 <InlineMath math="j" /> 列を比べると <InlineMath math="A\boldsymbol{p}_j=d_j\boldsymbol{p}_j" /> となり、<InlineMath math="P" /> の各列は固有値 <InlineMath math="d_j" /> の固有ベクトルである。また <InlineMath math="n" /> 次正方行列 <InlineMath math="P" /> が正則であることは、<InlineMath math="n" /> 個の列ベクトルが線形独立であること、すなわち <InlineMath math="K^n" /> の基底をなすことと同値である。逆に固有ベクトルからなる基底があれば、それを並べた行列を <InlineMath math="P" /> とすることで同じ議論を逆にたどれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対角化可能の必要十分条件</h2>

            <p>
                では、どのような行列なら「<InlineMath math="n" /> 本の独立な固有ベクトル」を確保できるのでしょうか。<br />
                その答えは、前章で学んだ「幾何的重複度」と「代数的重複度」の関係に隠されています。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 （対角化可能の必要十分条件）">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> の相異なる固有値を <InlineMath math="\lambda_1, \lambda_2, \dots, \lambda_k" /> とする。<br />
                    行列 <InlineMath math="A" /> が対角化可能であるための必要十分条件は、<strong>各固有値 <InlineMath math="\lambda_i" /> における「幾何的重複度」と「代数的重複度」が等しいこと</strong>である。つまり任意の <InlineMath math="i=1, 2, \dots, k" /> に対して、
                </p>
                <BlockMath math="\dim W(\lambda_i) = (\text{特性方程式における } \lambda_i \text{ の重解の個数})" />
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.1-1 は、重複度が揃っているかどうかだけで対角化可能性が判定できることを主張します。幾何的重複度の和が <InlineMath math="n" /> に等しいことと Theorem 5.5-1 を組み合わせて証明します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g_i=\dim W(\lambda_i)" /> を幾何的重複度、<InlineMath math="m_i" /> を代数的重複度とする。複素数の範囲で特性多項式は <InlineMath math="n" /> 次であるから <InlineMath math="\displaystyle \sum_{i=1}^km_i=n" /> であり、Proposition 5.4-2 より <InlineMath math="g_i\leq m_i" /> である。</p>
                <p className="mt-2">必要性を示す。<InlineMath math="A" /> が対角化可能であれば、固有ベクトルからなる <InlineMath math="\mathbb{C}^n" /> の基底（<InlineMath math="n" /> 個）が存在する（Proposition 6.1-1）。このうち固有値 <InlineMath math="\lambda_i" /> に属するものの個数を <InlineMath math="d_i" /> とすると <InlineMath math="\sum d_i=n" /> である。これらは <InlineMath math="W(\lambda_i)" /> の線形独立なベクトルであるから <InlineMath math="d_i\leq g_i" /> である。したがって <InlineMath math="n=\sum d_i\leq\sum g_i\leq\sum m_i=n" /> となり、すべての不等号は等号でなければならない。特に <InlineMath math="g_i=m_i" />（<InlineMath math="i=1,\dots,k" />）である。</p>
                <p className="mt-2">十分性を示す。すべての <InlineMath math="i" /> で <InlineMath math="g_i=m_i" /> とする。各 <InlineMath math="W(\lambda_i)" /> の基底をとり、すべて合わせると <InlineMath math="\sum g_i=\sum m_i=n" /> 個のベクトルが得られる。これらが線形独立であることを示す。基底ベクトルの線形結合が <InlineMath math="\boldsymbol{0}" /> になるとし、<InlineMath math="W(\lambda_i)" /> の基底に由来する部分の和を <InlineMath math="\boldsymbol{x}_i\in W(\lambda_i)" /> とおくと、<InlineMath math="\boldsymbol{x}_1+\dots+\boldsymbol{x}_k=\boldsymbol{0}" /> である。<InlineMath math="\boldsymbol{x}_i\neq\boldsymbol{0}" /> となる <InlineMath math="i" /> だけを取り出すと、相異なる固有値に属する固有ベクトルの線形関係となるが、Theorem 5.5-1 によりそれらは線形独立であるから、そのような <InlineMath math="i" /> は存在しない。よってすべての <InlineMath math="\boldsymbol{x}_i=\boldsymbol{0}" /> であり、各 <InlineMath math="W(\lambda_i)" /> の基底の線形独立性から係数はすべて <InlineMath math="0" /> である。したがって <InlineMath math="n" /> 個の線形独立な固有ベクトルが得られ、これは <InlineMath math="\mathbb{C}^n" /> の基底であるから、<InlineMath math="A" /> は対角化可能である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                対角化できない例と、重複固有値をもっても対角化できる例を比べてみましょう。
            </p>


            <ContentBox type="example" title="Example 6.1-2 （対角化できない例）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\0&2\end{pmatrix}" /> の固有値は <InlineMath math="2" /> のみで代数的重複度は <InlineMath math="2" /> である。一方 <InlineMath math="A-2I=\begin{pmatrix}0&1\\0&0\end{pmatrix}" /> の核は <InlineMath math="\mathrm{Span}\{\boldsymbol{e}_1\}" /> で幾何的重複度は <InlineMath math="1" /> である。両者が一致しないので、Theorem 6.1-1 により <InlineMath math="A" /> は対角化可能でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 （重複固有値をもつ対角化可能な例）">
                <p><InlineMath math="A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}" /> の特性多項式は <InlineMath math="(t-2)(t+1)^2" /> であり、固有値 <InlineMath math="-1" /> の代数的重複度は <InlineMath math="2" /> である。<InlineMath math="A+I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}" /> の階数は <InlineMath math="1" /> であるから、核の次元は <InlineMath math="3-1=2" /> で、固有値 <InlineMath math="-1" /> の幾何的重複度は <InlineMath math="2" /> となる。固有値 <InlineMath math="2" /> の重複度は <InlineMath math="1" /> であり、すべての固有値で両重複度が一致するので、Theorem 6.1-1 により <InlineMath math="A" /> は対角化可能である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">十分条件</h2>

            <p>
                Theorem 6.1-1 から、非常に分かりやすく実用的な結果が「系」として直ちに導かれます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.1-1 （すべて異なる固有値を持つ場合の対角化）">
                <p>
                    <InlineMath math="n \times n" /> 正方行列 <InlineMath math="A" /> が <strong><InlineMath math="n" /> 個の「すべて異なる」固有値を持つ</strong>ならば、<InlineMath math="A" /> は必ず対角化可能である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.5-1 から、固有ベクトルの独立性がそのまま得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    行列 <InlineMath math="A" /> が <InlineMath math="n" /> 個の異なる固有値を持つとする。<br />
                    このとき、各固有値 <InlineMath math="\lambda_i" /> の代数的重複度（特性方程式の解の重複度）はすべて <InlineMath math="1" /> である。<br />
                    Proposition 5.4-2 の「<InlineMath math="1 \leq (\text{幾何的重複度}) \leq (\text{代数的重複度})" />」という関係において、右辺が <InlineMath math="1" /> であるため、挟み撃ちにより
                </p>
                <BlockMath math="1 \leq \text{幾何的重複度} \leq 1 \quad \Rightarrow \quad \text{幾何的重複度} = 1" />
                <p>
                    となる。<br />
                    つまり、すべての固有値に対して「幾何的重複度 <InlineMath math="= 1 =" /> 代数的重複度」が成り立つ。Theorem 6.1-1 の必要十分条件を満たすため、<InlineMath math="A" /> は対角化可能である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                相異なる固有値をもつ行列で、実際に対角化してみましょう。
            </p>


            <ContentBox type="example" title="Example 6.1-4 （相異なる固有値による対角化）">
                <p><InlineMath math="A=\begin{pmatrix}1&1\\0&2\end{pmatrix}" /> は上三角行列で固有値は <InlineMath math="1,2" /> と相異なるから、Corollary 6.1-1 により対角化可能である。実際、固有ベクトル <InlineMath math="(1,0)^T" />、<InlineMath math="(1,1)^T" /> を並べた <InlineMath math="P=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> に対し <InlineMath math="P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}" />、<InlineMath math="AP=\begin{pmatrix}1&2\\0&2\end{pmatrix}" /> であり、<InlineMath math="P^{-1}AP=\begin{pmatrix}1&0\\0&2\end{pmatrix}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ただし、この系の逆は成り立ちません。注意点を補足します。
            </p>


            <ContentBox type="remark" title="注意点">
                <p>
                    「<InlineMath math="n" /> 個の異なる固有値を持つ」ことは対角化できるための<strong>十分条件</strong>であって、必要条件ではありません。<br />
                    すなわち、固有値に重解があったとしても（代数的重複度が <InlineMath math="2" /> 以上だとしても）、それに対応する幾何的重複度（見つかる独立な固有ベクトルの数）がそれと同じ数だけしっかりと存在していれば、その行列は対角化可能です。（単位行列 <InlineMath math="I" /> や Example 6.1-3 の行列がその例です。）
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「対角化の条件」を学びました。大切な点を次に整理します。続く §6.2 では「対角化の手順と応用」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 本の線形独立な固有ベクトルが存在するとき、行列は<strong>対角化可能</strong>という（Definition 6.1-1）。</li>
                    <li>対角化するためには、特性方程式が持つ重解の個数（代数的重複度）と全く同じ数だけの独立な固有ベクトル（幾何的重複度）が、それぞれの固有値について存在しなければならない（Theorem 6.1-1）。</li>
                    <li>特に、<InlineMath math="n" /> 個の固有値がすべてバラバラ（相異なる）であれば、必ず対角化できる（Corollary 6.1-1）。</li>
                    <li>対角化可能性は、固有ベクトルからなる基底の存在と同値である（Proposition 6.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
