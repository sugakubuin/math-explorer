import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChristoffelSymbols() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">レビ＝チビタ接続は、計量だけから決まります。本節では、コズルの公式を座標に書き直して、クリストッフェル記号を計量の偏微分で表す明示公式を導きます。この公式で、球面や上半平面のクリストッフェル記号を計算します。また、座標を変えたときの記号の変わり方を調べ、1点で記号が消える座標をつくります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">明示公式と計算</h2>
            <p className="leading-relaxed">コズルの公式の <InlineMath math="X,Y,Z" /> に座標ベクトル場を代入すると、括弧積が消えて、計量の偏微分だけが残ります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (クリストッフェルの公式)">
                <p>レビ＝チビタ接続のクリストッフェル記号は、次で与えられる。</p>
                <BlockMath math="\begin{aligned} \Gamma^k_{ij} = \frac12\sum_lg^{kl}\Bigl(&\frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} \\ &- \frac{\partial g_{ij}}{\partial x^l}\Bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 のコズルの公式で <InlineMath math="X = \partial_i" />、<InlineMath math="Y = \partial_j" />、<InlineMath math="Z = \partial_l" /> とおく。座標ベクトル場の括弧積は <InlineMath math="0" /> なので、</p>
                <BlockMath math="2g(\nabla_{\partial_i}\partial_j,\partial_l) = \partial_ig_{jl} + \partial_jg_{il} - \partial_lg_{ij}" />
                <p>となる。左辺は <InlineMath math="\displaystyle 2\sum_m\Gamma^m_{ij}g_{ml}" /> である。両辺に <InlineMath math="g^{kl}" /> を掛けて <InlineMath math="l" /> について和をとれば、公式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この公式は、計量の1階微分と逆行列だけを使う、機械的な計算規則です。3つの基本例で使ってみます。</p>

            <ContentBox type="example" title="Example 2.3-1 (極座標)">
                <p><InlineMath math="g = dr^2 + r^2d\theta^2" /> では <InlineMath math="g_{rr} = 1" />、<InlineMath math="g_{\theta\theta} = r^2" /> で、微分が <InlineMath math="0" /> でないのは <InlineMath math="\partial_rg_{\theta\theta} = 2r" /> だけである。公式から次を得る。</p>
                <BlockMath math="\begin{aligned} \Gamma^r_{\theta\theta} &= \tfrac12g^{rr}(-\partial_rg_{\theta\theta}) = -r, \\ \Gamma^\theta_{r\theta} &= \tfrac12g^{\theta\theta}\,\partial_rg_{\theta\theta} = \frac1r \end{aligned}" />
                <p>他は <InlineMath math="0" /> で、Example 2.1-2 と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (球面)">
                <p><InlineMath math="g = d\theta^2 + \sin^2\theta\,d\phi^2" /> では、<InlineMath math="\partial_\theta g_{\phi\phi} = 2\sin\theta\cos\theta" /> だけが <InlineMath math="0" /> でない微分である。</p>
                <BlockMath math="\begin{aligned} \Gamma^\theta_{\phi\phi} &= \tfrac12g^{\theta\theta}(-\partial_\theta g_{\phi\phi}) = -\sin\theta\cos\theta, \\ \Gamma^\phi_{\theta\phi} &= \tfrac12g^{\phi\phi}\,\partial_\theta g_{\phi\phi} = \cot\theta \end{aligned}" />
                <p>他は <InlineMath math="0" /> である（<InlineMath math="\Gamma^\phi_{\phi\theta} = \Gamma^\phi_{\theta\phi}" />）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (上半平面)">
                <p><InlineMath math="g_{ij} = y^{-2}\delta_{ij}" />、<InlineMath math="g^{ij} = y^2\delta_{ij}" /> で、微分が <InlineMath math="0" /> でないのは <InlineMath math="\partial_yg_{xx} = \partial_yg_{yy} = -2y^{-3}" /> だけである。</p>
                <BlockMath math="\begin{aligned} \Gamma^x_{xy} &= \tfrac12g^{xx}\,\partial_yg_{xx} = -\frac1y, \\ \Gamma^y_{xx} &= \tfrac12g^{yy}(-\partial_yg_{xx}) = \frac1y, \\ \Gamma^y_{yy} &= \tfrac12g^{yy}\,\partial_yg_{yy} = -\frac1y \end{aligned}" />
                <p>他は <InlineMath math="0" /> である（<InlineMath math="\Gamma^x_{yx} = \Gamma^x_{xy}" />）。この記号は、§3.1 で測地線を求めるときに使う。</p>
            </ContentBox>
            <p className="leading-relaxed">次に、座標を取り替えたとき、クリストッフェル記号がどう変わるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">座標変換</h2>
            <p className="leading-relaxed">クリストッフェル記号は、テンソルの成分のように見えますが、テンソルではありません。座標変換の規則に、2階微分を含む余分な項が現れます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (座標変換の規則)">
                <p>座標 <InlineMath math="x = (x^i)" /> から別の座標 <InlineMath math="y = (y^a)" /> に移ると、クリストッフェル記号は次のように変わる。</p>
                <BlockMath math="\tilde\Gamma^c_{ab} = \sum_{i,j,k}\frac{\partial y^c}{\partial x^k}\frac{\partial x^i}{\partial y^a}\frac{\partial x^j}{\partial y^b}\,\Gamma^k_{ij} + \sum_k\frac{\partial y^c}{\partial x^k}\frac{\partial^2x^k}{\partial y^a\partial y^b}" />
                <p>ここで <InlineMath math="\tilde\Gamma" /> は <InlineMath math="y" /> に関する記号である。第2項のため、<InlineMath math="\Gamma" /> はテンソルでない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \partial_{y^a} = \sum_i\frac{\partial x^i}{\partial y^a}\partial_{x^i}" /> である。Definition 2.1-1 の公理を用いて展開する。</p>
                <BlockMath math="\begin{aligned} \nabla_{\partial_{y^a}}\partial_{y^b} &= \sum_j\partial_{y^a}\Bigl(\frac{\partial x^j}{\partial y^b}\Bigr)\partial_{x^j} \\ &\quad + \sum_{i,j}\frac{\partial x^i}{\partial y^a}\frac{\partial x^j}{\partial y^b}\sum_k\Gamma^k_{ij}\,\partial_{x^k} \end{aligned}" />
                <p>最後に <InlineMath math="\displaystyle \partial_{x^k} = \sum_c\frac{\partial y^c}{\partial x^k}\partial_{y^c}" /> を代入して、<InlineMath math="\partial_{y^c}" /> の係数を比べれば、主張の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この規則を、直交座標から極座標への変換で確かめます。</p>

            <ContentBox type="example" title="Example 2.3-4 (直交座標から極座標へ)">
                <p>直交座標では <InlineMath math="\Gamma = 0" /> なので、変換則の第2項だけが残る。<InlineMath math="y = (r,\theta)" /> とすると、<InlineMath math="\partial r/\partial x^k = (\cos\theta,\sin\theta)" />、<InlineMath math="\partial\theta/\partial x^k = (-\sin\theta/r,\cos\theta/r)" /> で、2階微分は <InlineMath math="\partial^2x/\partial\theta^2 = (-r\cos\theta,-r\sin\theta)" />、<InlineMath math="\partial^2x/\partial r\partial\theta = (-\sin\theta,\cos\theta)" /> である。したがって</p>
                <BlockMath math="\begin{aligned} \tilde\Gamma^r_{\theta\theta} &= -r\cos^2\theta - r\sin^2\theta = -r, \\ \tilde\Gamma^\theta_{r\theta} &= \frac{\sin^2\theta + \cos^2\theta}{r} = \frac1r \end{aligned}" />
                <p>となり、Example 2.1-2 の結果が再現される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号を一点で消す座標</h2>
            <p className="leading-relaxed">変換則の第2項は、座標を2次の項まで選べば、1点での記号を打ち消せることを示唆します。1点で記号が消える座標を使うと、1階微分に関する計算が大きく簡単になります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (記号が消える座標)">
                <p>ねじれなしのアフィン接続 <InlineMath math="\nabla" /> と、点 <InlineMath math="p" /> に対し、<InlineMath math="p" /> の近くの座標 <InlineMath math="y" /> で、<InlineMath math="p" /> でのクリストッフェル記号が <InlineMath math="\tilde\Gamma^c_{ab}(p) = 0" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> を原点とする座標 <InlineMath math="x" /> をとり、次のように定める。</p>
                <BlockMath math="y^c = x^c + \frac12\sum_{i,j}\Gamma^c_{ij}(p)\,x^ix^j" />
                <p><InlineMath math="p" /> でのヤコビ行列は単位行列なので、逆関数定理により <InlineMath math="y" /> は <InlineMath math="p" /> の近くの座標である。逆写像は <InlineMath math="x^k = y^k - \frac12\sum\Gamma^k_{ab}(p)y^ay^b + O(|y|^3)" /> なので、<InlineMath math="\partial^2x^k/\partial y^a\partial y^b(p) = -\Gamma^k_{ab}(p)" />（ここでねじれなしから <InlineMath math="\Gamma^k_{ab} = \Gamma^k_{ba}" /> を使った）である。<InlineMath math="p" /> で変換則（Proposition 2.3-2）を適用する。ヤコビ行列が単位行列なので</p>
                <BlockMath math="\tilde\Gamma^c_{ab}(p) = \Gamma^c_{ab}(p) - \Gamma^c_{ab}(p) = 0" />
                <p>を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、北極の近くの球面を見ます。</p>

            <ContentBox type="example" title="Example 2.3-5 (北極の近くの球面)">
                <p><InlineMath math="S^2" /> の北極 <InlineMath math="N = (0,0,1)" /> の近くで、<InlineMath math="(u,v) = (x,y)" /> を座標とする。<InlineMath math="z = \sqrt{1-u^2-v^2}" /> より <InlineMath math="dz = -(u\,du+v\,dv)/z" /> で、</p>
                <BlockMath math="g_{ij} = \delta_{ij} + \frac{u_iu_j}{1-u^2-v^2}" />
                <p>である（<InlineMath math="(u_1,u_2) = (u,v)" />）。第2項は <InlineMath math="O(|u|^2)" /> なので、原点で <InlineMath math="\partial_kg_{ij}(0) = 0" /> である。Proposition 2.3-1 より <InlineMath math="\Gamma^k_{ij}(N) = 0" /> となる。この座標では、北極でクリストッフェル記号が消えている。</p>
            </ContentBox>
            <p className="leading-relaxed">レビ＝チビタ接続の場合、記号が消えることは、計量の1階微分が消えることと言い換えられます。</p>

            <ContentBox type="remark" title="計量が1次の近似でユークリッド的になること">
                <p>Proposition 2.3-1 の左辺を <InlineMath math="\displaystyle \Gamma_{lij} = \sum_kg_{lk}\Gamma^k_{ij}" /> と下げると、<InlineMath math="\partial_ig_{jl} = \Gamma_{lij} + \Gamma_{jil}" /> が成り立ちます。したがって、<InlineMath math="p" /> でクリストッフェル記号が消えることと、<InlineMath math="\partial_kg_{ij}(p) = 0" /> は同値です。さらに座標の1次変換で <InlineMath math="g_{ij}(p) = \delta_{ij}" /> にできるので、計量は <InlineMath math="p" /> の近くで <InlineMath math="g_{ij} = \delta_{ij} + O(|x|^2)" /> となります。リーマン多様体は、1次の近似ではユークリッド空間と見分けがつかず、違いは2次の項、すなわち曲率として現れます。この座標は、§4.1 で曲率の恒等式を示すときに使います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クリストッフェル記号は計量とその1階微分から計算できる（Proposition 2.3-1）。</li>
                    <li>座標変換で記号は2階微分の項を含んで変わり、テンソルではない（Proposition 2.3-2）。</li>
                    <li>ねじれなしの接続では、任意の1点で記号が消える座標がある（Proposition 2.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
