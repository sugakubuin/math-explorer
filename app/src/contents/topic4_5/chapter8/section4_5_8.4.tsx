import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_4_1 } from '../figures/Figures';

export default function SubgradientMethod() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分できない凸関数にも、勾配法の考え方は使えます。勾配の代わりに劣勾配をとるのです。ただし関数値は単調に下がらないので、別の指標で収束を測ります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣勾配は定義からすぐ求まることが多く、1回の反復の計算は軽くて済みます。その代わり、劣勾配の逆向きが、関数を下げる向きになるとは限りません。ここが勾配法との大きな違いです。</p>
            <p className="leading-relaxed">それでも、刻み幅を適切に選べば収束が保証されます。</p>
            <p className="leading-relaxed">目的関数が尖っていても、実行可能な集合への射影と組み合わせれば、同じ形の反復を作れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">射影劣勾配法</h2>

            <ContentBox type="definition" title="Definition 8.4-1 (射影劣勾配法)">
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{R}^n" /> 上の有限な凸関数、<InlineMath math="C" /> を空でない閉凸集合とする。<InlineMath math="x_0 \in C" /> と刻み幅 <InlineMath math="t_k > 0" /> に対し、<InlineMath math="g_k \in \partial f(x_k)" /> を選んで</p>
                <BlockMath math="x_{k+1} = P_C(x_k - t_kg_k)" />
                <p>とする反復を<b>射影劣勾配法（projected subgradient method）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.4-1 (関数値は増えることがある)">
                <p><InlineMath math="f(x) = |x|" />、<InlineMath math="C = \mathbb{R}" />、<InlineMath math="x_0 = 0.5" />、<InlineMath math="t_k = 1" /> とすると、<InlineMath math="x_1 = -0.5" />、<InlineMath math="x_2 = 0.5" /> と振動し、最小点に収束しない。刻み幅を小さくしていく必要がある。</p>
            </ContentBox>

            <Figure label="Figure 8.4-1" caption={<>劣勾配法の振動。</>}>
                <Fig8_4_1 />
            </Figure>
            <p className="leading-relaxed">収束の解析は、最適解までの距離を追跡します。以下、最小値 <InlineMath math="f^*_C" /> が点 <InlineMath math="\bar{x} \in C" /> で達成されるとします。</p>

            <ContentBox type="lemma" title="Lemma 8.4-1 (基本不等式)">
                <p>射影劣勾配法の反復は、次を満たす。</p>
                <BlockMath math="\begin{aligned} \|x_{k+1} - \bar{x}\|^2 &\le \|x_k - \bar{x}\|^2 \\ &\quad - 2t_k(f(x_k) - f^*_C) \\ &\quad + t_k^2\|g_k\|^2 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射影は非拡大（Theorem 2.1-3）で <InlineMath math="P_C\bar{x} = \bar{x}" /> なので、左辺は <InlineMath math="\|x_k - t_kg_k - \bar{x}\|^2" /> 以下である。これを展開し、<InlineMath math="\langle g_k, x_k - \bar{x}\rangle \ge f(x_k) - f(\bar{x})" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">解析の鍵は、関数値ではなく解までの距離を見ることです。劣勾配の不等式から、刻み幅が適切なら、解に近づくことが保証されます。射影が非拡大であることも使います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">刻み幅と収束の速さ</h2>

            <ContentBox type="theorem" title="Theorem 8.4-1 (最良値の評価)">
                <p><InlineMath math="\|g_k\| \le G" />、<InlineMath math="\|x_0 - \bar{x}\| \le R" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\min_{k<N}f(x_k) - f^*_C \le \frac{R^2 + G^2\sum_{k<N}t_k^2}{2\sum_{k<N}t_k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 8.4-1 を <InlineMath math="k < N" /> で足すと、距離の項が打ち消し合って</p>
                <BlockMath math="2\sum_{k<N}t_k(f(x_k) - f^*_C) \le R^2 + G^2\sum_{k<N}t_k^2" />
                <p>となる。左辺の <InlineMath math="f(x_k)" /> を最小値に置き換える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この評価から、刻み幅の選び方がわかります。</p>

            <ContentBox type="corollary" title="Corollary 8.4-1 (刻み幅の選び方)">
                <p>Theorem 8.4-1 の仮定のもとで次が成り立つ。</p>
                <p>(1) <InlineMath math="t_k \to 0" /> かつ <InlineMath math="\displaystyle \sum t_k = \infty" /> ならば、最良値は <InlineMath math="f^*_C" /> に収束する。</p>
                <p>(2) 反復回数 <InlineMath math="N" /> を決めて <InlineMath math="t_k = R/(G\sqrt{N})" /> とすると、次が成り立つ。</p>
                <BlockMath math="\min_{k<N}f(x_k) - f^*_C \le \frac{RG}{\sqrt{N}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="t_k \to 0" /> と <InlineMath math="\displaystyle \sum t_k = \infty" /> より、<InlineMath math="\displaystyle \sum t_k^2/\sum t_k \to 0" /> である。右辺は <InlineMath math="0" /> に収束する。(2) 右辺に代入する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">刻み幅を固定すると、速く進みますが、解の近くで一定の誤差が残ります。だんだん小さくすると、収束しますが遅くなります。この二律背反が、劣勾配法の特徴です。</p>
            <p className="leading-relaxed">実際の計算では、これまでで最も良い値をもつ点を記録しておきます。値が単調でないため、最後の点が最良とは限らないからです。</p>

            <p className="leading-relaxed">最小値が既知の場合には、さらに簡単な選び方があります。</p>

            <ContentBox type="example" title="Example 8.4-2 (ポリャックの刻み幅)">
                <p>最小値 <InlineMath math="f^*_C" /> がわかっている場合、<InlineMath math="t_k = (f(x_k) - f^*_C)/\|g_k\|^2" /> とする。Lemma 8.4-1 より</p>
                <BlockMath math="\|x_{k+1} - \bar{x}\|^2 \le \|x_k - \bar{x}\|^2 - \frac{(f(x_k) - f^*_C)^2}{\|g_k\|^2}" />
                <p>となるので、距離は単調に減り、<InlineMath math="f(x_k) \to f^*_C" /> である。<InlineMath math="f(x) = |x|" /> では、1回で最小点に到達する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="速さの限界">
                <p>上の評価で誤差を <InlineMath math="\varepsilon" /> 以下と保証するには、<InlineMath math="1/\varepsilon^2" /> に比例する回数の反復が必要になります。精度を1桁上げると、回数は100倍です。次節の分割法は、関数が滑らかな部分をもつといった構造を利用します。</p>
            </ContentBox>
            <p className="leading-relaxed">劣勾配法は適用範囲が広い反面、収束は速くありません。次節では、問題の構造を利用して、より速く収束する分割法を調べます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影劣勾配法は、劣勾配の逆向きに進んで制約集合に射影する（Definition 8.4-1）。</li>
                    <li>関数値は単調とは限らず、最良値で収束を評価する（Theorem 8.4-1）。</li>
                    <li>適切な刻み幅で、<InlineMath math="N" /> 回の反復の誤差は <InlineMath math="1/\sqrt{N}" /> の程度になる（Corollary 8.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
