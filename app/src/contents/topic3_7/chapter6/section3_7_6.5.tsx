import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SlutskyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">統計学では、未知の定数を推定値で置き換えた量の分布を知りたいことがよくあります。分布収束する列と、定数に確率収束する列を組み合わせるのが、本節のスルツキーの定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像と近い列</h2>
            <p className="leading-relaxed">分布収束は、有界連続関数の期待値の収束と同値でした（Theorem 6.4-3）。これから次の事実がすぐに従います。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (分布収束の連続写像定理)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> で <InlineMath math="g" /> が連続ならば、<InlineMath math="g(X_n) \xrightarrow{d} g(X)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h" /> を有界連続関数とすると、<InlineMath math="h \circ g" /> も有界連続である。よって Theorem 6.4-3 より <InlineMath math="E[h(g(X_n))] \to E[h(g(X))]" /> となる。再び Theorem 6.4-3 より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、差が確率収束で <InlineMath math="0" /> になる2つの列は、同じ分布に収束することを示します。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (近い列の分布収束)">
                <p><InlineMath math="X_n \xrightarrow{d} X" /> かつ <InlineMath math="Z_n - X_n \xrightarrow{P} 0" /> ならば、<InlineMath math="Z_n \xrightarrow{d} X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> の分布関数 <InlineMath math="F" /> の連続点 <InlineMath math="x" /> をとる。任意の <InlineMath math="\varepsilon > 0" /> に対し、次の包含関係から不等式を得る。</p>
                <BlockMath math="\begin{aligned} P(Z_n \leq x) &\leq P(X_n \leq x + \varepsilon) \\ &\quad + P(|Z_n - X_n| > \varepsilon) \end{aligned}" />
                <p><InlineMath math="x + \varepsilon" /> を <InlineMath math="F" /> の連続点に選んで <InlineMath math="n \to \infty" /> とすると <InlineMath math="\displaystyle \limsup P(Z_n \leq x) \leq F(x + \varepsilon)" /> である。同様に <InlineMath math="\displaystyle \liminf P(Z_n \leq x) \geq F(x - \varepsilon)" /> を得る。<InlineMath math="\varepsilon \to 0" /> とすれば、<InlineMath math="x" /> は連続点なので <InlineMath math="P(Z_n \leq x) \to F(x)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題が、定理の証明の中心です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スルツキーの定理</h2>
            <p className="leading-relaxed">分布収束する2つの列の和は、一般には分布収束するとは限りません。同時分布の情報が足りないからです。一方が定数に収束する場合は問題ありません。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (スルツキーの定理)">
                <p><InlineMath math="X_n \xrightarrow{d} X" />、<InlineMath math="Y_n \xrightarrow{P} c" />（<InlineMath math="c" /> は定数）ならば、次が成り立つ。</p>
                <p>(1) <InlineMath math="X_n + Y_n \xrightarrow{d} X + c" /></p>
                <p>(2) <InlineMath math="Y_n X_n \xrightarrow{d} c X" /></p>
                <p>(3) <InlineMath math="c \neq 0" /> ならば <InlineMath math="X_n / Y_n \xrightarrow{d} X / c" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 6.5-1 より <InlineMath math="X_n + c \xrightarrow{d} X + c" /> である。<InlineMath math="(X_n + Y_n) - (X_n + c) = Y_n - c \xrightarrow{P} 0" /> なので、Lemma 6.5-1 を使う。</p>
                <p>(2) <InlineMath math="cX_n \xrightarrow{d} cX" /> である。<InlineMath math="(Y_n - c) X_n \xrightarrow{P} 0" /> を示せばよい。<InlineMath math="\pm M" /> を <InlineMath math="|X|" /> の分布関数の連続点とすると <InlineMath math="\displaystyle \limsup P(|X_n| > M) \leq P(|X| > M)" /> である。<InlineMath math="\varepsilon > 0" /> に対し次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &P(|(Y_n - c) X_n| > \varepsilon) \\ &\quad \leq P(|X_n| > M) + P(|Y_n - c| > \varepsilon/M) \end{aligned}" />
                <p>極限をとると上極限は <InlineMath math="P(|X| > M)" /> 以下で、<InlineMath math="M" /> を大きくすれば <InlineMath math="0" /> に近づく。</p>
                <p>(3) <InlineMath math="1/Y_n \xrightarrow{P} 1/c" /> なので、(2) を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">典型的な使い方は、標準偏差を推定値に置き換えることです。</p>

            <ContentBox type="example" title="Example 6.5-1 (スチューデント化)">
                <p>独立同分布で平均 <InlineMath math="\mu" />、分散 <InlineMath math="\sigma^2 > 0" /> の列について、中心極限定理より <InlineMath math="\sqrt{n}(\bar{X}_n - \mu)/\sigma" /> は標準正規分布に分布収束する。標本分散 <InlineMath math="s_n^2" /> は大数の法則により <InlineMath math="\sigma^2" /> に確率収束する。よって (3) より、<InlineMath math="\sqrt{n}(\bar{X}_n - \mu)/s_n" /> も標準正規分布に分布収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デルタ法</h2>
            <p className="leading-relaxed">推定量を滑らかな関数で変換したときの極限分布も、同じ道具で求まります。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (デルタ法)">
                <p><InlineMath math="\sqrt{n}(T_n - \theta) \xrightarrow{d} Z" /> とし、<InlineMath math="g" /> は <InlineMath math="\theta" /> で微分可能とする。このとき次が成り立つ。</p>
                <BlockMath math="\sqrt{n} \bigl( g(T_n) - g(\theta) \bigr) \xrightarrow{d} g'(\theta) Z" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t \neq \theta" /> で <InlineMath math="r(t) = (g(t) - g(\theta))/(t - \theta) - g'(\theta)" />、<InlineMath math="r(\theta) = 0" /> とおくと、<InlineMath math="r" /> は <InlineMath math="\theta" /> で連続である。まず <InlineMath math="T_n - \theta = n^{-1/2} \cdot \sqrt{n}(T_n - \theta)" /> なので、Theorem 6.5-1 (2) より <InlineMath math="T_n - \theta \xrightarrow{d} 0" />、したがって確率収束する。よって <InlineMath math="r(T_n) \xrightarrow{P} 0" /> である。次の等式にスルツキーの定理を使う。</p>
                <BlockMath math="\begin{aligned} &\sqrt{n} (g(T_n) - g(\theta)) \\ &\quad = \bigl( g'(\theta) + r(T_n) \bigr) \sqrt{n} (T_n - \theta) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="Z" /> が平均 <InlineMath math="0" />、分散 <InlineMath math="\tau^2" /> の正規分布なら、極限は分散 <InlineMath math="g'(\theta)^2 \tau^2" /> の正規分布です。</p>

            <ContentBox type="example" title="Example 6.5-2 (対数変換)">
                <p><InlineMath math="\mu > 0" /> とし、<InlineMath math="g = \log" /> とする。中心極限定理とデルタ法より、<InlineMath math="\sqrt{n}(\log \bar{X}_n - \log \mu)" /> は分散 <InlineMath math="\sigma^2/\mu^2" /> の正規分布に分布収束する（<InlineMath math="\bar{X}_n \leq 0" /> の場合の値は任意に定める。その確率は <InlineMath math="0" /> に近づく）。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="定数でない場合の反例">
                <p><InlineMath math="Z" /> を標準正規変数として <InlineMath math="X_n = Z" />、<InlineMath math="Y_n = -Z" /> とします。どちらも標準正規分布に分布収束しますが、<InlineMath math="X_n + Y_n = 0" /> です。<InlineMath math="Y_n = Z" /> なら和は <InlineMath math="2Z" /> になります。周辺分布の収束だけでは和の極限が決まらない、という例です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分布収束は、連続関数による変換で保たれる。</li>
                    <li>差が <InlineMath math="0" /> に確率収束する列は、同じ分布に収束する。</li>
                    <li>分布収束する列と定数に確率収束する列は、和・積・商をとれる。</li>
                    <li>デルタ法は、変換した推定量の極限分布を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
