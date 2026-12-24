import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigRegStructure } from '../figures/Figures';

export default function RegularityStructures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">粗路解析とパラコントロールド分布が、ノイズとの積を、既知の構成要素に分解する方法だったのに対し、ハイラーの正則構造は、この分解を、抽象的な代数の枠組みとして整理したものです。局所的な「テイラー展開」を、多項式だけでなく、ノイズから作られる確率的な対象を加えた「基底」で行います。</p>

            <p className="leading-relaxed">この節では、正則構造の定義と、モデル、その上の分布の空間、そして再構成定理を述べます。構成は抽象的ですが、すべての概念は、多項式のテイラー展開という最も簡単な例で、具体的に確かめることができます。定理の証明は概略にとどめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則構造とモデル</h2>

            <p className="leading-relaxed">正則構造は、多項式 <InlineMath math="x^k" /> のようなテイラー展開の基底を、ノイズ <InlineMath math="\Xi" /> やその積分 <InlineMath math="I(\Xi)" /> のような、方程式に現れる非多項式の対象に広げたものです。各対象には、その正則性を表す次数を割り当てます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (正則構造)">
                <p><b>正則構造（regularity structure）</b>とは、次の組 <InlineMath math="\mathscr{T} = (A, T, G)" /> である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>添字集合 <InlineMath math="A \subset \mathbb{R}" />（<b>次数</b>の集合）は、局所有限で、下に有界である。</li>
                    <li><InlineMath math="\displaystyle T = \displaystyle\bigoplus_{\alpha \in A}T_\alpha" /> は、各 <InlineMath math="T_\alpha" /> がバナッハ空間である、次数つきのベクトル空間である。</li>
                    <li><InlineMath math="G" /> は、<InlineMath math="T" /> に作用する線型作用素の群（<b>構造群</b>）で、各 <InlineMath math="\Gamma \in G" /> について、<InlineMath math="\displaystyle \Gamma\tau - \tau \in \displaystyle\bigoplus_{\beta < \alpha}T_\beta" />（<InlineMath math="\tau \in T_\alpha" />）を満たす。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (多項式の正則構造)">
                <p><InlineMath math="\mathbb{R}" /> 上で、<InlineMath math="T" /> を、不定元 <InlineMath math="X" /> の多項式の空間 <InlineMath math="\mathbb{R}[X]" /> とし、<InlineMath math="X^k" /> の次数を <InlineMath math="k" /> とする。構造群 <InlineMath math="G" /> は、平行移動 <InlineMath math="\Gamma_h : X^k \mapsto (X + h)^k" />（<InlineMath math="h \in \mathbb{R}" />）の全体である。たとえば、<InlineMath math="\Gamma_hX = X + h\cdot\mathbf{1}" />、<InlineMath math="\Gamma_hX^2 = X^2 + 2hX + h^2\mathbf{1}" /> である。次数 <InlineMath math="2" /> の元 <InlineMath math="X^2" /> が、次数が低い元 <InlineMath math="X" />、<InlineMath math="\mathbf{1}" /> だけ変わる、という条件を満たす。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの例を一般化するために、「モデル」を定義します。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (モデル)">
                <p>正則構造 <InlineMath math="\mathscr{T}" /> の<b>モデル</b>（model）とは、次の組 <InlineMath math="(\Pi, \Gamma)" /> である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>各点 <InlineMath math="x" /> について、線型写像 <InlineMath math="\Pi_x : T \to \mathcal{S}'(\mathbb{R})" />（分布の空間）。</li>
                    <li>各 <InlineMath math="x, y" /> について、<InlineMath math="\Gamma_{xy} \in G" />。<InlineMath math="\Gamma_{xy}\Gamma_{yz} = \Gamma_{xz}" />、<InlineMath math="\Pi_y = \Pi_x\Gamma_{xy}" /> を満たす。</li>
                    <li>次数 <InlineMath math="\alpha" /> の元 <InlineMath math="\tau" /> について、滑らかなテスト関数 <InlineMath math="\varphi_x^\lambda(y) = \lambda^{-1}\varphi((y - x)/\lambda)" /> に対して、<InlineMath math="|\langle\Pi_x\tau, \varphi_x^\lambda\rangle| \le C\lambda^\alpha" /> と、<InlineMath math="\|\Gamma_{xy}\tau\|_\beta \le C|x - y|^{\alpha - \beta}\ (\beta < \alpha)" /> が成り立つ（<InlineMath math="0 < \lambda \le 1" />）。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (多項式のモデル)">
                <p>Example 5.4-1 で、<InlineMath math="\Pi_xX^k(z) = (z - x)^k" /> と定める。<InlineMath math="\Gamma_{xy}X = X + (x - y)\mathbf{1}" /> とすると、<InlineMath math="\Pi_y = \Pi_x\Gamma_{xy}" /> が成り立つ。実際、<InlineMath math="\Pi_yX(z) = z - y" /> で、<InlineMath math="\Pi_x(X + (x - y)\mathbf{1})(z) = (z - x) + (x - y) = z - y" /> である。評価は、<InlineMath math="|\Pi_xX^k(z)| = |z - x|^k \le \lambda^k" />（<InlineMath math="|z - x| \le \lambda" /> の範囲）と、<InlineMath math="|\Gamma_{xy}X - X| = |x - y|" /> で、次数の条件を満たす。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">再構成定理</h2>

            <p className="leading-relaxed">「各点でのテイラー展開」を与えるデータが、1 つの分布を定めます。</p>

            <ContentBox type="definition" title="Definition 5.4-3 (モデルされた分布)">
                <p><InlineMath math="\gamma > 0" /> とする。関数 <InlineMath math="\displaystyle f : \mathbb{R} \to T_{<\gamma} = \displaystyle\bigoplus_{\alpha < \gamma}T_\alpha" /> が、<b><InlineMath math="D^\gamma" /> の元（モデルされた分布）</b>であるとは、<InlineMath math="\|f(x) - \Gamma_{xy}f(y)\|_\alpha \le C|x - y|^{\gamma - \alpha}" />（<InlineMath math="\alpha < \gamma" />）が成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.4-3 (多項式の <InlineMath math="D^\gamma" />)</span>}>
                <p>滑らかな関数 <InlineMath math="g(x) = x^2" /> に対して、<InlineMath math="\hat{g}(y) = y^2\mathbf{1} + 2y\,X + X^2" /> とおく（<InlineMath math="y" /> での <InlineMath math="2" /> 次のテイラー展開）。Example 5.4-2 の <InlineMath math="\Gamma_{xy}" /> を使うと、<InlineMath math="\Gamma_{xy}\hat{g}(y) = y^2 + 2y(X + x - y) + (X + x - y)^2 = x^2\mathbf{1} + 2x\,X + X^2" /> となり、<InlineMath math="\hat{g}(x)" /> に一致する。したがって、<InlineMath math="\hat{g} - \Gamma_{xy}\hat{g}(y) = 0" /> で、<InlineMath math="\hat{g} \in D^\gamma" />（任意の <InlineMath math="\gamma" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">再構成定理は、各点の周りの局所的な展開の係数から、ひとつの分布を作る方法です。局所的なモデルの整合性があれば、貼り合わせた分布が、各点の周りで局所的な展開を近似します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (再構成定理)">
                <p><InlineMath math="\mathscr{T}" /> をモデル <InlineMath math="(\Pi, \Gamma)" /> をもつ正則構造とし、<InlineMath math="\gamma > 0" /> とする。このとき、任意の <InlineMath math="f \in D^\gamma" /> に対して、次の評価を満たす分布 <InlineMath math="\mathcal{R}f" />（<InlineMath math="f" /> の<b>再構成</b>）が、一意に存在する。</p>
                <BlockMath math="\left|\langle\mathcal{R}f - \Pi_xf(x), \varphi_x^\lambda\rangle\right| \le C\lambda^\gamma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。分布 <InlineMath math="\mathcal{R}f" /> を、各点 <InlineMath math="x" /> の周りの近似 <InlineMath math="\Pi_xf(x)" /> を、テスト関数 <InlineMath math="\varphi_x^\lambda" /> の尺度 <InlineMath math="\lambda = 2^{-n}" /> ごとに貼り合わせる、縫い合わせの補題（Lemma 5.2-1）の分布版として構成する。隣り合う尺度での差が、<InlineMath math="\|f(x) - \Gamma_{xy}f(y)\|" /> の評価から <InlineMath math="2^{-n\gamma}" /> のオーダーになり、<InlineMath math="\gamma > 0" /> なので、総和可能で、極限が存在する。一意性は、<InlineMath math="\gamma > 0" /> のとき、評価を満たす 2 つの分布の差が、すべての尺度で <InlineMath math="\lambda^\gamma \to 0" /> となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 5.4-1 の結論を確かめてみましょう。次の例（多項式の再構成）です。</p>

            <ContentBox type="example" title="Example 5.4-4 (多項式の再構成)">
                <p>Example 5.4-3 の <InlineMath math="\hat{g}" /> について、<InlineMath math="\Pi_x\hat{g}(x)(z) = x^2 + 2x(z - x) + (z - x)^2 = z^2" /> である。したがって、<InlineMath math="\mathcal{R}\hat{g}(z) = z^2 = g(z)" /> で、再構成が、元の関数に一致する。評価の左辺は、<InlineMath math="\langle\mathcal{R}\hat{g} - \Pi_x\hat{g}(x), \varphi_x^\lambda\rangle = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-5 (ノイズを含む正則構造)">
                <p>時間 1 次元の例として、<InlineMath math="T" /> に、ノイズ <InlineMath math="\Xi" />（次数 <InlineMath math="\alpha - 1" />、<InlineMath math="\alpha = 0.4" /> なら <InlineMath math="-0.6" />）と、その積分 <InlineMath math="\mathcal{I}(\Xi)" />（次数 <InlineMath math="\alpha = 0.4" />）を加える。モデルは、<InlineMath math="\Pi_x\Xi = \xi" />（ノイズ）、<InlineMath math="\displaystyle \Pi_x\mathcal{I}(\Xi)(z) = \displaystyle\int_x^z\xi(r)\,dr" /> とする。このとき、<InlineMath math="\Gamma_{xy}\mathcal{I}(\Xi) = \mathcal{I}(\Xi) + c\,\mathbf{1}" />（<InlineMath math="c = -\Pi_x\mathcal{I}(\Xi)(y)" /> の形の定数）である。次数 <InlineMath math="-0.6" /> の <InlineMath math="\Xi" /> と、次数 <InlineMath math="0.4" /> の <InlineMath math="\mathcal{I}(\Xi)" /> の形式的な積 <InlineMath math="\Xi\cdot\mathcal{I}(\Xi)" /> の次数は <InlineMath math="-0.2" /> である。この積に対応するモデルの値 <InlineMath math="\Pi_x(\Xi\cdot\mathcal{I}(\Xi))" /> は、ノイズから別に構成して与えるデータで、粗路の <InlineMath math="\mathbb{X}" /> の役割を果たす。</p>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>正則構造の次数の図式（Example 5.4-5, <InlineMath math="\alpha = 0.4" />）。記号 <InlineMath math="\mathbf{1}" />、<InlineMath math="X" />、<InlineMath math="\Xi" />、<InlineMath math="\mathcal{I}(\Xi)" />、<InlineMath math="\Xi\mathcal{I}(\Xi)" /> を、次数 <InlineMath math="0,\ 1,\ -0.6,\ 0.4,\ -0.2" /> の位置に並べた。構造群が、低い次数の元を、高い次数の元に混ぜる。</>}>
                <FigRegStructure />
            </Figure>

            <p className="leading-relaxed">再構成定理は、特異な方程式の解の構成を、次のように変えます。</p>

            <ContentBox type="remark" title="正則構造の使い方と、モデルの構成">
                <p>方程式の解を、<InlineMath math="D^\gamma" /> の元（各点での、確率的な記号を含む展開）として、不動点問題の形に書き直します。再構成定理は、この展開から、積を含む分布を作る作用素を与え、積の連続性を保証します。ノイズの確率的な性質は、すべてモデル <InlineMath math="(\Pi, \Gamma)" /> の中に入り、モデルの構成が、確率論の仕事になります。モデルの収束（繰り込みを含む）が示されれば、方程式の解の収束は、決定論的な議論で従います。</p>
                <p>パラコントロールド分布では、ヘルダー＝ベゾフ空間のフーリエ解析を使い、正則構造では、代数的な構造を使いますが、どちらも、「定義できない積を、データとして与える」という点で同じです。次の節では、これらの理論を、KPZ 方程式と <InlineMath math="\Phi^4" /> 方程式に応用します。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「正則構造の使い方と、モデルの構成」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則構造は、次数つきの空間 <InlineMath math="T" /> と、構造群 <InlineMath math="G" /> の組で、多項式のテイラー展開を一般化する。モデル <InlineMath math="(\Pi, \Gamma)" /> は、各点でのテイラー展開の基底の分布を与える。</li>
                    <li><InlineMath math="D^\gamma" /> は、<InlineMath math="\|f(x) - \Gamma_{xy}f(y)\|_\alpha \le C|x - y|^{\gamma - \alpha}" /> を満たす関数の空間である。多項式 <InlineMath math="g(x) = x^2" /> の展開 <InlineMath math="\hat{g}(y) = y^2 + 2yX + X^2" /> は、<InlineMath math="\Gamma_{xy}\hat{g}(y) = \hat{g}(x)" /> を満たす。</li>
                    <li>再構成定理: <InlineMath math="\gamma > 0" /> のとき、<InlineMath math="f \in D^\gamma" /> から分布 <InlineMath math="\mathcal{R}f" /> が一意に定まる。多項式のモデルでは、<InlineMath math="\mathcal{R}\hat{g} = g" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
