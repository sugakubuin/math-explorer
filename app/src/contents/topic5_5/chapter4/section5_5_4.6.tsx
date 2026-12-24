import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigEnergyBalance } from '../figures/Figures';

export default function VariationalApproach() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">マイルド解のアプローチは、半群 <InlineMath math="S(t)" /> の存在と、ノイズの係数の局所リプシッツ性に頼っていました。しかし、ポーラス媒質方程式のように、<InlineMath math="A" /> が非線形で、半群が使えない方程式もあります。このような場合には、変分的なアプローチが有効です。これは、方程式を、解のノルムに関するエネルギー評価と、作用素の単調性だけで扱う方法です。</p>

            <p className="leading-relaxed">この節では、ゲルファント三つ組という関数空間の枠組みを導入し、単調性と強制性の条件のもとで、解の存在と一意性を述べます。証明は、骨子だけを示します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ゲルファント三つ組</h2>

            <p className="leading-relaxed">これまでの理論は、<InlineMath math="A" /> の定義域に頼った <InlineMath math="L^2" /> の枠組みでした。変分的アプローチは、<InlineMath math="A" /> を、<InlineMath math="V" /> から <InlineMath math="V^*" /> への写像と見て、弱い意味の方程式を扱います。そのために、3 つの空間の入れ子（ゲルファント三つ組）を用います。</p>

            <ContentBox type="definition" title="Definition 4.6-1 (ゲルファント三つ組)">
                <p><InlineMath math="H" /> をヒルベルト空間とし、<InlineMath math="V" /> を、<InlineMath math="H" /> に稠密かつ連続に埋め込まれる反射的バナッハ空間とする。<InlineMath math="V^*" /> を <InlineMath math="V" /> の双対空間とし、<InlineMath math="H" /> を自分自身の双対と同一視すると、<InlineMath math="V \subset H \cong H^* \subset V^*" /> という連続な埋め込みの列が得られる。この組を<b>ゲルファント三つ組（Gelfand triple、evolution triple）</b>という。<InlineMath math="V^*" /> の元 <InlineMath math="f" /> と <InlineMath math="V" /> の元 <InlineMath math="v" /> の双対積 <InlineMath math="\langle f, v \rangle" /> は、<InlineMath math="f \in H" /> のとき、<InlineMath math="H" /> の内積に一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (ディリクレ条件の熱方程式)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="V = H_0^1(0, \pi)" />（ノルム <InlineMath math="\|v\|_V = \|v'\|_{L^2}" />）、<InlineMath math="V^* = H^{-1}(0, \pi)" /> とする。<InlineMath math="A(u) = u''" /> とすると、<InlineMath math="u, v \in V" /> について、<InlineMath math="\displaystyle \langle A(u), v \rangle = -\displaystyle\int_0^\pi u'v'\,dx" /> である。特に、<InlineMath math="\langle A(v), v \rangle = -\|v\|_V^2" /> である。固有関数 <InlineMath math="e_k" /> について、<InlineMath math="\|e_k\|_V^2 = k^2" /> なので、<InlineMath math="k" /> が大きいほど、<InlineMath math="V" /> ノルムが <InlineMath math="H" /> ノルムより大きい。</p>
            </ContentBox>

            <p className="leading-relaxed">方程式は、<InlineMath math="V^*" /> の中で、次の形に書きます。</p>

            <ContentBox type="definition" title="Definition 4.6-2 (変分解)">
                <p>方程式 <InlineMath math="dX = A(X)\,dt + B(X)\,dW" />（<InlineMath math="A : V \to V^*" />、<InlineMath math="B : V \to L_2^0(U, H)" />）について、連続な <InlineMath math="H" /> 値過程 <InlineMath math="X" /> が、<InlineMath math="X \in L^\alpha(\Omega \times [0, T]; V)" />（<InlineMath math="\alpha \ge 2" />）を満たし、すべての <InlineMath math="t" /> で、次が <InlineMath math="V^*" /> の等式として成り立つとき、<InlineMath math="X" /> を<b>変分解（variational solution）</b>という。</p>
                <BlockMath math="X(t) = \xi + \int_0^tA(X(s))\,ds + \int_0^tB(X(s))\,dW(s)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-2 (熱方程式の変分解)">
                <p>Example 4.6-1 の三つ組で、<InlineMath math="A(u) = u''" />、<InlineMath math="B = \Phi" />（<InlineMath math="\Phi e_k = \sqrt{q_k}\,e_k" />、<InlineMath math="\sum q_k < \infty" />）、<InlineMath math="\xi = 0" /> とする。Example 3.3-1 の解の各成分 <InlineMath math="x_k(t)" /> は、<InlineMath math="dx_k = -k^2x_k\,dt + \sqrt{q_k}\,d\beta_k" /> を満たす。<InlineMath math="\displaystyle E\displaystyle\int_0^t\|X\|_V^2\,ds = \sum_kk^2E\int_0^tx_k^2\,ds < \infty" /> は、<InlineMath math="\sum q_k < \infty" /> から従う。したがって、<InlineMath math="X" /> は、<InlineMath math="\alpha = 2" /> の変分解である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調性と強制性</h2>

            <p className="leading-relaxed">変分的なアプローチでは、次の 4 つの条件を使います。</p>

            <ContentBox type="definition" title="Definition 4.6-3 (単調性・強制性の条件)">
                <p><InlineMath math="A" />、<InlineMath math="B" /> が、すべての <InlineMath math="u, v \in V" /> について、次の条件を満たすとする。ある定数 <InlineMath math="c \ge 0" />、<InlineMath math="\theta > 0" />、<InlineMath math="\alpha \ge 2" /> と、<InlineMath math="f \in L^1(0, T)" /> が存在する。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>(H1) 半連続性: <InlineMath math="\lambda \mapsto \langle A(u + \lambda v), w \rangle" /> が <InlineMath math="\mathbb{R}" /> 上で連続である。</li>
                    <li>(H2) 弱い単調性: <InlineMath math="2\langle A(u) - A(v), u - v \rangle + \|B(u) - B(v)\|_{L_2^0}^2 \le c\|u - v\|_H^2" /> である。</li>
                    <li>(H3) 強制性: <InlineMath math="2\langle A(v), v \rangle + \|B(v)\|_{L_2^0}^2 \le c\|v\|_H^2 - \theta\|v\|_V^\alpha + f" /> である。</li>
                    <li>(H4) 増大度: <InlineMath math="\|A(v)\|_{V^*} \le f^{(\alpha - 1)/\alpha} + c\|v\|_V^{\alpha - 1}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-3 (熱方程式の条件の確認)">
                <p>Example 4.6-2 の方程式で、<InlineMath math="A" /> は線形なので、(H1) は明らか。(H2) は、<InlineMath math="2\langle A(u - v), u - v \rangle = -2\|u - v\|_V^2 \le 0" /> と、<InlineMath math="B" /> が定数なので <InlineMath math="\|B(u) - B(v)\|^2 = 0" /> から、<InlineMath math="c = 0" /> で成り立つ。(H3) は、<InlineMath math="2\langle A(v), v \rangle + \|B\|_{L_2^0}^2 = -2\|v\|_V^2 + \sum q_k" /> なので、<InlineMath math="\alpha = 2" />、<InlineMath math="\theta = 2" />、<InlineMath math="f = \sum q_k" /> で成り立つ。(H4) は、<InlineMath math="\|A(v)\|_{V^*} = \|v\|_V" /> から、<InlineMath math="\alpha = 2" /> で成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">これらの条件から、解の存在と一意性が従います。</p>

            <p className="leading-relaxed">単調性と強制性の条件は、非線形のポーラス媒質方程式のように、リプシッツ条件が成り立たない場合も含みます。証明の骨格は、有限次元近似（ガレルキン近似）の解の列を作り、エネルギー評価で一様に押さえて、極限をとることです。単調性は、極限が方程式の解であることの確認に使われます。</p>

            <ContentBox type="theorem" title="Theorem 4.6-1 (変分解の存在と一意性)">
                <p>(H1)〜(H4) を仮定する。このとき、任意の <InlineMath math="\xi \in L^2(\Omega, \mathcal{F}_0; H)" /> について、変分解 <InlineMath math="X" /> が一意に存在し、次のエネルギー評価が成り立つ。</p>
                <BlockMath math="\begin{aligned} &E\sup_{t \le T}\|X(t)\|_H^2 + E\int_0^T\|X(t)\|_V^\alpha\,dt \\ &\le C\left(E\|\xi\|_H^2 + \int_0^Tf\,dt\right) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の骨子を述べる。<InlineMath math="H" /> の有限次元部分空間 <InlineMath math="H_n" />（基底は <InlineMath math="V" /> に含まれる）上で、方程式をガレルキン近似する。有限次元の確率微分方程式 <InlineMath math="X_n" /> は、(H2) と (H4) から、局所リプシッツ条件を満たし、(H3) から、伊藤の公式でエネルギー評価 <InlineMath math="\displaystyle E\|X_n(t)\|^2 + \theta E\int_0^t\|X_n\|_V^\alpha \le C" /> が一様に成り立つ（Theorem 4.5-2 の証明と同じ）。評価から、部分列が、<InlineMath math="L^\alpha(\Omega \times [0, T]; V)" /> で弱収束する。</p>
                <p>極限が方程式を満たすことは、単調性を使う（ミンティの方法）。(H2) より、<InlineMath math="X_n" /> と任意のテスト過程 <InlineMath math="\phi" /> の差について、<InlineMath math="E\displaystyle\int e^{-ct}\bigl(2\langle A(X_n) - A(\phi), X_n - \phi \rangle + \|B(X_n) - B(\phi)\|^2\bigr)\,dt \le 0" /> に近い不等式が成り立つ。弱収束で極限をとり、<InlineMath math="\phi = X - \lambda v" /> とおいて <InlineMath math="\lambda \downarrow 0" /> とすると、(H1) により、極限が方程式を満たすことが従う。一意性は、2 つの解の差に、伊藤の公式と (H2) を使い、グロンウォールの不等式を適用して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Theorem 4.6-1 の結論を確かめてみましょう。次の例（熱方程式のエネルギー等式）です。</p>

            <ContentBox type="example" title="Example 4.6-4 (熱方程式のエネルギー等式)">
                <p>Example 4.6-2 で、<InlineMath math="q_k = k^{-2}" />、<InlineMath math="t = 1" /> のとき、伊藤の公式から、エネルギー等式 <InlineMath math="\displaystyle E\|X(t)\|_H^2 + 2E\displaystyle\int_0^t\|X(s)\|_V^2\,ds = t\sum_kq_k" /> が成り立つ。右辺は <InlineMath math="\displaystyle \sum_kk^{-2} = \dfrac{\pi^2}{6} \approx 1.6449" /> である。左辺の第 1 項は <InlineMath math="\displaystyle \sum_kq_k\dfrac{1 - e^{-2k^2}}{2k^2} \approx 0.4735" />、第 2 項の積分は <InlineMath math="\displaystyle E\displaystyle\int_0^1\|X\|_V^2\,ds \approx 0.5857" /> で、<InlineMath math="0.4735 + 2 \times 0.5857 = 1.6449" /> と等式が確かめられる。</p>
            </ContentBox>

            <Figure label="Figure 4.6-1" caption={<>Example 4.6-4 のエネルギーの収支（<InlineMath math="q_k = k^{-2}" />）。ノイズが入れるエネルギー <InlineMath math="t\sum q_k" />（直線）が、<InlineMath math="E\|X(t)\|^2" />（実線）と、散逸 <InlineMath math="\displaystyle 2E\int_0^t\|X\|_V^2\,ds" /> の和に等しい。<InlineMath math="t = 1" /> での値は、<InlineMath math="0.4735" /> と <InlineMath math="1.1714" /> で、合計 <InlineMath math="1.6449" /> である。</>}>
                <FigEnergyBalance />
            </Figure>

            <p className="leading-relaxed">変分的なアプローチの重要な応用が、非線形の拡散項をもつ方程式です。</p>

            <ContentBox type="example" title="Example 4.6-5 (確率ポーラス媒質方程式)">
                <p><InlineMath math="\mathcal{O} \subset \mathbb{R}^d" /> を有界領域とし、<InlineMath math="H = H^{-1}(\mathcal{O})" />、<InlineMath math="V = L^m(\mathcal{O})" />（<InlineMath math="m \ge 2" />。<InlineMath math="V" /> が <InlineMath math="H" /> に連続に埋め込まれることが必要で、<InlineMath math="d = 1" /> では任意の <InlineMath math="m \ge 2" /> で成り立つ）、<InlineMath math="A(u) = \Delta(|u|^{m-2}u)" /> とする。<InlineMath math="H" /> の内積を <InlineMath math="\langle u, v \rangle_H = \langle (-\Delta)^{-1}u, v \rangle_{L^2}" /> で定めると、<InlineMath math="\langle A(u), u \rangle = -\|u\|_{L^m}^m" /> で、<InlineMath math="\alpha = m" /> の強制性、および単調性が成り立つ。この方程式は半群の枠組みに入らないが、Theorem 4.6-1 により、変分解が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">「マイルド解と変分解の使い分け」について、ここで補足を加えます。</p>

            <ContentBox type="remark" title="マイルド解と変分解の使い分け">
                <p>変分解は、<InlineMath math="A" /> が非線形でも、単調ならば扱え、ノイズの係数の条件も、リプシッツ連続より弱い（単調性の形）です。一方、マイルド解は、半群の平滑化効果を使うので、非線形項が非単調（たとえば、リプシッツだが単調でない）な場合や、解の正則性を調べたい場合に有効です。この 2 つは、互いに補い合う方法です。</p>
                <p>ここまでが、「適切な方程式」の理論でした。次の章では、リプシッツ連続でも単調でもなく、解が分布としてしか意味をもたない、特異な確率的偏微分方程式を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「マイルド解と変分解の使い分け」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ゲルファント三つ組 <InlineMath math="V \subset H \subset V^*" /> の上で、方程式を <InlineMath math="V^*" /> の等式として扱う。熱方程式では <InlineMath math="V = H_0^1(0, \pi)" />、<InlineMath math="\langle A(v), v \rangle = -\|v\|_V^2" /> である。</li>
                    <li>条件 (H1)〜(H4)（半連続性、弱い単調性、強制性、増大度）のもとで、変分解が一意に存在し、エネルギー評価が成り立つ。</li>
                    <li>熱方程式では、エネルギー等式 <InlineMath math="\displaystyle E\|X(t)\|^2 + 2E\int_0^t\|X\|_V^2 = t\sum q_k" /> が成り立つ（<InlineMath math="q_k = k^{-2}" />、<InlineMath math="t = 1" /> で <InlineMath math="0.4735 + 1.1714 = 1.6449" />）。</li>
                    <li>応用として、確率ポーラス媒質方程式がある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
