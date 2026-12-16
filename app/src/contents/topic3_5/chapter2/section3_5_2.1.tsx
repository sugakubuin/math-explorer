import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MatrixExponentialDefinitionsAndProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                スカラーの方程式 <InlineMath math="x' = ax" /> の解は <InlineMath math="x = e^{at}x_0" /> です。連立方程式 <InlineMath math="x' = Ax" />（<InlineMath math="A" /> は <InlineMath math="n" /> 次正方行列、<InlineMath math="x" /> は <InlineMath math="n" /> 次元ベクトル）でも同じ形の公式を成り立たせるために、行列の指数関数を定義します。この節では、その定義と基本性質を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">連立方程式は、未知関数が互いの変化に影響し合う状況を表します。成分ごとに解こうとすると式が絡み合いますが、全体を1つのベクトルと見れば、形の上では1次元の方程式と同じになります。あとは指数関数に意味を与えれば解けます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">行列指数関数の定義</h2>

            <p className="leading-relaxed">行列の冪は何度でも計算できるので、級数の各項には意味があります。問題は、無限に足し合わせた結果が定まるかどうかです。ノルムによる評価を使うと、数の指数関数の収束に帰着できます。</p>

            <p className="leading-relaxed">
                指数関数のテイラー級数 <InlineMath math="e^a = \sum a^n/n!" /> で、<InlineMath math="a" /> を行列に置き換えます。級数の収束を論じるために、行列のノルムとして作用素ノルム <InlineMath math="\displaystyle \|A\| = \sup_{|x|=1}|Ax|" /> を使います。これは <InlineMath math="\|AB\| \le \|A\|\|B\|" /> を満たすので、<InlineMath math="\|A^n\| \le \|A\|^n" /> です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (行列指数関数)">
                <p><InlineMath math="n" /> 次正方行列 <InlineMath math="A" /> に対して</p>
                <BlockMath math="e^A = \exp A = \sum_{k=0}^{\infty}\frac{A^k}{k!} = I + A + \frac{A^2}{2!} + \cdots" />
                <p>と定め、<InlineMath math="A" /> の<b>行列指数関数</b>という。<InlineMath math="\sum\|A^k\|/k! \le \sum\|A\|^k/k! = e^{\|A\|}" /> なので、この級数は絶対収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (対角行列とべき零行列)">
                <p>対角行列 <InlineMath math="D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)" /> では <InlineMath math="D^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k)" /> なので</p>
                <BlockMath math="e^{Dt} = \mathrm{diag}(e^{\lambda_1t}, \ldots, e^{\lambda_nt})" />
                <p>である。<InlineMath math="N = \begin{pmatrix}0&1\\0&0\end{pmatrix}" /> では <InlineMath math="N^2 = O" /> なので、級数は 2 項で終わり</p>
                <BlockMath math="e^{Nt} = I + Nt = \begin{pmatrix}1&t\\0&1\end{pmatrix}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                スカラーの指数法則 <InlineMath math="e^{a+b} = e^ae^b" /> は、行列では可換性の仮定のもとでだけ成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (行列指数関数の基本性質)">
                <p><InlineMath math="A, B" /> を <InlineMath math="n" /> 次正方行列、<InlineMath math="P" /> を正則行列とする。</p>
                <p>(1) <InlineMath math="e^O = I" /></p>
                <p>(2) <InlineMath math="AB = BA" /> ならば <InlineMath math="e^{A+B} = e^Ae^B" /></p>
                <p>(3) <InlineMath math="e^A" /> は正則で <InlineMath math="(e^A)^{-1} = e^{-A}" /></p>
                <p>(4) <InlineMath math="(e^A)^T = e^{A^T}" /></p>
                <p>(5) <InlineMath math="Pe^AP^{-1} = e^{PAP^{-1}}" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="O^k = O" />（<InlineMath math="k \ge 1" />）による。</p>
                <p>(2) 2 つの級数は絶対収束するので、積はコーシー積として項を並べ替えて計算できる。<InlineMath math="AB = BA" /> なので二項定理 <InlineMath math="\displaystyle (A + B)^m = \sum_{k}\binom{m}{k}A^kB^{m-k}" /> が成り立ち</p>
                <BlockMath math="\begin{aligned} e^Ae^B &= \sum_{m=0}^{\infty}\sum_{k=0}^{m}\frac{A^k}{k!}\frac{B^{m-k}}{(m-k)!} \\ &= \sum_{m=0}^{\infty}\frac{(A + B)^m}{m!} = e^{A+B} \end{aligned}" />
                <p>である。</p>
                <p>(3) <InlineMath math="A" /> と <InlineMath math="-A" /> は可換なので、(1)(2) から <InlineMath math="e^Ae^{-A} = e^{-A}e^A = e^O = I" /> である。</p>
                <p>(4) <InlineMath math="(A^k)^T = (A^T)^k" /> を項ごとに使い、転置が収束級数と交換することによる。</p>
                <p>(5) <InlineMath math="(PAP^{-1})^k = PA^kP^{-1}" /> を項ごとに使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                可換性の仮定を外すと、(2) は実際に成り立たなくなります。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (可換でない場合)">
                <p><InlineMath math="A = \begin{pmatrix}0&1\\0&0\end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix}0&0\\1&0\end{pmatrix}" /> とする。<InlineMath math="AB = \mathrm{diag}(1, 0) \neq BA = \mathrm{diag}(0, 1)" /> である。<InlineMath math="A^2 = B^2 = O" /> なので</p>
                <BlockMath math="e^Ae^B = \begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\end{pmatrix} = \begin{pmatrix}2&1\\1&1\end{pmatrix}" />
                <p>である。一方 <InlineMath math="C = A + B" /> は <InlineMath math="C^2 = I" /> を満たすので、偶数次と奇数次の項に分けて</p>
                <BlockMath math="e^{A+B} = (\cosh 1)I + (\sinh 1)C = \begin{pmatrix}\cosh 1&\sinh 1\\\sinh 1&\cosh 1\end{pmatrix}" />
                <p>である。<InlineMath math="\cosh 1 \approx 1.543" /> なので、<InlineMath math="e^{A+B} \neq e^Ae^B" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数関数に行列を代入できることがわかりました。次に、時間の変数を掛けて微分し、微分方程式の解になっていることを確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分公式と初期値問題との接続</h2>

            <p className="leading-relaxed">
                <InlineMath math="At" /> と <InlineMath math="As" /> は可換なので、Proposition 2.1-1 から <InlineMath math="e^{A(t+s)} = e^{At}e^{As}" /> です。これを使うと、<InlineMath math="t" /> についての微分がスカラーの場合と同じ形になります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (行列指数関数の微分)">
                <p>任意の正方行列 <InlineMath math="A" /> に対して</p>
                <BlockMath math="\frac{d}{dt}e^{At} = Ae^{At} = e^{At}A" />
                <p>が成り立つ。したがって、初期値問題 <InlineMath math="x' = Ax" />、<InlineMath math="x(0) = x_0" /> の解は <InlineMath math="x(t) = e^{At}x_0" /> であり、解はこれに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e^{A(t+h)} = e^{At}e^{Ah}" /> なので</p>
                <BlockMath math="\frac{e^{A(t+h)} - e^{At}}{h} - e^{At}A = e^{At}\Big(\frac{e^{Ah} - I}{h} - A\Big)" />
                <p>である。括弧内は <InlineMath math="\displaystyle \sum_{k\ge 2}A^kh^{k-1}/k!" /> なので</p>
                <BlockMath math="\Big\|\frac{e^{Ah} - I}{h} - A\Big\| \le \frac{e^{\|A\||h|} - 1 - \|A\||h|}{|h|}" />
                <p>であり、右辺は <InlineMath math="h \to 0" /> で 0 に近づく。よって <InlineMath math="\frac{d}{dt}e^{At} = e^{At}A" /> であり、<InlineMath math="A" /> と <InlineMath math="e^{At}" /> は可換（級数の各項が可換）なので <InlineMath math="Ae^{At}" /> とも等しい。</p>
                <p>これより <InlineMath math="x = e^{At}x_0" /> は <InlineMath math="x' = Ax" />、<InlineMath math="x(0) = x_0" /> を満たす。逆に <InlineMath math="x" /> を任意の解とすると</p>
                <BlockMath math="\frac{d}{dt}\big(e^{-At}x(t)\big) = -Ae^{-At}x + e^{-At}Ax = 0" />
                <p>なので <InlineMath math="e^{-At}x(t) = x(0) = x_0" />、すなわち <InlineMath math="x(t) = e^{At}x_0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                べき零行列の例で、解の意味を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (等速運動)">
                <p>質点の運動 <InlineMath math="y'' = 0" /> を <InlineMath math="x = (y, y')^T" /> で書き直すと <InlineMath math="x' = Nx" />、<InlineMath math="N = \begin{pmatrix}0&1\\0&0\end{pmatrix}" /> である。Example 2.1-1 から</p>
                <BlockMath math="e^{Nt}x_0 = \begin{pmatrix}1&t\\0&1\end{pmatrix}\begin{pmatrix}y_0\\v_0\end{pmatrix} = \begin{pmatrix}y_0 + v_0t\\v_0\end{pmatrix}" />
                <p>であり、位置が時間に比例して変わり、速度が一定の等速運動を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                このように、連立系の解はスカラーの場合と同じ記号で書けます。
            </p>

            <ContentBox type="remark" title="スカラーとの類比">
                <p><InlineMath math="x' = \lambda x" /> の解 <InlineMath math="e^{\lambda t}x_0" /> と <InlineMath math="x' = Ax" /> の解 <InlineMath math="e^{At}x_0" /> は同じ形をしています。違いは、行列の積が可換でないことだけです。そのため指数法則は可換な行列の組でしか使えず、<InlineMath math="A(t)" /> が時間に依存する方程式 <InlineMath math="x' = A(t)x" /> の解は、一般には <InlineMath math="\displaystyle \exp\int_0^tA(s)\,ds" /> になりません。<InlineMath math="e^{At}" /> を具体的に計算する方法は、§2.2 で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「行列指数関数<InlineMath math="e^{At}" />の定義と基本性質」を学びました。大切な点を次に整理します。続く §2.2 では「ジョルダン標準形による<InlineMath math="e^{At}" />の計算」に進みます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列指数関数 <InlineMath math="e^A = \sum A^k/k!" /> はすべての正方行列で絶対収束する。</li>
                    <li><InlineMath math="AB = BA" /> なら <InlineMath math="e^{A+B} = e^Ae^B" /> だが、可換でなければ一般に成り立たない。</li>
                    <li><InlineMath math="e^A" /> は常に正則で、逆行列は <InlineMath math="e^{-A}" /> である。</li>
                    <li><InlineMath math="\frac{d}{dt}e^{At} = Ae^{At}" /> であり、<InlineMath math="x' = Ax" />、<InlineMath math="x(0) = x_0" /> の唯一の解は <InlineMath math="e^{At}x_0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
