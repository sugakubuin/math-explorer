import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function CriticalPointsClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ヘッセ行列の準備が整ったところで、いよいよ多変数関数の「極値（最大・最小）」を探す一般論に入ります。
                1変数関数のときと同様に、極値の候補となる「平らな点」を見つけることが最初のステップです。
                これを「臨界点（停留点）」と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点の定義と第1次条件（必要条件）</h2>

            <p>
                1変数では、極値をとる点で導関数が <InlineMath math="0" /> になるのでした。多変数でも、極値の候補となる点を、偏導関数がすべて 0 になる点として特徴づけます。これを臨界点と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (臨界点・停留点)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f(\boldsymbol{x})" /> が点 <InlineMath math="\boldsymbol{a}" /> で偏微分可能であり、すべての成分に関して偏導関数が <InlineMath math="0" /> になること、すなわち
                </p>
                <BlockMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0} \quad \left(\text{つまり } \frac{\partial f}{\partial x_1}(\boldsymbol{a}) = \dots = \frac{\partial f}{\partial x_n}(\boldsymbol{a}) = 0\right)" />
                <p className="leading-relaxed">
                    が成り立つとき、<InlineMath math="\boldsymbol{a}" /> を <InlineMath math="f" /> の<b>臨界点</b>（critical point）または<b>停留点</b>（stationary point）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (臨界点の計算)">
                <p><InlineMath math="f(x,y) = x^2 + xy + y^2 - 3x" /> の臨界点を求める。<InlineMath math="f_x = 2x + y - 3 = 0" />、<InlineMath math="f_y = x + 2y = 0" /> より <InlineMath math="x = -2y" /> を代入して <InlineMath math="-4y + y - 3 = 0" />、すなわち <InlineMath math="y = -1" />、<InlineMath math="x = 2" /> であり、臨界点は <InlineMath math="(2, -1)" /> の1点である。</p>
            </ContentBox>

            <p>
                なぜ臨界点を探すのでしょうか？ それは、領域の内部で極値（局所的な最大値・最小値）をとる点は、
                必ず臨界点になるからです。これが極値をとるための「必要条件」です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (内点における極値の必要条件)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が定義域の<strong>内点</strong> <InlineMath math="\boldsymbol{a}" /> で極大値または極小値をとり、
                    かつ <InlineMath math="\boldsymbol{a}" /> で偏微分可能であるとする。このとき、<InlineMath math="\boldsymbol{a}" /> は <InlineMath math="f" /> の臨界点である。
                    すなわち、
                </p>
                <BlockMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0}" />
                <p className="leading-relaxed">
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="\boldsymbol{a} = (a_1, \dots, a_n)" /> とする。
                    任意の <InlineMath math="i \in \{1, \dots, n\}" /> について、<InlineMath math="x_i" /> 以外の変数を <InlineMath math="a_k" /> に固定した1変数関数
                </p>
                <BlockMath math="g(t) = f(a_1, \dots, a_{i-1}, t, a_{i+1}, \dots, a_n)" />
                <p className="leading-relaxed">
                    を考える。<InlineMath math="f" /> が <InlineMath math="\boldsymbol{a}" /> で極値をとるならば、<InlineMath math="g(t)" /> は <InlineMath math="t = a_i" /> で1変数としての極値をとる。
                    1変数の極値の必要条件（Theorem 2.1-1：フェルマーの定理）より、<InlineMath math="g'(a_i) = 0" /> が成り立つ。
                    <InlineMath math="g'(a_i)" /> は定義により <InlineMath math="\frac{\partial f}{\partial x_i}(\boldsymbol{a})" /> に他ならないため、すべての <InlineMath math="i" /> で <InlineMath math="\frac{\partial f}{\partial x_i}(\boldsymbol{a}) = 0" />、
                    つまり <InlineMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0}" /> が示された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題が必要条件にすぎないことを、1つの例で確認します。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (必要条件が十分でない例)">
                <p><InlineMath math="f(x,y) = x^2 - y^2" /> の原点は <InlineMath math="\nabla f = (2x, -2y) = \boldsymbol{0}" /> をみたす臨界点である。しかし、<InlineMath math="x" /> 軸に沿っては <InlineMath math="f(x, 0) = x^2 \geq 0" />（極小）、<InlineMath math="y" /> 軸に沿っては <InlineMath math="f(0, y) = -y^2 \leq 0" />（極大）であるから、極値ではない。</p>
            </ContentBox>

            <p>
                これで極値の「候補」は <InlineMath math="\nabla f(\boldsymbol{x}) = \boldsymbol{0}" /> を解くことで見つけられることが分かりました。
                しかし、臨界点がすべて極値になるわけではなく、単に接平面が水平になる「鞍部」に過ぎない場合もあります。
                極大・極小・鞍部を判別する「第2次条件」こそが、ヘッセ行列の出番です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2次条件（十分条件）</h2>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ヘッセ行列による極値判定：正定値・負定値・不定値)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f(\boldsymbol{x})" /> が <InlineMath math="C^2" /> 級であり、<InlineMath math="\boldsymbol{a}" /> が <InlineMath math="f" /> の臨界点（<InlineMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0}" />）であるとする。
                    <InlineMath math="\boldsymbol{a}" /> におけるヘッセ行列を <InlineMath math="H = H(\boldsymbol{a})" /> とおく。このとき、
                </p>
                <ol className="list-decimal pl-6 space-y-2 mt-2">
                    <li><InlineMath math="H" /> が<strong>正定値行列</strong>（すべての固有値が正）ならば、<InlineMath math="f" /> は <InlineMath math="\boldsymbol{a}" /> で<strong>狭義の極小値</strong>をとる。</li>
                    <li><InlineMath math="H" /> が<strong>負定値行列</strong>（すべての固有値が負）ならば、<InlineMath math="f" /> は <InlineMath math="\boldsymbol{a}" /> で<strong>狭義の極大値</strong>をとる。</li>
                    <li><InlineMath math="H" /> が<strong>不定値行列</strong>（正の固有値と負の固有値の両方を持つ）ならば、<InlineMath math="f" /> は <InlineMath math="\boldsymbol{a}" /> で<strong>鞍点</strong>（極値ではない臨界点）をとる。</li>
                    <li><InlineMath math="H" /> が半正定値または半負定値（固有値に <InlineMath math="0" /> を含むが符号の混在はない）の場合、この条件だけでは判定できない。</li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-1 より、臨界点 <InlineMath math="\boldsymbol{a}" /> の近くの <InlineMath math="\boldsymbol{h}" /> に対して、ある <InlineMath math="\theta \in (0, 1)" /> が存在して</p>
                <BlockMath math="f(\boldsymbol{a} + \boldsymbol{h}) - f(\boldsymbol{a}) = \dfrac{1}{2}\boldsymbol{h}^T H(\boldsymbol{a} + \theta\boldsymbol{h})\boldsymbol{h}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">(i) <InlineMath math="H = H(\boldsymbol{a})" /> が正定値のとき。2次形式 <InlineMath math="\boldsymbol{h}^TH\boldsymbol{h}" /> は単位球面 <InlineMath math="\|\boldsymbol{h}\| = 1" />（有界閉集合）上の連続関数であるから最小値 <InlineMath math="m" /> をとり、正定値性より <InlineMath math="m > 0" /> である。<InlineMath math="f" /> は <InlineMath math="C^2" /> 級であるから <InlineMath math="H(\boldsymbol{x})" /> の各成分は連続であり、ある <InlineMath math="\delta > 0" /> が存在して <InlineMath math="\|\boldsymbol{h}\| < \delta" /> のとき、<InlineMath math="H(\boldsymbol{a} + \theta\boldsymbol{h})" /> の各成分と <InlineMath math="H" /> の各成分の差が十分小さく、<InlineMath math="\left|\boldsymbol{h}^T\bigl(H(\boldsymbol{a} + \theta\boldsymbol{h}) - H\bigr)\boldsymbol{h}\right| \leq \dfrac{m}{2}\|\boldsymbol{h}\|^2" /> となる。したがって <InlineMath math="\boldsymbol{h} \neq \boldsymbol{0}" />、<InlineMath math="\|\boldsymbol{h}\| < \delta" /> では</p>
                <BlockMath math="\begin{aligned} f(\boldsymbol{a} + \boldsymbol{h}) - f(\boldsymbol{a}) &\geq \dfrac{1}{2}\left(m\|\boldsymbol{h}\|^2 - \dfrac{m}{2}\|\boldsymbol{h}\|^2\right) \\ &= \dfrac{m}{4}\|\boldsymbol{h}\|^2 > 0 \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="\boldsymbol{a}" /> は狭義の極小点である。</p>
                <p className="mt-2">(ii) <InlineMath math="H" /> が負定値のとき。<InlineMath math="-f" /> に (i) を適用すればよい。</p>
                <p className="mt-2">(iii) <InlineMath math="H" /> が不定値のとき。正の固有値 <InlineMath math="\lambda_+ > 0" /> の固有ベクトル <InlineMath math="\boldsymbol{v}_+" /> と、負の固有値 <InlineMath math="\lambda_- < 0" /> の固有ベクトル <InlineMath math="\boldsymbol{v}_-" />（ともに単位ベクトル）をとる。<InlineMath math="\boldsymbol{h} = t\boldsymbol{v}_+" /> に対して <InlineMath math="\dfrac{1}{2}\boldsymbol{h}^TH\boldsymbol{h} = \dfrac{\lambda_+}{2}t^2 > 0" /> であり、(i) と同様の評価により、<InlineMath math="|t|" /> が小さいとき <InlineMath math="f(\boldsymbol{a} + t\boldsymbol{v}_+) - f(\boldsymbol{a}) > 0" /> となる。同様に <InlineMath math="f(\boldsymbol{a} + t\boldsymbol{v}_-) - f(\boldsymbol{a}) < 0" /> である。よって <InlineMath math="\boldsymbol{a}" /> はどの近傍にも <InlineMath math="f" /> が <InlineMath math="f(\boldsymbol{a})" /> より大きい点と小さい点をもつので、極値ではない（鞍点）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理の使い方を、定値性の判定が簡単にできる例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (ヘッセ行列による判定)">
                <p><InlineMath math="f(x,y) = x^2 + 2xy + 3y^2" /> の原点は臨界点で、<InlineMath math="H = \begin{pmatrix}2 & 2 \\ 2 & 6\end{pmatrix}" /> である。固有方程式 <InlineMath math="\lambda^2 - 8\lambda + 8 = 0" /> より <InlineMath math="\lambda = 4 \pm 2\sqrt{2}" /> はともに正であるから <InlineMath math="H" /> は正定値であり、Theorem 6.2-1 より原点は狭義の極小点である。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="f=x^2+2xy+3y^2" /> は、ヘッセ行列が正定値なので、原点で狭義の極小になる。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">判定できない場合も調べます。</p>

            <ContentBox type="example" title="Example 6.2-4 (判定できない場合)">
                <p><InlineMath math="f(x,y) = x^4 + y^4" /> の原点では <InlineMath math="H = \begin{pmatrix}0 & 0 \\ 0 & 0\end{pmatrix}" /> となり、Theorem 6.2-1 は適用できない。しかし直接、<InlineMath math="f(x,y) \geq 0 = f(0,0)" /> から原点が極小点であることが分かる。一方、<InlineMath math="f(x,y) = x^4 - y^4" /> の原点でも <InlineMath math="H = O" /> であるが、<InlineMath math="x" /> 軸上では <InlineMath math="f > 0" />、<InlineMath math="y" /> 軸上では <InlineMath math="f < 0" /> であるから、鞍点である。ヘッセ行列が半定値のときは、定理だけでは判定できない。</p>
            </ContentBox>

            <p>
                テイラー展開の観点から、この定理の意味をもう一度整理しておきます。
            </p>

            <ContentBox type="remark" title="テイラー展開による直感的理解">
                <p className="leading-relaxed">
                    この定理の意味は、多変数の2次テイラー展開（Theorem 6.1-1）を考えると明白になります。
                    臨界点 <InlineMath math="\boldsymbol{a}" /> の近くで <InlineMath math="\boldsymbol{x} = \boldsymbol{a} + \boldsymbol{h}" /> とおくと、<InlineMath math="\nabla f(\boldsymbol{a}) = \boldsymbol{0}" /> なので、
                </p>
                <BlockMath math="f(\boldsymbol{a} + \boldsymbol{h}) \approx f(\boldsymbol{a}) + \frac{1}{2} \boldsymbol{h}^T H \boldsymbol{h}" />
                <p className="leading-relaxed">
                    と近似されます（2次の項が主役になる）。
                    ここで <InlineMath math="Q(\boldsymbol{h}) = \boldsymbol{h}^T H \boldsymbol{h}" /> は<strong>2次形式</strong>です。
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li><InlineMath math="H" /> が正定値（<InlineMath math="Q(\boldsymbol{h}) > 0" />）：どの方向に <InlineMath math="\boldsymbol{h}" /> を動かしても <InlineMath math="f" /> は増加する。<InlineMath math="\boldsymbol{a}" /> はお椀の底（極小）。</li>
                    <li><InlineMath math="H" /> が負定値（<InlineMath math="Q(\boldsymbol{h}) < 0" />）：どの方向に <InlineMath math="\boldsymbol{h}" /> を動かしても <InlineMath math="f" /> は減少する。<InlineMath math="\boldsymbol{a}" /> は山の頂上（極大）。</li>
                    <li><InlineMath math="H" /> が不定値：<InlineMath math="Q(\boldsymbol{h})" /> が正になる方向と負になる方向がある。つまり「登る方向」と「下る方向」が混在する馬の鞍（鞍点）。</li>
                </ul>
                <p className="leading-relaxed mt-2">
                    したがって、極値判定とは「2次係数行列であるヘッセ行列の符号を調べる」ことに帰着するのです。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                ここまでで、この節では「臨界点の分類（極値判定）」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「2変数の場合の具体的判定」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>臨界点（<InlineMath math="\nabla f = \boldsymbol{0}" />）は極値の必要条件である（Proposition 6.2-1）。</li>
                    <li>テイラー展開により、臨界点付近の挙動は2次形式 <InlineMath math="\boldsymbol{h}^T H \boldsymbol{h}" /> で近似される。</li>
                    <li>ヘッセ行列 <InlineMath math="H" /> の固有値の符号（正定値、負定値、不定値）によって、極小、極大、鞍点が分類される（Theorem 6.2-1）。</li>
                    <li>ヘッセ行列が正定値・負定値・不定値であるかによって、臨界点が極小・極大・鞍点であることが証明される（Theorem 6.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
