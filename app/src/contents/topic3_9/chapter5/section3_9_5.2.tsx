import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function GaussianIntegers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> は、<InlineMath math="\mathbb{Z}" /> と <InlineMath math="F[x]" /> に次ぐ代表的なユークリッド整域です。ユークリッド関数としてノルム <InlineMath math="N(a + bi) = a^2 + b^2" /> を使い、割り算の商を「複素平面で最も近い格子点」として選びます。この節ではノルムの性質を調べ、<InlineMath math="\mathbb{Z}[i]" /> が ED であることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス整数とノルム</h2>

            <p className="leading-relaxed">
                ガウス整数の大きさを、複素数の絶対値の 2 乗で測ります。整数値をとるように 2 乗を使うのがポイントです。
            </p>

            <ContentBox type="definition" title={<span>Definition 5.2-1 (ガウス整数環とノルム)</span>}>
                <p><InlineMath math="\mathbb{Z}[i] = \{a + bi \mid a, b \in \mathbb{Z}\}" /> を<b>ガウス整数環</b>（ring of Gaussian integers）、その元を<b>ガウス整数</b>という。<InlineMath math="\alpha = a + bi" /> について</p>
                <BlockMath math="N(\alpha) = \alpha\bar{\alpha} = a^2 + b^2 = |\alpha|^2" />
                <p>を <InlineMath math="\alpha" /> の<b>ノルム</b>（norm）という。<InlineMath math="N" /> は同じ式で <InlineMath math="\mathbb{Q}(i) = \{x + yi \mid x, y \in \mathbb{Q}\}" /> 上にも定義する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (ノルムの計算)">
                <p><InlineMath math="N(3 + 4i) = 9 + 16 = 25" />、<InlineMath math="N(1 + i) = 2" />、<InlineMath math="N(2 - i) = 5" />、<InlineMath math="N(i) = 1" /> である。ガウス整数のノルムは非負整数であり、<InlineMath math="N(\alpha) = 0" /> は <InlineMath math="\alpha = 0" /> と同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムは乗法的であり、この性質から単元群が決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (ノルムの乗法性と単元)">
                <p>(1) <InlineMath math="\alpha, \beta \in \mathbb{Q}(i)" /> について <InlineMath math="N(\alpha\beta) = N(\alpha)N(\beta)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha \in \mathbb{Z}[i]" /> が単元であることと <InlineMath math="N(\alpha) = 1" /> は同値であり、<InlineMath math="\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 複素共役は積を保つので、<InlineMath math="N(\alpha\beta) = \alpha\beta\overline{\alpha\beta} = \alpha\bar{\alpha}\beta\bar{\beta} = N(\alpha)N(\beta)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha\beta = 1" /> なら <InlineMath math="N(\alpha)N(\beta) = 1" /> で、両者は正の整数なので <InlineMath math="N(\alpha) = 1" /> である。逆に <InlineMath math="N(\alpha) = 1" /> なら <InlineMath math="\alpha\bar{\alpha} = 1" /> で <InlineMath math="\bar{\alpha} \in \mathbb{Z}[i]" /> なので単元である。<InlineMath math="a^2 + b^2 = 1" /> の整数解は <InlineMath math="(\pm 1, 0), (0, \pm 1)" /> なので、単元は <InlineMath math="\pm 1, \pm i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ノルムの乗法性は、ガウス整数の因数分解を見つける手がかりになります。<InlineMath math="\alpha = \beta\gamma" /> なら <InlineMath math="N(\alpha) = N(\beta)N(\gamma)" /> なので、ノルムを整数として分解すればよいのです。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (整数の素数の分解)">
                <p><InlineMath math="N(5) = 25 = 5 \cdot 5" /> なので、<InlineMath math="5" /> が分解するならノルム 5 の元、すなわち <InlineMath math="a^2 + b^2 = 5" /> の元 <InlineMath math="\pm 2 \pm i" /> などが因子になる。実際</p>
                <BlockMath math="5 = (2 + i)(2 - i)" />
                <p>である。同様に <InlineMath math="(1 + i)^2 = 2i" /> より <InlineMath math="2 = -i(1 + i)^2" /> である。一方、<InlineMath math="3" /> は <InlineMath math="a^2 + b^2 = 3" /> の整数解がないので、ノルムが <InlineMath math="1" /> と <InlineMath math="9" /> 以外の因子をもたず、<InlineMath math="\mathbb{Z}[i]" /> でも分解しない。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<><InlineMath math="\mathbb{Z}[i]" /> の格子上で、ノルム <InlineMath math="a^2+b^2" /> が <InlineMath math="5" /> の元は <InlineMath math="\pm2\pm i" />、<InlineMath math="\pm1\pm2i" /> の 8 個である。ノルムが <InlineMath math="3" /> の元はない。</>}>
                <Fig5_2_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス整数環はユークリッド整域</h2>

            <p className="leading-relaxed">
                割り算の商を、<InlineMath math="\mathbb{Q}(i)" /> での商 <InlineMath math="\alpha/\beta" /> に最も近いガウス整数として選びます。格子点からの距離は最大でも <InlineMath math="1/\sqrt{2}" /> なので、余りのノルムは <InlineMath math="N(\beta)" /> の半分以下になります。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 5.2-1 (<InlineMath math="\mathbb{Z}[i]" /> はユークリッド整域)</span>}>
                <p>ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> は、ノルム <InlineMath math="N" /> をユークリッド関数とするユークリッド整域である。さらに、余りは <InlineMath math="N(r) \leq N(\beta)/2" /> を満たすようにとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Z}[i]" /> は <InlineMath math="\mathbb{C}" /> の部分環なので整域である。<InlineMath math="\alpha \in \mathbb{Z}[i]" />、<InlineMath math="\beta \neq 0" /> とし、<InlineMath math="\alpha/\beta = x + yi" />（<InlineMath math="x, y \in \mathbb{Q}" />）とする。<InlineMath math="|x - m| \leq 1/2" />、<InlineMath math="|y - n| \leq 1/2" /> となる整数 <InlineMath math="m, n" /> をとり、<InlineMath math="q = m + ni" />、<InlineMath math="r = \alpha - q\beta" /> とおく。<InlineMath math="r \in \mathbb{Z}[i]" /> であり、</p>
                <BlockMath math="r = \beta\bigl((x - m) + (y - n)i\bigr)" />
                <p>なので、Proposition 5.2-1 (1) より</p>
                <BlockMath math="\begin{aligned} N(r) &= N(\beta)\bigl((x - m)^2 + (y - n)^2\bigr) \\ &\leq N(\beta)\Bigl(\frac{1}{4} + \frac{1}{4}\Bigr) = \frac{N(\beta)}{2} \end{aligned}" />
                <p>である。<InlineMath math="N(\beta) > 0" /> なので <InlineMath math="N(r) < N(\beta)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の手順に従って、実際に割り算をしてみます。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (ガウス整数の割り算)">
                <p><InlineMath math="\alpha = 7 + 2i" /> を <InlineMath math="\beta = 2 - i" /> で割る。分母の共役を掛けて</p>
                <BlockMath math="\frac{7 + 2i}{2 - i} = \frac{(7 + 2i)(2 + i)}{5} = \frac{12 + 11i}{5}" />
                <p>であり、<InlineMath math="12/5 = 2.4" />、<InlineMath math="11/5 = 2.2" /> に最も近い整数は <InlineMath math="2, 2" /> なので <InlineMath math="q = 2 + 2i" /> とする。</p>
                <BlockMath math="r = (7 + 2i) - (2 + 2i)(2 - i) = (7 + 2i) - (6 + 2i) = 1" />
                <p>であり、<InlineMath math="N(r) = 1 < 5 = N(\beta)" /> である。よって <InlineMath math="7 + 2i = (2 + 2i)(2 - i) + 1" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<><InlineMath math="\alpha=7+2i" /> を <InlineMath math="\beta=2-i" /> で割る。商 <InlineMath math="\alpha/\beta=2.4+2.2i" /> に最も近いガウス整数 <InlineMath math="q=2+2i" /> を選ぶ。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、別の環でも同じ方法で割り算ができる例を見ます。</p>

            <ContentBox type="example" title={<span>Example 5.2-4 (<InlineMath math="\mathbb{Z}[\sqrt{-2}]" /> もユークリッド整域)</span>}>
                <p><InlineMath math="\mathbb{Z}[\sqrt{-2}] = \{a + b\sqrt{-2}\}" /> でノルムを <InlineMath math="N(a + b\sqrt{-2}) = a^2 + 2b^2 = |a + b\sqrt{-2}|^2" /> とすると、これも乗法的である。同じ方法で商を選ぶと、誤差 <InlineMath math="(x - m) + (y - n)\sqrt{-2}" /> のノルムは</p>
                <BlockMath math="(x - m)^2 + 2(y - n)^2 \leq \frac{1}{4} + \frac{2}{4} = \frac{3}{4} < 1" />
                <p>なので、<InlineMath math="\mathbb{Z}[\sqrt{-2}]" /> もユークリッド整域である。同じ評価を <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> で行うと <InlineMath math="\frac{1}{4} + \frac{5}{4} > 1" /> となり、この方法は使えない（実際 ED でない。§6.1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガウス整数は、整数論の古典的な問題と深く結びついています。
            </p>

            <ContentBox type="remark" title="二平方定理への応用">
                <p>奇素数 <InlineMath math="p" /> が 2 つの平方数の和 <InlineMath math="p = a^2 + b^2" /> で表せることは、<InlineMath math="p = (a + bi)(a - bi)" /> と <InlineMath math="\mathbb{Z}[i]" /> で分解することと同じです。フェルマーの二平方定理は、これが <InlineMath math="p \equiv 1 \pmod 4" /> のときに限り起こることを主張します。証明には、<InlineMath math="\mathbb{Z}[i]" /> で素因数分解が一意であること（第 7 章）が使われます。詳しくは整数論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガウス整数 <InlineMath math="a + bi" /> のノルム <InlineMath math="N = a^2 + b^2" /> は乗法的である。</li>
                    <li><InlineMath math="\mathbb{Z}[i]" /> の単元はノルム 1 の元 <InlineMath math="\pm 1, \pm i" /> である。</li>
                    <li><InlineMath math="\alpha/\beta" /> に最も近いガウス整数を商にとると <InlineMath math="N(r) \leq N(\beta)/2" /> となり、<InlineMath math="\mathbb{Z}[i]" /> は ED である。</li>
                    <li>同じ方法で <InlineMath math="\mathbb{Z}[\sqrt{-2}]" /> も ED であるが、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> には使えない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
