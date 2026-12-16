import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FatouAndJuliaSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有理写像の反復は、球面を2つの部分に分けます。反復が安定に振る舞う点の集合（ファトゥ集合）と、摂動に敏感な点の集合（ジュリア集合）です。本節では、正規族を用いて両者を定義し、基本性質と代表的な例を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規族とファトゥ集合</h2>

            <p className="leading-relaxed">反復の振る舞いが「安定」であるとは、近くの点から出発した軌道が、似た振る舞いをすることです。これを、反復の列から、収束する部分列が取り出せるという形で定式化したものが、正規族です。</p>

            <ContentBox type="definition" title="Definition 9.2-1 (正規族)">
                <p>リーマン球面の開集合 <InlineMath math="U" /> 上の、<InlineMath math="\hat{\mathbb{C}}" /> に値をとる写像の族 <InlineMath math="\mathcal{F}" /> が<b>正規（normal）</b>であるとは、<InlineMath math="\mathcal{F}" /> の任意の列が、<InlineMath math="U" /> 上で、球面距離に関して広義一様収束する部分列をもつことをいう。極限は、<InlineMath math="\infty" /> に値をとる定数でもよい。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (正規族の例)">
                <p>族 <InlineMath math="\{z^n\}_{n\ge1}" /> は、開円板 <InlineMath math="|z|<1" /> 上で、<InlineMath math="0" /> に広義一様収束するので、正規である。また、<InlineMath math="|z|>1" /> 上では <InlineMath math="\infty" /> に収束するので正規である。しかし、単位円周上の点を含む開集合上では、正規でない（Example 9.2-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">正規族の概念を用いて、ファトゥ集合とジュリア集合を定義します。</p>

            <ContentBox type="definition" title="Definition 9.2-2 (ファトゥ集合とジュリア集合)">
                <p>有理写像 <InlineMath math="R" /> に対し、点 <InlineMath math="z" /> が、<InlineMath math="z" /> の近傍で、反復の族 <InlineMath math="\{R^n\}_{n\ge1}" /> が正規となるとき、<InlineMath math="z" /> は<b>ファトゥ集合（Fatou set）</b> <InlineMath math="F(R)" /> に属するという。補集合 <InlineMath math="J(R) = \hat{\mathbb{C}}\setminus F(R)" /> を<b>ジュリア集合（Julia set）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.2-2 (<InlineMath math="z^2" /> のジュリア集合)</span>}>
                <p><InlineMath math="R(z) = z^2" /> では、<InlineMath math="|z|<1" /> で <InlineMath math="R^n(z) = z^{2^n}\to0" />、<InlineMath math="|z|>1" /> で <InlineMath math="R^n\to\infty" /> が、それぞれ広義一様に成り立つので、2つの領域はファトゥ集合に属する。単位円周上の点 <InlineMath math="z_0" /> の近傍 <InlineMath math="N" /> で、<InlineMath math="R^{n_k}" /> が収束したとすると、極限 <InlineMath math="g" /> は <InlineMath math="N\cap\{|z|<1\}" /> 上で <InlineMath math="0" />、<InlineMath math="N\cap\{|z|>1\}" /> 上で <InlineMath math="\infty" /> となり、連続性に反する。したがって、<InlineMath math="J(z^2)" /> は単位円周である。</p>
            </ContentBox>
            <p className="leading-relaxed">まず、これらの集合が、写像で不変であることを示します。</p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (完全不変性)">
                <p><InlineMath math="F(R)" /> は開集合で、<InlineMath math="z\in F(R)" /> と <InlineMath math="R(z)\in F(R)" /> は同値である。したがって、<InlineMath math="R^{-1}(F(R)) = F(R)" /> で、<InlineMath math="J(R)" /> も同様に不変である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>開集合であることは、定義から明らかである。<InlineMath math="R(z)\in F(R)" /> とし、その近傍 <InlineMath math="V" /> 上で <InlineMath math="\{R^n\}" /> が正規とする。<InlineMath math="U = R^{-1}(V)" /> は <InlineMath math="z" /> の近傍で、<InlineMath math="U" /> 上の任意の列 <InlineMath math="R^{n_k} = R^{n_k-1}\circ R" /> について、<InlineMath math="V" /> 上で <InlineMath math="R^{n_k-1}" /> の収束部分列をとれば、合成も収束する。よって <InlineMath math="z\in F(R)" /> である。</p>
                <p>逆に <InlineMath math="z\in F(R)" /> とし、<InlineMath math="z" /> の近傍 <InlineMath math="U" />（開円板としてよい）上で <InlineMath math="\{R^n\}" /> が正規とする。<InlineMath math="R(U)" /> は、開写像定理により <InlineMath math="R(z)" /> の近傍である。<InlineMath math="R(U)" /> 上の列 <InlineMath math="R^{n_k}" /> に対し、<InlineMath math="U" /> 上で <InlineMath math="R^{n_k+1}" /> の収束部分列をとる（同じ記号で書く）。球面距離 <InlineMath math="\chi" /> について、任意の <InlineMath math="w\in R(U)" /> は <InlineMath math="w = R(z')" />（<InlineMath math="z'\in U" />）と書けて、次が成り立つ。</p>
                <BlockMath math="\chi\bigl(R^{n_k}(w),R^{n_j}(w)\bigr) = \chi\bigl(R^{n_k+1}(z'),R^{n_j+1}(z')\bigr)" />
                <p>右辺は <InlineMath math="z'" /> について、一様にコーシー的になるので（<InlineMath math="U" /> の任意のコンパクト部分集合で）、<InlineMath math="R^{n_k}" /> は <InlineMath math="R(U)" /> のコンパクト部分集合上で一様収束する。よって <InlineMath math="R(z)\in F(R)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">周期点とジュリア集合</h2>

            <p className="leading-relaxed">周期点の種類と、2 つの集合の関係を調べます。吸引的な不動点の近くでは、近くの点がすべて不動点に引き寄せられるので、振る舞いは安定です。反発的な不動点の近くでは、わずかな違いが拡大されます。</p>

            <ContentBox type="proposition" title="Proposition 9.2-2 (吸引的・反発的な不動点)">
                <p><InlineMath math="p\in\mathbb{C}" /> を、<InlineMath math="R" /> の不動点とする。</p>
                <p>(1) <InlineMath math="p" /> が吸引的ならば、<InlineMath math="p\in F(R)" /> である。</p>
                <p>(2) <InlineMath math="p" /> が反発的ならば、<InlineMath math="p\in J(R)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 吸引的なので、<InlineMath math="p" /> の近傍 <InlineMath math="D" /> が存在して、<InlineMath math="D" /> 上で <InlineMath math="R^n\to p" /> が一様に成り立つ（Theorem 9.1-1 の証明の評価 <InlineMath math="|R(z)-p|\le q|z-p|" />）。したがって <InlineMath math="\{R^n\}" /> は、<InlineMath math="D" /> 上で正規である。</p>
                <p>(2) <InlineMath math="p\in F(R)" /> と仮定して矛盾を導く。<InlineMath math="p" /> の近傍 <InlineMath math="D" />（連結）上で <InlineMath math="\{R^n\}" /> は正規で、<InlineMath math="R^n(p) = p" /> なので、収束する部分列 <InlineMath math="R^{n_k}" /> の極限 <InlineMath math="g" /> は <InlineMath math="g(p) = p" /> を満たし、有限値をとる正則関数である。ワイエルシュトラスの定理により、<InlineMath math="(R^{n_k})'(p)\to g'(p)" /> となり、有限である。一方、<InlineMath math="(R^{n_k})'(p) = \lambda^{n_k}" /> で、<InlineMath math="|\lambda|>1" /> なので、これは <InlineMath math="\infty" /> に発散して矛盾する。よって <InlineMath math="p\in J(R)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ジューコフスキー変換を用いると、<InlineMath math="z^2-2" /> のジュリア集合も、具体的に求められます。</p>

            <ContentBox type="example" title={<span>Example 9.2-3 (<InlineMath math="z^2-2" /> のジュリア集合)</span>}>
                <p><InlineMath math="R(z) = z^2-2" /> では、ジューコフスキー変換 <InlineMath math="h(w) = w+1/w" /> が、<InlineMath math="h(w^2) = h(w)^2-2" /> を満たす。<InlineMath math="h" /> は、<InlineMath math="|w|>1" /> を <InlineMath math="\hat{\mathbb{C}}\setminus[-2,2]" /> へ、正則に全単射に写す。<InlineMath math="R^n(h(w)) = h(w^{2^n})\to\infty" /> が、<InlineMath math="|w|>1" /> で広義一様に成り立つので、<InlineMath math="\hat{\mathbb{C}}\setminus[-2,2]\subset F(R)" /> である。一方、<InlineMath math="x\in[-2,2]" /> の近傍 <InlineMath math="N" /> で、<InlineMath math="R^{n_k}\to g" /> とすると、<InlineMath math="N\setminus[-2,2]" /> が <InlineMath math="N" /> で稠密なので、<InlineMath math="g = \infty" /> で、これは <InlineMath math="R^{n}(x)\in[-2,2]" /> に反する。したがって、<InlineMath math="J(R) = [-2,2]" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">次数 2 以上の有理写像では、ジュリア集合は、次の性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (ジュリア集合の基本性質)">
                <p>次数 <InlineMath math="d\ge2" /> の有理写像 <InlineMath math="R" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="J(R)" /> は、空でないコンパクト集合で、孤立点をもたない（完全集合）。</p>
                <p>(2) <InlineMath math="J(R)" /> は、反発的な周期点の閉包である。</p>
                <p>(3) 例外点以外の任意の <InlineMath math="z" /> に対し、後向き軌道 <InlineMath math="\displaystyle \bigcup_nR^{-n}(z)" /> の閉包は、<InlineMath math="J(R)" /> を含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>これらは、モンテルの定理（<InlineMath math="\hat{\mathbb{C}}" /> の3点を除く値をとる族は正規である）による。<InlineMath math="J(R)" /> の点 <InlineMath math="z" /> の任意の近傍 <InlineMath math="U" /> では、<InlineMath math="\{R^n\}" /> が正規でないので、<InlineMath math="\displaystyle \bigcup_nR^n(U)" /> は、高々2点を除いて球面を覆う。この2点（例外点）は、<InlineMath math="R" /> の逆像で閉じた有限集合で、高々2点に限られる。これと次数が2以上であることから、(3) と、(1) の完全性、<InlineMath math="J(R)\ne\emptyset" /> が従う。(2) は、被覆性により、<InlineMath math="U" /> に、<InlineMath math="R^n(U)\supset U" /> となる反発的な周期点が見つかることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ジュリア集合は、一般に、非常に複雑な形をしています。</p>

            <ContentBox type="remark" title="ジュリア集合の複雑さと感度">
                <p>Theorem 9.2-1 (2) により、ジュリア集合は、反発的な周期点（不安定な点）の閉包で、これらの点の近くでは、近い2点が反復によって離れていくという意味で、実の力学系の初期値鋭敏依存性（Definition 7.1-1）に対応します。実際、ジュリア集合上では、<InlineMath math="R" /> が、カオス的な力学（周期点の稠密性）を示します。ファトゥ集合の連結成分については、サリヴァンの非遊走領域定理により、各成分は、反復で最終的に周期的な成分に写ることが知られています。一方、ジュリア集合は、<InlineMath math="z^2" /> の場合のなめらかな円周から、<InlineMath math="z^2+c" /> の複雑なフラクタル図形まで、さまざまな形をとります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ファトゥ集合は、反復の族が正規となる点の集合で、ジュリア集合はその補集合である。両者は完全不変である（Definition 9.2-2、Proposition 9.2-1）。</li>
                    <li>吸引的な不動点はファトゥ集合に、反発的な不動点はジュリア集合に属する（Proposition 9.2-2）。</li>
                    <li>次数2以上では、ジュリア集合は、空でない完全集合で、反発的な周期点の閉包である（Theorem 9.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
