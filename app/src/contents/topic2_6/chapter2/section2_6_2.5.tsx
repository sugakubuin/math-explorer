import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function PeanoExistenceTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ピカール＝リンデレーフの定理は、リプシッツ条件のもとで解の存在と一意性を保証しました。本節では、右辺が連続であるだけでも解は存在することを示します。ただし一意性は失われます。使う道具は、アスコリ＝アルツェラの定理です（実解析）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性が崩れる例</h2>
            <p className="leading-relaxed">まず、連続性だけでは解が1つに決まらないことを確認します。</p>

            <ContentBox type="example" title="Example 2.5-1 (解が複数ある初期値問題)">
                <p><InlineMath math="y' = 3 y^{2/3}" />、<InlineMath math="y(0) = 0" /> を考える。右辺は連続だが、<InlineMath math="y = 0" /> の近くでリプシッツ条件を満たさない。<InlineMath math="y = 0" /> と <InlineMath math="y = x^3" /> はともに解である。さらに任意の <InlineMath math="c \geq 0" /> に対し、<InlineMath math="x \leq c" /> で <InlineMath math="0" />、<InlineMath math="x > c" /> で <InlineMath math="(x - c)^3" /> とした関数も解であり、解は無限にある。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<><InlineMath math="y'=3y^{2/3}" />、<InlineMath math="y(0)=0" /> の解は一意でない。<InlineMath math="y=0" />、<InlineMath math="y=x^3" />、および <InlineMath math="y=0" /> から <InlineMath math="y=(x-c)^3" /> に乗り換えた解がある。</>}>
                <Fig2_5_1 />
            </Figure>
            <p className="leading-relaxed">それでも「少なくとも1つはある」ことはいえます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペアノの定理</h2>
            <p className="leading-relaxed"><InlineMath math="R = \{ (x, y) \mid |x - x_0| \leq a, |y - y_0| \leq b \}" /> とし、<InlineMath math="f" /> は <InlineMath math="R" /> で連続とします。<InlineMath math="\displaystyle M = \max_R |f|" /> とおき、<InlineMath math="M > 0" /> の場合に <InlineMath math="h = \min(a, b/M)" /> とします。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (オイラーの折れ線)">
                <p><InlineMath math="[x_0, x_0 + h]" /> を <InlineMath math="n" /> 等分した点を <InlineMath math="x_0 < x_1 < \cdots < x_n" /> とする。<InlineMath math="y_0" /> から始めて、次の式で値を順に定め、点 <InlineMath math="(x_k, y_k)" /> を線分で結んだ関数 <InlineMath math="\varphi_n" /> を<b>オイラーの折れ線（Euler polygon）</b>という。</p>
                <BlockMath math="y_{k+1} = y_k + f(x_k, y_k) (x_{k+1} - x_k)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-2 (指数関数の折れ線近似)">
                <p><InlineMath math="y' = y" />、<InlineMath math="y(0) = 1" /> では <InlineMath math="y_{k+1} = (1 + h/n) y_k" /> なので、<InlineMath math="\varphi_n(h) = (1 + h/n)^n" /> となる。<InlineMath math="n \to \infty" /> で <InlineMath math="e^h" /> に収束する。</p>
            </ContentBox>
            <p className="leading-relaxed">折れ線の傾きは <InlineMath math="M" /> 以下なので、<InlineMath math="h" /> の選び方から <InlineMath math="R" /> の外へは出ません。これで定理が示せます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (ペアノの存在定理)">
                <p><InlineMath math="f" /> が <InlineMath math="R" /> で連続ならば、初期値問題 <InlineMath math="y' = f(x, y)" />、<InlineMath math="y(x_0) = y_0" /> は、区間 <InlineMath math="[x_0 - h, x_0 + h]" /> で定義された解を少なくとも1つもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右側の区間 <InlineMath math="[x_0, x_0 + h]" /> で示す。左側も同様である。<InlineMath math="M = 0" /> のときは <InlineMath math="y = y_0" /> が解である。<InlineMath math="M > 0" /> とする。</p>
                <p>折れ線 <InlineMath math="\varphi_n" /> の各線分の傾きは絶対値が <InlineMath math="M" /> 以下なので、<InlineMath math="|\varphi_n(x) - \varphi_n(x')| \leq M |x - x'|" /> である。特に <InlineMath math="|\varphi_n(x) - y_0| \leq Mh \leq b" /> で、点は <InlineMath math="R" /> に入る。よって <InlineMath math="(\varphi_n)" /> は一様有界かつ同程度連続である。アスコリ＝アルツェラの定理より、一様収束する部分列があり、極限を <InlineMath math="\varphi" /> とする。</p>
                <p><InlineMath math="x_k \leq x < x_{k+1}" /> のとき <InlineMath math="\psi_n(x) = f(x_k, \varphi_n(x_k))" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\varphi_n(x) = y_0 + \int_{x_0}^{x} \psi_n(t)\, dt" />
                <p><InlineMath math="|t - x_k| \leq h/n" />、<InlineMath math="|\varphi_n(x_k) - \varphi_n(t)| \leq Mh/n" /> である。<InlineMath math="f" /> は <InlineMath math="R" /> で一様連続なので、部分列に沿って <InlineMath math="\psi_n(t)" /> は <InlineMath math="f(t, \varphi(t))" /> に一様収束する。極限をとると次を得る。</p>
                <BlockMath math="\varphi(x) = y_0 + \int_{x_0}^{x} f(t, \varphi(t))\, dt" />
                <p>微分積分学の基本定理より、<InlineMath math="\varphi" /> は初期値問題の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明では部分列を取り出しています。一意性がないので、折れ線の列全体が収束するとは限りません。</p>

            <ContentBox type="example" title="Example 2.5-3 (折れ線が拾う解)">
                <p>Example 2.5-1 の問題では、<InlineMath math="y_0 = 0" /> から始めると <InlineMath math="f = 0" /> なので、折れ線は常に <InlineMath math="\varphi_n = 0" /> である。定理の構成で得られるのは解 <InlineMath math="y = 0" /> であり、<InlineMath math="y = x^3" /> は現れない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の存在定理の比較</h2>
            <p className="leading-relaxed">一意性があれば、事情はよくなります。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (一意性があるときの折れ線の収束)">
                <p>初期値問題の解が <InlineMath math="[x_0, x_0 + h]" /> でただ1つならば、オイラーの折れ線の列全体がその解に一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>収束しないと仮定すると、ある <InlineMath math="\varepsilon > 0" /> と部分列があって、解 <InlineMath math="\varphi" /> との差の最大値が <InlineMath math="\varepsilon" /> 以上である。この部分列も一様有界かつ同程度連続なので、さらに一様収束する部分列をもつ。定理の証明と同じく、その極限は解である。一意性より極限は <InlineMath math="\varphi" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この系は、数値計算のオイラー法が、一意性のある問題では正しい解に近づくことを保証します。</p>

            <ContentBox type="remark" title="存在と一意性の役割">
                <p>ペアノの定理は存在だけを、ピカール＝リンデレーフの定理は存在と一意性を保証します。モデルの方程式で一意性が崩れると、初期状態から未来が決まりません。右辺がリプシッツ連続かどうかを確かめることには、このような意味があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>右辺が連続ならば、初期値問題の解は存在する。</li>
                    <li>リプシッツ条件がなければ、解は1つとは限らない。</li>
                    <li>証明は、オイラーの折れ線とアスコリ＝アルツェラの定理による。</li>
                    <li>解が一意ならば、折れ線全体が解に収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
