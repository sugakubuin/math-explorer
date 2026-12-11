import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_5_1 } from '../figures/Figures';

export default function ProbabilityGeneratingFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">値が <InlineMath math="0, 1, 2, \ldots" /> である確率変数には、特性関数よりも扱いやすい道具があります。確率をそのまま係数に並べたべき級数です。本節では、この確率母関数の性質と、分枝過程への応用を学びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率母関数の性質</h2>
            <p className="leading-relaxed">分布の情報を、1つの関数にまとめます。</p>

            <ContentBox type="definition" title="Definition 7.5-1 (確率母関数)">
                <p>非負整数値の確率変数 <InlineMath math="X" /> に対し、次の関数を<b>確率母関数（probability generating function）</b>という。<InlineMath math="|s| \leq 1" /> で絶対収束する。</p>
                <BlockMath math="G_X(s) = E[s^X] = \sum_{k=0}^{\infty} P(X = k)\, s^k" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-1 (代表的な分布)">
                <p>二項分布 <InlineMath math="\mathrm{Bin}(n, p)" /> では二項定理より <InlineMath math="G(s) = (1 - p + ps)^n" /> である。パラメータ <InlineMath math="\lambda" /> のポアソン分布では <InlineMath math="\displaystyle G(s) = e^{-\lambda} \sum (\lambda s)^k / k! = e^{\lambda (s - 1)}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">べき級数の性質から、分布とモーメントが読み取れます。</p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (分布の決定とモーメント)">
                <p>(1) <InlineMath math="P(X = k) = G_X^{(k)}(0)/k!" /> である。特に確率母関数は分布を決定する。</p>
                <p>(2) 値 <InlineMath math="\infty" /> も許して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} E[X] &= \lim_{s \to 1 - 0} G_X'(s), \\ E[X(X-1)] &= \lim_{s \to 1 - 0} G_X''(s) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) べき級数は収束円の内部で項別微分でき、<InlineMath math="s = 0" /> での <InlineMath math="k" /> 階微分係数は <InlineMath math="k! P(X = k)" /> である。</p>
                <p>(2) <InlineMath math="0 \leq s < 1" /> で <InlineMath math="\displaystyle G'(s) = \sum k P(X=k) s^{k-1}" /> である。各項は非負で <InlineMath math="s" /> について単調増加するので、単調収束定理により <InlineMath math="s \to 1" /> の極限は <InlineMath math="\displaystyle \sum k P(X = k) = E[X]" /> である。第2式も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">独立な和は、積に変わります。</p>

            <ContentBox type="proposition" title="Proposition 7.5-1 (和と確率和)">
                <p>(1) <InlineMath math="X, Y" /> が独立ならば <InlineMath math="G_{X+Y} = G_X G_Y" /> である。</p>
                <p>(2) <InlineMath math="\xi_1, \xi_2, \ldots" /> が独立同分布で、非負整数値の <InlineMath math="N" /> がこれらと独立ならば、<InlineMath math="S = \xi_1 + \cdots + \xi_N" /> について次が成り立つ。</p>
                <BlockMath math="G_S(s) = G_N \bigl( G_{\xi}(s) \bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="s^X" /> と <InlineMath math="s^Y" /> は独立なので <InlineMath math="E[s^{X+Y}] = E[s^X] E[s^Y]" /> である。</p>
                <p>(2) <InlineMath math="N = n" /> の場合に分け、独立性と (1) を使うと次を得る。</p>
                <BlockMath math="E[s^S] = \sum_{n=0}^{\infty} P(N = n)\, G_{\xi}(s)^n" />
                <p>右辺は <InlineMath math="G_N(G_{\xi}(s))" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質は、二項分布やポアソン分布の再生性を一瞬で示します。</p>

            <ContentBox type="example" title="Example 7.5-2 (ポアソン分布の再生性と間引き)">
                <p>独立なポアソン変数の母関数の積は <InlineMath math="e^{(\lambda + \mu)(s-1)}" /> なので、和はパラメータ <InlineMath math="\lambda + \mu" /> のポアソン分布に従う。また <InlineMath math="N" /> がポアソン分布、<InlineMath math="\xi_i" /> が成功確率 <InlineMath math="p" /> のベルヌーイ変数ならば、<InlineMath math="G_S(s) = e^{\lambda p (s - 1)}" /> となり、<InlineMath math="S" /> はパラメータ <InlineMath math="\lambda p" /> のポアソン分布に従う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分枝過程の絶滅確率</h2>
            <p className="leading-relaxed">各個体が独立に子を残すとき、家系はいつか絶えるでしょうか。</p>

            <ContentBox type="definition" title="Definition 7.5-2 (ゴルトン＝ワトソン過程)">
                <p><InlineMath math="Z_0 = 1" /> とし、第 <InlineMath math="n" /> 世代の各個体が、分布 <InlineMath math="p_k" /> に従う個数の子を独立に残すとする。第 <InlineMath math="n+1" /> 世代の個体数 <InlineMath math="Z_{n+1}" /> が定める列 <InlineMath math="(Z_n)" /> を<b>ゴルトン＝ワトソン過程（Galton-Watson process、分枝過程）</b>という。<InlineMath math="q = P(\text{ある } n \text{ で } Z_n = 0)" /> を<b>絶滅確率</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.5-3 (子が0個か2個)">
                <p><InlineMath math="p_0 = 1/4" />、<InlineMath math="p_2 = 3/4" /> とする。子の数の母関数は <InlineMath math="G(s) = (1 + 3s^2)/4" /> で、平均は <InlineMath math="\mu = 3/2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">Proposition 7.5-1 (2) より、<InlineMath math="Z_n" /> の母関数は <InlineMath math="G" /> の <InlineMath math="n" /> 回の合成 <InlineMath math="G_n" /> になります。</p>

            <ContentBox type="theorem" title="Theorem 7.5-2 (絶滅確率)">
                <p>子の数の母関数を <InlineMath math="G" />、平均を <InlineMath math="\mu" /> とし、<InlineMath math="p_1 \neq 1" /> とする。</p>
                <p>(1) <InlineMath math="q" /> は <InlineMath math="s = G(s)" /> の <InlineMath math="[0, 1]" /> における最小の解である。</p>
                <p>(2) <InlineMath math="\mu \leq 1" /> ならば <InlineMath math="q = 1" />、<InlineMath math="\mu > 1" /> ならば <InlineMath math="q < 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 事象 <InlineMath math="Z_n = 0" /> は増加列なので <InlineMath math="\displaystyle q = \lim G_n(0)" /> である。<InlineMath math="G_{n+1}(0) = G(G_n(0))" /> で <InlineMath math="G" /> は連続だから <InlineMath math="q = G(q)" /> となる。<InlineMath math="r \in [0, 1]" /> が解ならば、<InlineMath math="0 \leq r" /> と <InlineMath math="G" /> の単調性から帰納的に <InlineMath math="G_n(0) \leq r" /> である。よって <InlineMath math="q \leq r" /> となる。</p>
                <p>(2) <InlineMath math="h(s) = G(s) - s" /> は <InlineMath math="[0, 1]" /> で凸で <InlineMath math="h(1) = 0" /> である。<InlineMath math="\mu \leq 1" /> のとき、<InlineMath math="s < 1" /> で <InlineMath math="G'(s) < 1" /> である。実際、<InlineMath math="G'" /> は単調増加で、<InlineMath math="p_k > 0" /> となる <InlineMath math="k \geq 2" /> があれば狭義に増加し、なければ <InlineMath math="G'" /> は定数 <InlineMath math="p_1 < 1" /> である。よって <InlineMath math="h" /> は狭義減少で、<InlineMath math="s < 1" /> で <InlineMath math="h(s) > 0" /> となり <InlineMath math="q = 1" /> である。<InlineMath math="\mu > 1" /> のとき、<InlineMath math="s" /> が <InlineMath math="1" /> に近ければ <InlineMath math="h'(s) > 0" /> なので <InlineMath math="h(s) < 0" /> である。<InlineMath math="h(0) = p_0 \geq 0" /> と中間値の定理より、<InlineMath math="[0, 1)" /> に解がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平均が <InlineMath math="1" /> より大きくても、絶滅する確率は <InlineMath math="0" /> ではないことに注意してください。</p>

            <ContentBox type="example" title="Example 7.5-4 (絶滅確率の計算)">
                <p>Example 7.5-3 では <InlineMath math="s = (1 + 3s^2)/4" />、すなわち <InlineMath math="3s^2 - 4s + 1 = 0" /> を解く。解は <InlineMath math="s = 1/3, 1" /> なので、<InlineMath math="q = 1/3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.5-1" caption={<>絶滅確率。<InlineMath math="g(s)=(1+3s^2)/4" /> と <InlineMath math="y=s" /> の交点は <InlineMath math="s=1/3,1" /> で、最小の不動点 <InlineMath math="q=1/3" /> が絶滅確率である。</>}>
                <Fig7_5_1 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="組合せ論の母関数">
                <p>数列をべき級数の係数に並べて調べる母関数の方法は、確率に限らず、数え上げの基本的な道具です。分枝過程はもともと、家名の存続を調べるために考えられました。現在は、感染の広がりや核分裂の連鎖反応のモデルにも使われます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率母関数は分布を決定し、微分でモーメントが得られる。</li>
                    <li>独立な和の母関数は積、確率和の母関数は合成である。</li>
                    <li>分枝過程の絶滅確率は、<InlineMath math="s = G(s)" /> の最小の解である。</li>
                    <li>子の平均が <InlineMath math="1" /> 以下なら必ず絶滅し、<InlineMath math="1" /> より大きければ生き残る可能性がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
