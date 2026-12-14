import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MoreauDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">部分空間では、どのベクトルも、その部分空間の成分と直交成分に分解できました。モローの分解定理は、これを凸関数とその共役の組に広げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">射影は、指示関数の近接作用素でした。部分空間への射影と直交補空間への射影を足すと、もとのベクトルに戻ります。この事実を、一般の凸関数に広げることができるでしょうか。</p>
            <p className="leading-relaxed">1次元の絶対値で考えると、点は、しきい値処理した値と、区間に射影した値の和になります。このように、片方は大きい部分を、もう片方は小さい部分を受けもちます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分解定理</h2>

            <ContentBox type="theorem" title="Theorem 8.2-1 (モローの分解定理)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="\gamma > 0" /> とすると、すべての <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="x = \mathrm{prox}_{\gamma f}(x) + \gamma\,\mathrm{prox}_{f^*/\gamma}(x/\gamma)" />
                <p>とくに <InlineMath math="x = \mathrm{prox}_f x + \mathrm{prox}_{f^*}x" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = \mathrm{prox}_{\gamma f}x" />、<InlineMath math="q = (x - p)/\gamma" /> とする。Proposition 8.1-1 より <InlineMath math="q \in \partial f(p)" /> である。Theorem 5.4-2 より <InlineMath math="p \in \partial f^*(q)" /> となる。<InlineMath math="p = x - \gamma q" /> なので、これは</p>
                <BlockMath math="\gamma\Bigl(\frac{x}{\gamma} - q\Bigr) \in \partial f^*(q)" />
                <p>と書ける。Proposition 8.1-1 より、これは <InlineMath math="q = \mathrm{prox}_{f^*/\gamma}(x/\gamma)" /> を意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">1次元の例で分解の様子を見ます。</p>

            <ContentBox type="example" title="Example 8.2-1 (絶対値の場合)">
                <p><InlineMath math="f = |\cdot|" /> では <InlineMath math="f^* = \delta_{[-1,1]}" /> である。分解は、<InlineMath math="x" /> を「しきい値処理した値」と「<InlineMath math="[-1,1]" /> への射影」に分ける。<InlineMath math="x = 3" /> なら <InlineMath math="3 = 2 + 1" />、<InlineMath math="x = 0.5" /> なら <InlineMath math="0.5 = 0 + 0.5" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分解定理によれば、点は、近接点と、共役の側の近接点の和に分かれます。片方が計算できれば、引き算だけでもう片方が求まります。しかも2つの成分は、劣勾配の関係で結ばれています。</p>
            <p className="leading-relaxed">この定理は、共役の近接作用素を新たに導く必要がないことを意味します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">射影との関係</h2>
            <p className="leading-relaxed">錐の指示関数に適用すると、直交分解の一般化になります。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (錐への分解)">
                <p><InlineMath math="K" /> を閉凸錐とする。すべての <InlineMath math="x" /> は</p>
                <BlockMath math="x = P_Kx + P_{K^\circ}x" />
                <p>と分解され、<InlineMath math="\langle P_Kx, P_{K^\circ}x\rangle = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = \delta_K" /> では <InlineMath math="f^* = \delta_{K^\circ}" />（Example 5.2-3）なので、分解式は Theorem 8.2-1 である。<InlineMath math="p = P_Kx" />、<InlineMath math="q = x - p" /> とすると、Proposition 8.1-1 より <InlineMath math="q \in \partial\delta_K(p)" /> である。Theorem 5.1-1 の等号 <InlineMath math="\delta_K(p) + \delta_{K^\circ}(q) = \langle p, q\rangle" /> の左辺は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">代表的な錐の場合を確かめます。</p>

            <ContentBox type="example" title="Example 8.2-2 (部分空間と象限)">
                <p><InlineMath math="K = V" /> が部分空間なら <InlineMath math="K^\circ = V^\perp" /> で、通常の直交分解になる。<InlineMath math="K = \mathbb{R}^n_+" /> なら、<InlineMath math="x" /> を正の部分 <InlineMath math="\max(x,0)" /> と負の部分 <InlineMath math="\min(x,0)" /> に分ける式である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">錐の場合には、2つの成分は直交します。線形代数学の直交分解は、錐が部分空間である特別な場合にあたります。凸錐に広げると、非負の部分と非正の部分への分解なども含まれます。</p>
            <p className="leading-relaxed">分解は点だけのものではありません。モロー包絡の値についても、同じような恒等式が成り立ちます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">包絡の分解</h2>
            <p className="leading-relaxed">分解は、モロー包絡の値についても成り立ちます。</p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (包絡の恒等式)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" /> に対して次が成り立つ。</p>
                <BlockMath math="e_1f(x) + e_1f^*(x) = \frac12\|x\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = \mathrm{prox}_fx" />、<InlineMath math="q = x - p = \mathrm{prox}_{f^*}x" /> とする。<InlineMath math="q \in \partial f(p)" /> なので <InlineMath math="f(p) + f^*(q) = \langle p, q\rangle" /> である。左辺は</p>
                <BlockMath math="f(p) + \frac12\|q\|^2 + f^*(q) + \frac12\|p\|^2" />
                <p>で、<InlineMath math="\|p + q\|^2/2" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="計算上の効用">
                <p>分解定理により、<InlineMath math="f" /> と <InlineMath math="f^*" /> の一方の近接作用素が計算できれば、他方も計算できます。ノルムの近接作用素が、双対ノルムの球への射影から得られるのはその例です。主問題と双対問題のどちらでアルゴリズムを組むかを、自由に選べます。</p>
            </ContentBox>
            <p className="leading-relaxed">分解定理は、理論の対称性を示すと同時に、計算の手間を減らす道具です。次節では、具体的な近接作用素の公式をまとめます。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="x" /> は、<InlineMath math="f" /> と <InlineMath math="f^*" /> の近接点の和に分解される（Theorem 8.2-1）。</li>
                    <li>閉凸錐では、直交する2成分への射影の和になる（Corollary 8.2-1）。</li>
                    <li>2つの包絡の和は <InlineMath math="\|x\|^2/2" /> である（Proposition 8.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
