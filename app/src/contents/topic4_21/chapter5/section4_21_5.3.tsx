import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421x } from '../figures/Figures';

export default function StabilityBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">型空間の大きさは、理論の複雑さをよく表します。DLO では、可算な集合の上の型が連続体の個数あります。一方、代数閉体では、集合の大きさと同じ程度しかありません。この違いを基準にするのが安定性理論です。</p>

            <p className="leading-relaxed">型が少ない理論では、モデルの構造に秩序があり、次元のような概念が定義できます。この節では、安定性の定義と、順序との関係、そして独立性を与える分岐の考え方を紹介します。以下、言語は可算とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">安定性の定義</h2>

            <p className="leading-relaxed">型の個数を、基礎となる集合の大きさと比べます。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (安定性)">
                <p>無限基数 <InlineMath math="\lambda" /> に対し、<InlineMath math="T" /> が <b><InlineMath math="\lambda" /> 安定</b>（<InlineMath math="\lambda" />-stable）であるとは、<InlineMath math="T" /> の任意のモデル <InlineMath math="\mathcal{M}" /> と <InlineMath math="|A| \leq \lambda" /> の <InlineMath math="A \subseteq M" /> について <InlineMath math="|S_1^{\mathcal{M}}(A)| \leq \lambda" /> となることをいう。ある <InlineMath math="\lambda" /> で安定な理論を<b>安定</b>（stable）、そうでないものを<b>不安定</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (安定と不安定)">
                <p><InlineMath math="\mathrm{ACF}_p" /> では、体 <InlineMath math="K" /> 上の1型は、超越的な型1個と、最小多項式の型（高々 <InlineMath math="|K| + \aleph_0" /> 個）だから、すべての <InlineMath math="\lambda" /> で安定である。DLO では、<InlineMath math="\mathbb{Q}" /> 上の切断の型が非可算個あるので <InlineMath math="\aleph_0" /> 安定でない。</p>
            </ContentBox>

            <p className="leading-relaxed">順序があると型が増える、ということを一般化します。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (順序性)">
                <p>式 <InlineMath math="\varphi(\bar{x}, \bar{y})" /> が、あるモデルの中の組の列 <InlineMath math="(\bar{a}_i, \bar{b}_i)_{i \in \mathbb{N}}" /> について <InlineMath math="\varphi(\bar{a}_i, \bar{b}_j) \iff i \lt j" /> をみたすとき、<InlineMath math="\varphi" /> は<b>順序性</b>（order property）をもつという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (順序性の例)">
                <p>DLO では <InlineMath math="\varphi(x, y) = x \lt y" /> が順序性をもつ。<InlineMath math="a_i = i" />、<InlineMath math="b_j = j" /> とすればよい。<InlineMath math="\mathrm{ACF}_0" /> では、どの式も順序性をもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">順序性があると型が非常に多くなることを、次の定理で示します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (順序性と不安定性)">
                <p>ある式が順序性をもつ理論は、どの無限基数 <InlineMath math="\lambda" /> でも安定でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> を固定する。<InlineMath math="2^\mu \gt \lambda" /> となる最小の <InlineMath math="\mu" /> をとる（<InlineMath math="\mu \leq \lambda" />）。長さが <InlineMath math="\mu" /> 未満の <InlineMath math="0, 1" /> 列の全体 <InlineMath math="I" /> は、大きさが高々 <InlineMath math="\lambda" /> である。列 <InlineMath math="s" /> の <InlineMath math="0" /> 側の延長は <InlineMath math="s" /> より小さく、<InlineMath math="1" /> 側の延長は大きいとする辞書式の順序を入れると、長さ <InlineMath math="\mu" /> の列が切断を与え、切断は <InlineMath math="2^\mu \gt \lambda" /> 個ある。コンパクト性定理により、順序性の条件を <InlineMath math="I" /> で番号づけた組 <InlineMath math="(\bar{a}_i, \bar{b}_i)" /> が実現するモデルがある。<InlineMath math="b_i" /> 全体を <InlineMath math="B" /> とすると <InlineMath math="|B| \leq \lambda" /> である。各切断に対し、「切断より下の <InlineMath math="\bar{b}_i" /> では <InlineMath math="\neg \varphi(\bar{x}, \bar{b}_i)" />、上の <InlineMath math="\bar{b}_i" /> では <InlineMath math="\varphi(\bar{x}, \bar{b}_i)" />」という型は有限充足可能で、異なる切断の型は異なる。よって <InlineMath math="B" /> 上の型が <InlineMath math="\lambda" /> より多い。変数が1個でない場合も、<InlineMath math="S_1" /> の個数が <InlineMath math="\lambda" /> 以下なら <InlineMath math="S_n" /> の個数も <InlineMath math="\lambda" /> 以下になるので、同じ結論になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">構成の様子を、可算の場合で確かめます。</p>

            <ContentBox type="example" title="Example 5.3-3 (切断の個数)">
                <p><InlineMath math="\lambda = \aleph_0" /> では <InlineMath math="\mu = \aleph_0" /> で、<InlineMath math="I" /> は有限の <InlineMath math="0, 1" /> 列の全体、切断は無限列の全体で非可算個ある。可算なパラメータの上に非可算個の型ができる。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>二分木の順序。無限の道のそれぞれが別の型を与える</>}>
                <Fig421x />
            </Figure>

            <p className="leading-relaxed">逆に、順序性がなければ安定である、という基本定理もあります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (安定性の基本定理)">
                <p>次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="T" /> は安定である。</p>
                <p className="mt-2">(2) どの式も順序性をもたない。</p>
                <p className="mt-2">(3) すべてのモデル上のすべての型が定義可能である。すなわち、各式 <InlineMath math="\varphi(x, \bar{y})" /> に対し、<InlineMath math="M" /> の元を使う式 <InlineMath math="d(\bar{y})" /> があって、<InlineMath math="\varphi(x, \bar{a}) \in p" /> と <InlineMath math="\mathcal{M} \models d(\bar{a})" /> が同値になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2) は前の定理である。(2) から (3) は、順序性がないとき、型 <InlineMath math="p" /> を実現する元の列を有限個とると、多数決でほぼすべての <InlineMath math="\bar{a}" /> の帰属が決まることを示す。この多数決の式が定義を与える。これは組合せ論的な補題（二分木の深さの有限性）を使う長い議論になるので、ここでは要点にとどめる。(3) から (1) は、型は定義の組で決まり、定義は <InlineMath math="M" /> の元を使う式なので、<InlineMath math="|S_1(M)| \leq |M|^{\aleph_0}" /> となる。よって <InlineMath math="\lambda^{\aleph_0} = \lambda" /> となる <InlineMath math="\lambda" /> で安定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">型が定義できるとは、具体的には次のようなことです。</p>

            <ContentBox type="example" title="Example 5.3-4 (代数閉体の型の定義)">
                <p><InlineMath math="\mathrm{ACF}_0" /> で超越的な型 <InlineMath math="p" /> は、式 <InlineMath math="f(x, \bar{y}) = 0" /> が <InlineMath math="p" /> に属する <InlineMath math="\bar{a}" /> の条件が「<InlineMath math="f(x, \bar{a})" /> がゼロ多項式」で、係数の等式で定義できる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分岐の考え方</h2>

            <p className="leading-relaxed">安定な理論では、独立性を定義できます。その出発点が分岐です。</p>

            <ContentBox type="definition" title="Definition 5.3-3 (分割と分岐)">
                <p><InlineMath math="\mathcal{M}" /> を十分に飽和したモデル、<InlineMath math="A" /> をその部分集合とする。式 <InlineMath math="\varphi(x, \bar{b})" /> が <InlineMath math="A" /> 上で<b>分割する</b>（divide）とは、<InlineMath math="\bar{b}" /> と <InlineMath math="A" /> 上の型が同じ列 <InlineMath math="\bar{b}_0, \bar{b}_1, \dots" /> と <InlineMath math="k" /> があって、<InlineMath math="\{ \varphi(x, \bar{b}_i) \}" /> のどの <InlineMath math="k" /> 個の組も同時に満たせないことをいう。分割する式の有限個の選言から出る式を、<InlineMath math="A" /> 上で<b>分岐する</b>（fork）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-5 (区間の分割)">
                <p>DLO で <InlineMath math="\varphi(x; b, c) = (b \lt x \land x \lt c)" /> は空集合の上で分割する。<InlineMath math="b \lt c" /> と同じ型の組 <InlineMath math="(b_i, c_i)" /> を、区間が互いに交わらないように無限個とれば、どの2つも同時に満たせないからである。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、分割を判定するときに使う言葉を用意します。</p>

            <ContentBox type="definition" title="Definition 5.3-4 (代数的閉包)">
                <p><InlineMath math="b" /> が <InlineMath math="A" /> 上の式 <InlineMath math="\psi(x)" /> を満たし、<InlineMath math="\psi" /> を満たす元が有限個であるとき、<InlineMath math="b" /> は <InlineMath math="A" /> 上<b>代数的</b>であるという。そのような元の全体を <InlineMath math="\mathrm{acl}(A)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-6 (代数閉体の場合)">
                <p><InlineMath math="\mathrm{ACF}" /> では、量化子消去により <InlineMath math="\mathrm{acl}(A)" /> は <InlineMath math="A" /> が生成する体の代数閉包である。体論の代数性と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">代数性と分割の関係を確かめると、分岐の意味がつかめます。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (代数性と分割)">
                <p>式 <InlineMath math="x = b" /> が <InlineMath math="A" /> 上で分割することは、<InlineMath math="b \notin \mathrm{acl}(A)" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b \notin \mathrm{acl}(A)" /> なら、<InlineMath math="\mathrm{tp}(b / A)" /> を満たす元は無限個ある。異なる元の列 <InlineMath math="b_i" /> をとると、<InlineMath math="x = b_i" /> は2つが同時に満たせないので、<InlineMath math="x = b" /> は分割する。<InlineMath math="b \in \mathrm{acl}(A)" /> なら、同じ型の元は有限個なので、無限列には同じ値 <InlineMath math="b_i = b'" /> が何度も現れ、その <InlineMath math="k" /> 個は <InlineMath math="x = b'" /> で同時に満たせる。よって分割しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">体の場合には、分岐しないことが超越次数の言葉で読めます。</p>

            <ContentBox type="example" title="Example 5.3-7 (独立性の直感)">
                <p>体の場合、<InlineMath math="x" /> が <InlineMath math="A \cup \{ b \}" /> 上で分岐しないとは、<InlineMath math="b" /> を加えても <InlineMath math="x" /> の超越次数が下がらないことにあたる。分岐しないという関係は、ベクトル空間の一次独立を一般化した独立性である。</p>
            </ContentBox>

            <p className="leading-relaxed">安定性は、理論を分類する大きな研究の入口です。</p>

            <ContentBox type="remark" title="分類理論">
                <p>シェラは、安定性の条件を細かく分け、モデルの構造定理が成り立つ理論と、成り立たない理論を分けました。順序性をもつ理論は、非可算の濃度で同型でないモデルが最大の個数だけあります。安定性理論は、その後、数論幾何への応用も生みました。</p>
            </ContentBox>

            <p className="leading-relaxed">型の個数、順序性、独立性の3つの視点をまとめます。</p>

            <p className="leading-relaxed">なお、定義だけでは分岐の性質は分かりにくいので、具体例を手がかりにしてください。</p>

            <p className="leading-relaxed">安定性の研究は、型の個数という粗い指標から出発して、独立性や次元という細かい構造へ進みます。次の節では、型が最も少ない場合に、階数という具体的な道具を作ります。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\lambda" /> 安定性は、大きさ <InlineMath math="\lambda" /> の集合上の型が <InlineMath math="\lambda" /> 個以下という条件である。</li>
                    <li>順序性をもつ理論はどの基数でも安定でなく、安定性は順序性の欠如と同値である。</li>
                    <li>分岐は、安定な理論で独立性を定める道具である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
