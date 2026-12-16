import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JacobianMatrix() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節の連鎖律は <InlineMath math="t \mapsto (x, y) \mapsto z" /> という「1変数から多変数を通って1変数に戻る」パターンでしたが、
                より一般に <InlineMath math="\mathbb{R}^n \to \mathbb{R}^m \to \mathbb{R}^p" /> と空間の次元を変える変換の連鎖も頻繁に現れます。
                このとき、偏導関数をすべて並べた行列を考えることで、連鎖律は驚くほどシンプルで美しい「行列の積」として表現されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤコビ行列</h2>

            <p>
                多変数の合成関数を調べると、偏導関数が多数現れて式が煩雑になります。ベクトル値関数に対しては、すべての偏導関数を一つの行列にまとめておくと、連鎖律を行列の積として見通しよく表せます。この行列をヤコビ行列と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (ヤコビ行列)">
                <p className="leading-relaxed">
                    <InlineMath math="n" /> 変数ベクトル値関数 <InlineMath math="\boldsymbol{f}: \mathbb{R}^n \to \mathbb{R}^m" /> が、<InlineMath math="m" /> 個の成分関数
                    <InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = \begin{pmatrix} f_1(x_1, \dots, x_n) \\ \vdots \\ f_m(x_1, \dots, x_n) \end{pmatrix}" />
                    で与えられているとする。各成分関数が偏微分可能であるとき、その偏導関数を <InlineMath math="(i, j)" /> 成分に持つ <InlineMath math="m \times n" /> 行列
                </p>
                <BlockMath math="J_{\boldsymbol{f}}(\boldsymbol{x}) = \begin{pmatrix} 
                \frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \cdots & \frac{\partial f_1}{\partial x_n} \\
                \frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \cdots & \frac{\partial f_2}{\partial x_n} \\
                \vdots & \vdots & \ddots & \vdots \\
                \frac{\partial f_m}{\partial x_1} & \frac{\partial f_m}{\partial x_2} & \cdots & \frac{\partial f_m}{\partial x_n}
                \end{pmatrix}" />
                <p className="leading-relaxed">
                    を <InlineMath math="\boldsymbol{f}" /> の<b>ヤコビ行列</b>（Jacobian matrix）と呼ぶ。
                </p>
                <p className="leading-relaxed mt-2">
                    特に <InlineMath math="m = n" />（次元が変わらない変換）の場合、その行列式 <InlineMath math="\det J_{\boldsymbol{f}}" /> を<b>ヤコビアン</b>（ヤコビ行列式）と呼び、
                    体積要素の拡大・縮小率を表す（多重積分で重要になる）。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (極座標変換のヤコビ行列)">
                <p><InlineMath math="\boldsymbol{f}(r, \theta) = (r\cos\theta, r\sin\theta)" /> のヤコビ行列は <InlineMath math="J_{\boldsymbol{f}} = \begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}" /> であり、ヤコビアンは <InlineMath math="\det J_{\boldsymbol{f}} = r\cos^2\theta + r\sin^2\theta = r" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (正方でないヤコビ行列)">
                <p><InlineMath math="\boldsymbol{f}(x, y) = (x + y, xy, x^2)" /> は <InlineMath math="\mathbb{R}^2 \to \mathbb{R}^3" /> の写像であり、ヤコビ行列は <InlineMath math="J_{\boldsymbol{f}} = \begin{pmatrix}1 & 1 \\ y & x \\ 2x & 0\end{pmatrix}" /> という <InlineMath math="3 \times 2" /> 行列である。<InlineMath math="m = 1" /> の場合（スカラー値関数）は <InlineMath math="1 \times n" /> 行列、すなわち勾配 <InlineMath math="\nabla f" /> を行ベクトルとして並べたものになる。</p>
            </ContentBox>

            <p>
                ヤコビ行列の各行は、ひとつの成分関数 <InlineMath math="f_i" /> の勾配ベクトル <InlineMath math="\nabla f_i" /> になっています。
                1変数関数の「微分係数 <InlineMath math="f'(x)" />」がスカラー（実数）であったのに対し、
                多変数関数の「微分係数」はこのヤコビ行列そのものだと考えるのが現代的な視点です。
            </p>

            <p>
                ベクトル値関数に対しても、全微分可能性を定義しておきます。これはスカラー値関数の定義（Definition 4.3-1）の自然な一般化であり、ヤコビ行列は「一次近似を与える行列」として再び現れます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-2 (ベクトル値関数の全微分可能性)">
                <p>写像 <InlineMath math="\boldsymbol{f}: \mathbb{R}^n \to \mathbb{R}^m" /> が点 <InlineMath math="\boldsymbol{a}" /> で<b>全微分可能（totally differentiable）</b>であるとは、ある <InlineMath math="m \times n" /> 行列 <InlineMath math="J" /> が存在して</p>
                <BlockMath math="\lim_{\boldsymbol{h} \to \boldsymbol{0}}\dfrac{\|\boldsymbol{f}(\boldsymbol{a} + \boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{a}) - J\boldsymbol{h}\|}{\|\boldsymbol{h}\|} = 0" />
                <p className="mt-2">が成り立つことをいう。このとき <InlineMath math="J" /> は一意に定まり、各成分関数の偏導関数を並べたヤコビ行列 <InlineMath math="J_{\boldsymbol{f}}(\boldsymbol{a})" /> に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (線形写像の全微分)">
                <p><InlineMath math="A" /> を <InlineMath math="m \times n" /> 行列とし、<InlineMath math="\boldsymbol{f}(\boldsymbol{x}) = A\boldsymbol{x}" /> とする。<InlineMath math="\boldsymbol{f}(\boldsymbol{a} + \boldsymbol{h}) - \boldsymbol{f}(\boldsymbol{a}) - A\boldsymbol{h} = \boldsymbol{0}" /> であるから、<InlineMath math="\boldsymbol{f}" /> は至る所で全微分可能であり、<InlineMath math="J_{\boldsymbol{f}} = A" /> である。</p>
            </ContentBox>

            <p>
                これで、多変数の連鎖律を行列の積として述べる準備が整いました。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列形式の連鎖律</h2>

            <ContentBox type="proposition" title="Proposition 5.2-1 (連鎖律のヤコビ行列による表現)">
                <p className="leading-relaxed">
                    2つの写像 <InlineMath math="\boldsymbol{g}: \mathbb{R}^n \to \mathbb{R}^m" /> と <InlineMath math="\boldsymbol{f}: \mathbb{R}^m \to \mathbb{R}^p" /> があり、
                    <InlineMath math="\boldsymbol{g}" /> が <InlineMath math="\boldsymbol{x}" /> で、<InlineMath math="\boldsymbol{f}" /> が <InlineMath math="\boldsymbol{y} = \boldsymbol{g}(\boldsymbol{x})" /> で全微分可能とする。
                </p>
                <p className="leading-relaxed mt-2">
                    このとき、合成写像 <InlineMath math="\boldsymbol{f} \circ \boldsymbol{g}: \mathbb{R}^n \to \mathbb{R}^p" /> は <InlineMath math="\boldsymbol{x}" /> で全微分可能であり、
                    そのヤコビ行列は個々のヤコビ行列の<strong>行列の積</strong>として与えられる。
                </p>
                <BlockMath math="J_{\boldsymbol{f} \circ \boldsymbol{g}}(\boldsymbol{x}) = J_{\boldsymbol{f}}(\boldsymbol{g}(\boldsymbol{x})) \cdot J_{\boldsymbol{g}}(\boldsymbol{x})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{y} = \boldsymbol{g}(\boldsymbol{x})" /> とし、<InlineMath math="\boldsymbol{h}" /> を小さい増分、<InlineMath math="\boldsymbol{k} = \boldsymbol{g}(\boldsymbol{x} + \boldsymbol{h}) - \boldsymbol{g}(\boldsymbol{x})" /> とおく。<InlineMath math="\boldsymbol{g}" /> の全微分可能性より <InlineMath math="\boldsymbol{k} = J_{\boldsymbol{g}}\boldsymbol{h} + \boldsymbol{r}_1(\boldsymbol{h})" />、<InlineMath math="\|\boldsymbol{r}_1(\boldsymbol{h})\|/\|\boldsymbol{h}\| \to 0" /> である。よって十分小さい <InlineMath math="\boldsymbol{h}" /> に対して <InlineMath math="\|\boldsymbol{k}\| \leq (\|J_{\boldsymbol{g}}\| + 1)\|\boldsymbol{h}\| =: C\|\boldsymbol{h}\|" /> が成り立ち、特に <InlineMath math="\boldsymbol{h} \to \boldsymbol{0}" /> のとき <InlineMath math="\boldsymbol{k} \to \boldsymbol{0}" /> である。</p>
                <p className="mt-2"><InlineMath math="\boldsymbol{f}" /> の <InlineMath math="\boldsymbol{y}" /> での全微分可能性より、<InlineMath math="\boldsymbol{f}(\boldsymbol{y} + \boldsymbol{k}) - \boldsymbol{f}(\boldsymbol{y}) = J_{\boldsymbol{f}}\boldsymbol{k} + \boldsymbol{r}_2(\boldsymbol{k})" />、<InlineMath math="\|\boldsymbol{r}_2(\boldsymbol{k})\|/\|\boldsymbol{k}\| \to 0" />（<InlineMath math="\boldsymbol{k} \to \boldsymbol{0}" />）である（<InlineMath math="\boldsymbol{r}_2(\boldsymbol{0}) = \boldsymbol{0}" /> と定める）。したがって</p>
                <BlockMath math="\begin{aligned} &\boldsymbol{f}(\boldsymbol{g}(\boldsymbol{x} + \boldsymbol{h})) - \boldsymbol{f}(\boldsymbol{g}(\boldsymbol{x})) \\ &= J_{\boldsymbol{f}}J_{\boldsymbol{g}}\boldsymbol{h} + J_{\boldsymbol{f}}\boldsymbol{r}_1(\boldsymbol{h}) + \boldsymbol{r}_2(\boldsymbol{k}) \end{aligned}" />
                <p className="mt-2">である。第2項は <InlineMath math="\|J_{\boldsymbol{f}}\boldsymbol{r}_1(\boldsymbol{h})\| \leq \|J_{\boldsymbol{f}}\|\|\boldsymbol{r}_1(\boldsymbol{h})\| = o(\|\boldsymbol{h}\|)" />、第3項は <InlineMath math="\|\boldsymbol{r}_2(\boldsymbol{k})\| \leq \dfrac{\|\boldsymbol{r}_2(\boldsymbol{k})\|}{\|\boldsymbol{k}\|}C\|\boldsymbol{h}\| = o(\|\boldsymbol{h}\|)" /> であるから、残りの項の和は <InlineMath math="o(\|\boldsymbol{h}\|)" /> である。よって <InlineMath math="\boldsymbol{f} \circ \boldsymbol{g}" /> は <InlineMath math="\boldsymbol{x}" /> で全微分可能で、ヤコビ行列は <InlineMath math="J_{\boldsymbol{f}}J_{\boldsymbol{g}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                極座標変換との合成で、行列の積の形を具体的に確かめてみます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (極座標との合成)">
                <p><InlineMath math="f(x, y) = x^2 + y^2" />（<InlineMath math="J_f = (2x, 2y)" />）と、極座標変換 <InlineMath math="\boldsymbol{g}(r, \theta) = (r\cos\theta, r\sin\theta)" /> の合成 <InlineMath math="F(r, \theta) = r^2" /> を考える。<InlineMath math="J_f\bigl(\boldsymbol{g}(r,\theta)\bigr) = (2r\cos\theta, 2r\sin\theta)" /> と Example 5.2-1 の <InlineMath math="J_{\boldsymbol{g}}" /> の積は</p>
                <BlockMath math="(2r\cos\theta, \; 2r\sin\theta)\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = (2r, \; 0)" />
                <p className="mt-2">であり、<InlineMath math="F = r^2" /> の直接微分 <InlineMath math="(F_r, F_\theta) = (2r, 0)" /> と一致する。</p>
            </ContentBox>

            <p>
                行列形式の連鎖律の意味を、1変数の場合と比べながら整理しておきます。
            </p>

            <ContentBox type="remark" title="1変数との比較と直感的意味">
                <p className="leading-relaxed">
                    連鎖律を行列形式で書くと、1変数のときの式
                </p>
                <BlockMath math="(f \circ g)'(x) = f'(g(x)) \cdot g'(x)" />
                <p className="leading-relaxed">
                    と<strong>全く同じ形</strong>をしていることに気づきます。
                    異なるのは、実数の掛け算が行列の掛け算（行列積）に置き換わっているだけです。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="J_{\boldsymbol{g}}" /> は <InlineMath math="m \times n" /> 行列、<InlineMath math="J_{\boldsymbol{f}}" /> は <InlineMath math="p \times m" /> 行列なので、
                    その積である <InlineMath math="J_{\boldsymbol{f} \circ \boldsymbol{g}}" /> は正しく <InlineMath math="p \times n" /> 行列になります。
                    このようにヤコビ行列を定義することで、多変数の複雑な偏微分の足し合わせが、
                    行列の積という線形代数の強力なフレームワークに綺麗に吸収されるのです。
                </p>
                <p className="leading-relaxed mt-2">
                    実際、前節で証明した <InlineMath math="\frac{dz}{dt} = \frac{\partial z}{\partial x} \frac{dx}{dt} + \frac{\partial z}{\partial y} \frac{dy}{dt}" /> は、
                    この行列積の一部（<InlineMath math="1 \times 2" /> 行列と <InlineMath math="2 \times 1" /> 行列の積）を書き下したものに他なりません。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「ヤコビ行列と連鎖律」を学びました。大切な点を次に整理します。続く §5.3 では「高階偏微分とシュワルツの定理」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヤコビ行列 <InlineMath math="J_{\boldsymbol{f}}" /> は、すべての成分関数に関するすべての変数での偏微分を並べた行列である（Definition 5.2-1）。</li>
                    <li>多変数の「微分」とは、本質的には局所的な線形近似を表すこのヤコビ行列のことである。</li>
                    <li>合成写像の連鎖律は、ヤコビ行列同士の積 <InlineMath math="J_{\boldsymbol{f}} \cdot J_{\boldsymbol{g}}" /> として極めてシンプルに表現される（Proposition 5.2-1）。</li>
                    <li>ベクトル値関数の全微分可能性を一次近似の形で定義すると、連鎖律の証明は1変数と同じ形になる（Proposition 5.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
