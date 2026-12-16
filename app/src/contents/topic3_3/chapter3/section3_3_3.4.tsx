import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function FatouLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                単調収束定理は増大列に対する結果でした。単調でない非負値関数の列では、極限と積分を交換できるとは限りません（Example 3.3-2）。それでも、一方向の不等式は常に成り立ちます。これがファトゥの補題で、§3.6 の優収束定理の証明の土台になります。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ファトゥの補題</h2>

            <p className="leading-relaxed">
                単調でない列も、「その先の下限」をとれば増大列になります。この増大列に単調収束定理を適用します。
            </p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (ファトゥの補題)">
                <p><InlineMath math="f_n: X \to [0, \infty]" /> を可測関数の列とすると、次が成り立つ。</p>
                <BlockMath math="\int \liminf_{n \to \infty} f_n \, d\mu \le \liminf_{n \to \infty} \int f_n \, d\mu" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle g_n = \inf_{k \ge n} f_k" /> とおく。<InlineMath math="g_n" /> は非負値可測関数（Theorem 2.2-1）の増大列で、定義より <InlineMath math="\displaystyle g_n \uparrow \liminf_n f_n" /> である。<InlineMath math="k \ge n" /> ならば <InlineMath math="g_n \le f_k" /> なので、Proposition 3.2-1 (1) より</p>
                <BlockMath math="\int g_n \, d\mu \le \inf_{k \ge n} \int f_k \, d\mu" />
                <p>である。<InlineMath math="n \to \infty" /> とすると、左辺は単調収束定理（Theorem 3.3-1）より <InlineMath math="\int \liminf f_n" /> に収束し、右辺は <InlineMath math="\liminf \int f_n" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                不等号が等号にならない典型例は、積分の「質量」が無限遠や1点に逃げていく列です。
            </p>

            <ContentBox type="example" title="Example 3.4-1 (等号が成立しない例（質量の逃亡）)">
                <p>(1) <InlineMath math="f_n = \mathbf{1}_{[n, n + 1]}" /> は各点で <InlineMath math="0" /> に収束するので、左辺は <InlineMath math="\int 0 = 0" /> である。右辺は <InlineMath math="\liminf 1 = 1" /> であり、<InlineMath math="0 < 1" /> である。質量 <InlineMath math="1" /> が右へ逃げていく。</p>
                <p>(2) <InlineMath math="f_n = n \mathbf{1}_{(0, 1/n)}" /> は、各 <InlineMath math="x" /> について <InlineMath math="n > 1/x" /> で <InlineMath math="f_n(x) = 0" /> となるので、各点で <InlineMath math="0" /> に収束する（<InlineMath math="x \le 0" /> では常に <InlineMath math="0" />）。一方 <InlineMath math="\int f_n = n \cdot \frac{1}{n} = 1" /> なので、ここでも左辺 <InlineMath math="0" />、右辺 <InlineMath math="1" /> となる。質量が原点に集中して消える。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>質量の逃亡。<InlineMath math="f_n=n\mathbf{1}_{(0,1/n)}" /> は各点で <InlineMath math="0" /> に収束するが、積分はつねに <InlineMath math="1" /> である。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">交互に入れ替わる列でも、不等式が等号にならないことを見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (交互に入れ替わる列)">
                <p><InlineMath math="n" /> が偶数のとき <InlineMath math="f_n = \mathbf{1}_{[0, 1]}" />、奇数のとき <InlineMath math="f_n = \mathbf{1}_{[1, 2]}" /> とする。<InlineMath math="x" /> を固定すると、<InlineMath math="f_n(x)" /> は2つの値 <InlineMath math="\mathbf{1}_{[0, 1]}(x)" /> と <InlineMath math="\mathbf{1}_{[1, 2]}(x)" /> を交互にとるので、</p>
                <BlockMath math="\liminf_{n \to \infty} f_n = \min\{\mathbf{1}_{[0, 1]}, \mathbf{1}_{[1, 2]}\} = \mathbf{1}_{\{1\}}" />
                <p>である。左辺は <InlineMath math="\lambda(\{1\}) = 0" />、右辺は <InlineMath math="\liminf 1 = 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非負性の役割と応用</h2>

            <p className="leading-relaxed">
                ファトゥの補題では、関数が非負であることが本質的です。符号を反転させた列で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (非負性が必要な例)">
                <p><InlineMath math="f_n = -\mathbf{1}_{[n, n + 1]}" /> とする。各点で <InlineMath math="f_n \to 0" /> なので <InlineMath math="\liminf f_n = 0" /> であり、その積分は <InlineMath math="0" /> である。一方 <InlineMath math="\int f_n = -1" /> なので <InlineMath math="\liminf \int f_n = -1" /> である。</p>
                <BlockMath math="\int \liminf_{n \to \infty} f_n = 0 > -1 = \liminf_{n \to \infty} \int f_n" />
                <p>となり、ファトゥの補題の不等式は成り立たない（負の値をとる関数の積分は §3.5 で定義するが、ここでは <InlineMath math="\int f_n = -\int \mathbf{1}_{[n, n + 1]}" /> と考える）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ファトゥの補題の典型的な使い方は、積分の上界を極限関数に受け継がせることです。
            </p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (極限の積分の評価)">
                <p><InlineMath math="f_n, f: X \to [0, \infty]" /> を可測関数とし、<InlineMath math="f_n \to f" /> a.e.、かつすべての <InlineMath math="n" /> について <InlineMath math="\int f_n \, d\mu \le M" /> とする。このとき <InlineMath math="\int f \, d\mu \le M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零集合 <InlineMath math="N" /> で、<InlineMath math="x \notin N" /> ならば <InlineMath math="f_n(x) \to f(x)" /> となるものをとる。<InlineMath math="N" /> の外では <InlineMath math="f = \liminf f_n" /> なので、<InlineMath math="f \mathbf{1}_{N^c} = (\liminf f_n) \mathbf{1}_{N^c}" /> である。加法性（Corollary 3.3-1）と Proposition 3.2-1 (3) より、非負値可測関数 <InlineMath math="h" /> について <InlineMath math="\displaystyle \int h = \int h \mathbf{1}_{N^c} + \int_N h = \int h \mathbf{1}_{N^c}" /> なので、</p>
                <BlockMath math="\int f = \int \liminf_{n \to \infty} f_n \le \liminf_{n \to \infty} \int f_n \le M" />
                <p>である（不等号はファトゥの補題）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                積分の上界は受け継がれますが、積分の値そのものが受け継がれるとは限りません。
            </p>

            <ContentBox type="example" title="Example 3.4-4 (積分の有界性の遺伝)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f_n(x) = nx^{n-1}" /> とする。Theorem 3.2-1 より <InlineMath math="\displaystyle \int_{[0, 1]} f_n \, d\lambda = [x^n]_0^1 = 1" /> である。<InlineMath math="0 \le x < 1" /> では <InlineMath math="nx^{n-1} \to 0" /> なので（比 <InlineMath math="\frac{(n + 1)x^n}{nx^{n-1}} \to x < 1" />）、<InlineMath math="f_n \to 0" /> a.e. である。Corollary 3.4-1 より極限の積分は <InlineMath math="1" /> 以下であり、実際は <InlineMath math="0" /> である。質量 <InlineMath math="1" /> は <InlineMath math="x = 1" /> の近くに集中して消えている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ファトゥの補題を使うときに迷いやすいのは、不等号の向きです。
            </p>

            <ContentBox type="remark" title="ファトゥの補題の名称と使いどころ">
                <p>補題の名はフランスの数学者ファトゥ（1906年）に由来します。不等号の向きは、Example 3.4-1 のような「質量の逃亡」を思い浮かべると覚えやすくなります。極限をとると質量は失われることはあっても増えることはないので、「極限の積分」は「積分の極限」以下です。下極限（<InlineMath math="\liminf" />）を使うのは、関数列や積分の列が収束しない場合にも主張を意味あるものにするためです。ファトゥの補題は、収束を仮定せずに使える点で、単調収束定理や優収束定理よりも適用範囲が広い道具です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ファトゥの補題」を学びました。大切な点を次に整理します。続く §3.5 では「ルベーグ可積分」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非負値可測関数の列について <InlineMath math="\int \liminf f_n \le \liminf \int f_n" /> が成り立つ（ファトゥの補題）。証明は <InlineMath math="\displaystyle \inf_{k \ge n} f_k" /> に単調収束定理を適用する。</li>
                    <li>等号は一般に成り立たない。質量が無限遠や1点に逃げる列が反例である。</li>
                    <li>非負性の仮定は外せない。</li>
                    <li>積分が一様に <InlineMath math="M" /> 以下の列の概収束極限は、積分が <InlineMath math="M" /> 以下である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
