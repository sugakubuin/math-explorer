import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CardinalsAndAlephNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">順序数が「並び方」を表すのに対し、基数は「個数」を表します。本節では、選択公理のもとで基数を順序数として定義し、無限基数の体系であるアレフ数を調べます。以下は ZFC で議論します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基数の定義</h2>
            <p className="leading-relaxed">2つの集合の間に全単射があるとき、濃度が等しいといいました（2-4 素朴集合論）。各濃度の代表を、順序数の中から選びます。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (基数)">
                <p>集合 <InlineMath math="X" /> と全単射のある順序数のうち最小のものを、<InlineMath math="X" /> の<b>基数（cardinal、cardinal number）</b>または<b>濃度（cardinality）</b>といい、<InlineMath math="|X|" /> と書く。整列定理により、そのような順序数は存在する。ある集合の基数となる順序数、すなわち、自分より小さいどの順序数とも全単射がない順序数を基数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (基数と順序数)">
                <p>自然数はすべて基数であり、<InlineMath math="\omega" /> も基数である。<InlineMath math="\omega + 1" />、<InlineMath math="\omega \cdot 2" /> は <InlineMath math="\omega" /> と全単射があるので基数でない。基数としての <InlineMath math="\omega" /> は <InlineMath math="\aleph_0" /> と書く。</p>
            </ContentBox>
            <p className="leading-relaxed">基数がいくらでも大きくなることは、次の定理からわかります。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (カントールの定理)">
                <p>任意の集合 <InlineMath math="X" /> について次が成り立つ。</p>
                <BlockMath math="|X| < |\mathcal{P}(X)|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \mapsto \{x\}" /> は単射なので <InlineMath math="|X| \leq |\mathcal{P}(X)|" /> である。全射 <InlineMath math="f \colon X \to \mathcal{P}(X)" /> があるとする。<InlineMath math="D = \{x \in X \mid x \notin f(x)\}" /> とし、<InlineMath math="D = f(d)" /> となる <InlineMath math="d" /> をとる。すると <InlineMath math="d \in D" /> と <InlineMath math="d \notin f(d) = D" /> が同値になり、矛盾する。よって全単射はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アレフ数</h2>
            <p className="leading-relaxed">無限基数を、小さい順に番号づけます。</p>

            <ContentBox type="definition" title="Definition 8.3-2 (アレフ数)">
                <p>超限再帰により、無限基数の列 <InlineMath math="\aleph_\alpha" />（順序数とみるときは <InlineMath math="\omega_\alpha" /> とも書く）を次で定める。</p>
                <BlockMath math="\begin{aligned} \aleph_0 &= \omega, \\ \aleph_{\alpha + 1} &= \aleph_\alpha \text{ より大きい最小の基数}, \\ \aleph_\lambda &= \sup_{\alpha < \lambda} \aleph_\alpha \end{aligned}" />
                <p>ここで <InlineMath math="\lambda" /> は極限順序数である。次の基数が存在することはカントールの定理による。また、基数の集合の上限は基数である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (最初のアレフ数)">
                <p><InlineMath math="\aleph_1 = \omega_1" /> は、最小の非可算順序数である（Example 8.2-4）。<InlineMath math="\aleph_\omega" /> は <InlineMath math="\aleph_0, \aleph_1, \aleph_2, \dots" /> の上限である。</p>
            </ContentBox>
            <p className="leading-relaxed">この列で、無限基数がすべて尽くされます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (アレフ数の完全性)">
                <p>すべての無限基数は、ある <InlineMath math="\aleph_\alpha" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>超限帰納法により <InlineMath math="\alpha \leq \aleph_\alpha" /> である。無限基数 <InlineMath math="\kappa" /> に対し、<InlineMath math="\aleph_\alpha \geq \kappa" /> となる最小の <InlineMath math="\alpha" /> をとる。<InlineMath math="\alpha = 0" /> なら <InlineMath math="\kappa = \aleph_0" /> である。<InlineMath math="\alpha = \beta + 1" /> なら、<InlineMath math="\aleph_\beta < \kappa" /> で、<InlineMath math="\aleph_\alpha" /> はその次の基数なので <InlineMath math="\kappa = \aleph_\alpha" /> である。<InlineMath math="\alpha" /> が極限なら、すべての <InlineMath math="\beta < \alpha" /> で <InlineMath math="\aleph_\beta < \kappa" /> なので上限 <InlineMath math="\aleph_\alpha \leq \kappa" /> となり、<InlineMath math="\kappa = \aleph_\alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">基数の和・積・べきは、<InlineMath math="\kappa + \lambda" /> を交わらない合併、<InlineMath math="\kappa \cdot \lambda" /> を直積、<InlineMath math="\kappa^\lambda" /> を写像の全体の濃度として定めます。順序数の演算とは別のものです。無限基数の積は、驚くほど単純です。</p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (ヘッセンベルクの定理)">
                <p>任意の無限基数 <InlineMath math="\kappa" /> について次が成り立つ。</p>
                <BlockMath math="\kappa \cdot \kappa = \kappa" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\kappa" /> に関する帰納法による。<InlineMath math="\kappa \times \kappa" /> の元 <InlineMath math="(\alpha, \beta)" /> を、まず <InlineMath math="\max(\alpha, \beta)" />、次に <InlineMath math="\alpha" />、次に <InlineMath math="\beta" /> の順で比較すると、整列順序になる。元 <InlineMath math="(\alpha, \beta)" /> より小さい元は、<InlineMath math="\gamma = \max(\alpha, \beta) + 1" /> として <InlineMath math="\gamma \times \gamma" /> に含まれる。無限基数は極限順序数なので <InlineMath math="\gamma < \kappa" /> である。<InlineMath math="\gamma" /> が有限なら <InlineMath math="\gamma \times \gamma" /> は有限、無限なら帰納法の仮定により <InlineMath math="|\gamma \times \gamma| = |\gamma| < \kappa" /> である。</p>
                <p>よって、すべての真の始切片の濃度は <InlineMath math="\kappa" /> 未満である。したがって順序型は <InlineMath math="\kappa" /> 以下であり、<InlineMath math="\kappa \cdot \kappa \leq \kappa" /> となる。逆向きの不等式は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 8.3-3 (和と積の計算)">
                <p><InlineMath math="\lambda \leq \kappa" /> で <InlineMath math="\kappa" /> が無限、<InlineMath math="\lambda \geq 1" /> ならば、<InlineMath math="\kappa \leq \kappa + \lambda" /> および <InlineMath math="\kappa \leq \kappa \cdot \lambda \leq \kappa \cdot \kappa = \kappa" /> から次を得る。</p>
                <BlockMath math="\kappa + \lambda = \kappa \cdot \lambda = \kappa" />
                <p>たとえば <InlineMath math="\aleph_1 + \aleph_0 = \aleph_1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">一方、べきの値は簡単には決まりません。実数の濃度はべきで表されます。</p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (実数の濃度)">
                <p>次が成り立つ。</p>
                <BlockMath math="|\mathbb{R}| = 2^{\aleph_0}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>実数 <InlineMath math="r" /> に、<InlineMath math="r" /> より小さい有理数の集合を対応させる写像は単射なので、<InlineMath math="|\mathbb{R}| \leq |\mathcal{P}(\mathbb{Q})| = 2^{\aleph_0}" /> である。逆に、<InlineMath math="0, 1" /> の列 <InlineMath math="(a_n)" /> に <InlineMath math="\displaystyle \sum_n 2 a_n 3^{-(n + 1)}" /> を対応させる写像は単射なので（カントール集合）、<InlineMath math="2^{\aleph_0} \leq |\mathbb{R}|" /> である。カントール＝ベルンシュタインの定理により等号が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 8.3-4 (平面と直線)">
                <p><InlineMath math="2^{\aleph_0} \cdot 2^{\aleph_0} = 2^{\aleph_0 + \aleph_0} = 2^{\aleph_0}" /> なので、<InlineMath math="|\mathbb{R}^2| = |\mathbb{R}|" /> である。次元は、濃度では区別できない。</p>
            </ContentBox>
            <p className="leading-relaxed">カントールの定理から <InlineMath math="2^{\aleph_0} \geq \aleph_1" /> です。では、等号は成り立つのでしょうか。</p>

            <ContentBox type="remark" title="選択公理がない場合">
                <p>AC がないと、整列できない集合には順序数としての基数が定義できません。2つの集合の濃度が比較できないこともあります。実際、「任意の2集合の濃度は比較できる」という命題は AC と同値です。比較できることの証明には、ハルトークスの定理（Theorem 8.2-3）が使われます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基数は、より小さい順序数と全単射をもたない順序数である。</li>
                    <li>カントールの定理により、べき集合の濃度は元の集合より大きい。</li>
                    <li>すべての無限基数はアレフ数である。</li>
                    <li>無限基数の積は <InlineMath math="\kappa \cdot \kappa = \kappa" /> であり、実数の濃度は <InlineMath math="2^{\aleph_0}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
