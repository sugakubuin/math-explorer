import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_2 } from '../figures/Figures';

export default function InfimalConvolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの関数を「費用を分担させて」合成する操作を考えます。積分の畳み込みで和と積を、下限と和に置き換えた形をしています。共役をとると、単なる足し算になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ある量を2つの方法に分けて実現するとき、総費用が最も小さい分け方を選ぶという状況を考えます。このような最適な分担が、新しい関数を定めます。</p>
            <p className="leading-relaxed">本節では、その共役と滑らかさを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">下限畳み込み</h2>

            <ContentBox type="definition" title="Definition 5.5-1 (下限畳み込み)">
                <p><InlineMath math="f, g : \mathbb{R}^n \to (-\infty, +\infty]" /> に対し</p>
                <BlockMath math="(f \mathbin{\square} g)(x) = \inf_{u}\bigl(f(u) + g(x - u)\bigr)" />
                <p>を <InlineMath math="f" /> と <InlineMath math="g" /> の<b>下限畳み込み（infimal convolution）</b>、またはインフィマル畳み込みという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (距離関数)">
                <p><InlineMath math="f = \delta_C" />、<InlineMath math="g = \|\cdot\|" /> とすると、<InlineMath math="\displaystyle (f \mathbin{\square} g)(x) = \inf_{u\in C}\|x - u\| = d_C(x)" /> である。また <InlineMath math="\delta_C \mathbin{\square} \delta_D = \delta_{C + D}" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">エピグラフで見ると、下限畳み込みは2つのエピグラフの和にほぼ対応します。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (凸性と共役)">
                <p><InlineMath math="f, g" /> を真の関数とする。</p>
                <p>(1) <InlineMath math="f, g" /> が凸ならば、<InlineMath math="f \mathbin{\square} g" /> は凸である。</p>
                <p>(2) つねに次が成り立つ。</p>
                <BlockMath math="(f \mathbin{\square} g)^* = f^* + g^*" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F(x, u) = f(u) + g(x - u)" /> は <InlineMath math="(x,u)" /> の凸関数なので、Proposition 3.3-2 (3) を使う。</p>
                <p>(2) 左辺は</p>
                <BlockMath math="\sup_{x, u}\bigl(\langle y, x\rangle - f(u) - g(x - u)\bigr)" />
                <p>である。<InlineMath math="w = x - u" /> とおくと、<InlineMath math="\langle y, u\rangle - f(u)" /> と <InlineMath math="\langle y, w\rangle - g(w)" /> の独立な上限の和になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">距離関数は、尖った指示関数とノルムを組み合わせて作った例でした。一般に、下限畳み込みは、定義域を広げ、急な部分をなだらかにする効果をもちます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モロー包絡</h2>
            <p className="leading-relaxed"><InlineMath math="g" /> として2次関数をとった場合がとくに重要です。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (モロー包絡)">
                <p><InlineMath math="f \in \Gamma_0(\mathbb{R}^n)" />、<InlineMath math="\gamma > 0" /> に対し</p>
                <BlockMath math="e_\gamma f(x) = \inf_u\Bigl(f(u) + \frac{1}{2\gamma}\|x - u\|^2\Bigr)" />
                <p>を <InlineMath math="f" /> の<b>モロー包絡（Moreau envelope）</b>、またはモロー＝吉田正則化という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (フーバー関数)">
                <p><InlineMath math="f(x) = |x|" /> では、Example 4.5-2 より最小点は <InlineMath math="x" /> を <InlineMath math="\gamma" /> だけ <InlineMath math="0" /> に近づけた点である。代入すると、<InlineMath math="|x| \le \gamma" /> で <InlineMath math="e_\gamma f(x) = x^2/(2\gamma)" />、<InlineMath math="|x| > \gamma" /> で <InlineMath math="|x| - \gamma/2" /> となる。尖った点が放物線で丸められる。これは統計でフーバー損失と呼ばれる。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>絶対値のモロー包絡（フーバー関数）。</>}>
                <Fig5_5_2 />
            </Figure>
            <p className="leading-relaxed">フーバー関数は、原点の近くでは2次関数、遠くでは1次関数です。外れ値の影響を抑えた推定に使われます。包絡をとることで、尖った点が丸められていることを確認してください。</p>
            <p className="leading-relaxed">このような滑らかな近似は、第8章のアルゴリズムの解析でも中心的な役割を果たします。</p>

            <p className="leading-relaxed">包絡は、いつでも有限な滑らかな近似になります。ここでは有限性と下限の達成を確かめます。</p>

            <ContentBox type="proposition" title="Proposition 5.5-2 (包絡の有限性)">
                <p><InlineMath math="f \in \Gamma_0" /> ならば、<InlineMath math="e_\gamma f" /> は全体で有限な凸関数で、下限はただ1つの点で達成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \mapsto f(u) + \|x - u\|^2/(2\gamma)" /> は閉真で <InlineMath math="1/\gamma" />-強凸なので、Theorem 3.6-1 より最小点がただ1つある。凸性は Proposition 5.5-1 (1) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分可能性は Chapter 8 で示します。共役の側では、Proposition 5.5-1 (2) と Example 5.2-1 より</p>
            <BlockMath math="(e_\gamma f)^* = f^* + \frac{\gamma}{2}\|\cdot\|^2" />
            <p className="leading-relaxed">となり、強凸性が加わることがわかります。</p>

            <ContentBox type="remark" title="畳み込みとの類似">
                <p>通常の畳み込みは、フーリエ変換で積になります。下限畳み込みは、共役で和になります。この類似は偶然ではなく、<InlineMath math="\int" /> と積の代数を、<InlineMath math="\inf" /> と和の代数に置き換えた「熱帯代数」の対応として理解できます。</p>
            </ContentBox>
            <p className="leading-relaxed">下限畳み込みは、和と共役で対をなす演算です。次章では、ここまでの共役の道具を使って、最適化問題の双対問題を組み立てます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>下限畳み込みは、2つの関数の最良の分担を値とする（Definition 5.5-1）。</li>
                    <li>下限畳み込みの共役は、共役の和である（Proposition 5.5-1）。</li>
                    <li>モロー包絡は全体で有限な凸関数で、下限は一意に達成される（Definition 5.5-2、Proposition 5.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
