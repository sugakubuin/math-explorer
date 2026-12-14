import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaurentExpansionAndInvariants() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> を原点のまわりで展開すると、係数に格子全体にわたる和が現れます。この和は格子の形を測る量で、アイゼンシュタイン級数と呼ばれます。</p>

            <p className="leading-relaxed">係数に名前を付け、格子を変えたときの変化と、特別な格子の場合を順に見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed"><InlineMath math="\wp" /> は原点に2位の極をもつので、その近くでは <InlineMath math="z^{-2}" /> に小さな補正が加わった形をしています。補正の係数は、格子のすべての点の情報を含んでいます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アイゼンシュタイン級数</h2>

            <ContentBox type="definition" title="Definition 3.3-1 (アイゼンシュタイン級数)">
                <p>整数 <InlineMath math="k \ge 2" /> に対し、次の級数を重さ <InlineMath math="2k" /> の<b>アイゼンシュタイン級数（Eisenstein series）</b>という。</p>
                <BlockMath math="G_{2k} = G_{2k}(\Lambda) = {\sum}'\frac{1}{\omega^{2k}}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (奇数次の和)">
                <p>同じ級数を奇数の指数で作ると、<InlineMath math="\omega" /> と <InlineMath math="-\omega" /> の項が打ち消し合って <InlineMath math="0" /> になる。そのため、偶数の指数だけを考える。収束は Lemma 3.1-1 による。</p>
            </ContentBox>
            <p className="leading-relaxed">これらの級数が、<InlineMath math="\wp" /> のローラン係数です。</p>

            <p className="leading-relaxed">展開に現れるのは偶数次の項だけです。これは <InlineMath math="\wp" /> が偶関数であることと対応しています。係数の級数は指数が3以上なので、どれも絶対収束します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ローラン展開)">
                <p><InlineMath math="\displaystyle r = \min_{\omega \ne 0}|\omega|" /> とすると、<InlineMath math="0 < |z| < r" /> で次が成り立つ。</p>
                <BlockMath math="\wp(z) = \frac{1}{z^2} + \sum_{n=1}^\infty(2n + 1)\,G_{2n+2}\,z^{2n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| < |\omega|" /> では <InlineMath math="(z - \omega)^{-2} = \omega^{-2}(1 - z/\omega)^{-2}" /> より</p>
                <BlockMath math="\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2} = \sum_{m=1}^\infty\frac{(m + 1)z^m}{\omega^{m+2}}" />
                <p>である。<InlineMath math="|z| < r" /> でこの二重級数は絶対収束するので、和の順序を交換できる。奇数の <InlineMath math="m" /> の項は Example 3.3-1 により消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">はじめの2つの係数に、慣用の定数をつけて名前を与えます。</p>

            <p className="leading-relaxed">2つの定数は、格子を与えれば級数として決まります。逆に、この2つの定数が格子をどこまで決定するかは、後の章の重要な問題です。</p>

            <ContentBox type="definition" title={<span>Definition 3.3-2 (不変量 <InlineMath math="g_2, g_3" />)</span>}>
                <p>次の2つの数を、格子 <InlineMath math="\Lambda" /> の<b>不変量</b>という。</p>
                <BlockMath math="g_2 = 60\,G_4, \quad g_3 = 140\,G_6" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (展開の最初の項)">
                <p>この記号を使うと、展開は次のようになる。</p>
                <BlockMath math="\wp(z) = \frac{1}{z^2} + \frac{g_2}{20}z^2 + \frac{g_3}{28}z^4 + \cdots" />
                <p>定数項がないことも重要である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">係数は格子の関数とみることができます。格子を回転させたり拡大したりしたときの変化を調べると、特別な格子の性質がわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">同次性と対称性</h2>
            <p className="leading-relaxed">格子を拡大・回転すると、不変量は決まった重さで変化します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (同次性)">
                <p><InlineMath math="\alpha \ne 0" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} g_2(\alpha\Lambda) &= \alpha^{-4}g_2(\Lambda) \\ g_3(\alpha\Lambda) &= \alpha^{-6}g_3(\Lambda) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和の添字を <InlineMath math="\alpha\omega" /> に取り替えると <InlineMath math="G_{2k}(\alpha\Lambda) = \alpha^{-2k}G_{2k}(\Lambda)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">対称性をもつ格子では、不変量の一方が消えます。</p>

            <ContentBox type="example" title="Example 3.3-3 (正方格子と六角格子)">
                <p>正方格子では <InlineMath math="i\Lambda = \Lambda" /> なので <InlineMath math="g_3 = i^{-6}g_3 = -g_3" /> となり、<InlineMath math="g_3 = 0" /> である。六角格子では <InlineMath math="\rho\Lambda = \Lambda" /> より <InlineMath math="g_2 = \rho^{-4}g_2" /> で、<InlineMath math="\rho^{-4} \ne 1" /> だから <InlineMath math="g_2 = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">長方形の格子では、値は実数になります。</p>

            <p className="leading-relaxed">係数が実数であれば、実軸上で関数の値も実数になります。このため、長方形の格子では、グラフを描いて様子を調べることができます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (実の格子)">
                <p>格子が複素共役で不変、すなわち <InlineMath math="\overline{\Lambda} = \Lambda" /> なら、<InlineMath math="g_2, g_3" /> は実数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{G_{2k}(\Lambda)} = G_{2k}(\overline{\Lambda}) = G_{2k}(\Lambda)" /> である。級数は絶対収束するので、複素共役と和は交換できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="重さという考え方">
                <p><InlineMath math="G_{2k}" /> を <InlineMath math="\tau" /> の関数とみると、基底の取り替えに対して決まった因子で変換されます。このような正則関数をモジュラー形式といい、<InlineMath math="2k" /> をその重さといいます。第8章で入口を紹介し、モジュラー形式で本格的に扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">ローラン展開の係数は、格子の形を数値として取り出す道具でした。とくに最初の2つが重要であることは、次節の微分方程式で明らかになります。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\wp" /> のローラン係数はアイゼンシュタイン級数で表される（Definition 3.3-1、Theorem 3.3-1）。</li>
                    <li><InlineMath math="g_2 = 60G_4" />、<InlineMath math="g_3 = 140G_6" /> を不変量という（Definition 3.3-2）。</li>
                    <li>不変量は重さ <InlineMath math="-4, -6" /> の同次性をもち、対称性のある格子では一方が消える（Proposition 3.3-1、Proposition 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
