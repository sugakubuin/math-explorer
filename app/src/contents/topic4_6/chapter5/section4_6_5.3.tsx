import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TensorFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積、線形変換、曲率などは、接ベクトルと余接ベクトルをいくつか受け取る多重線形な量です。これらをまとめてテンソル場として扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">長さや角度を測るには、2本の接ベクトルから数を返すものが必要です。このように、いくつかのベクトルを受け取る量を、各点に滑らかに配ったものを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソル束</h2>
            <p className="leading-relaxed">多重線形代数学で、ベクトル空間 <InlineMath math="V" /> の <InlineMath math="(r,s)" /> 型テンソルを学びました。ここでは、<InlineMath math="(V^*)^r \times V^s" /> 上の実多重線形形式とみなします。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (テンソル場)">
                <p><InlineMath math="(r,s)" /> 型テンソルを <InlineMath math="T_pM" /> について考えた空間 <InlineMath math="T^r_s(T_pM)" /> の全体 <InlineMath math="\displaystyle T^r_sM = \bigsqcup_pT^r_s(T_pM)" /> を<b>テンソル束</b>という。その切断を <InlineMath math="(r,s)" /> 型の<b>テンソル場（tensor field）</b>という。局所座標では、次の形の和になる。</p>
                <BlockMath math="\begin{aligned} T = \sum &T^{i_1\cdots i_r}{}_{j_1\cdots j_s} \,\partial_{i_1} \otimes \cdots \otimes \partial_{i_r} \\ &\otimes dx^{j_1} \otimes \cdots \otimes dx^{j_s} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (計量と恒等テンソル)">
                <p><InlineMath math="g = dx \otimes dx + dy \otimes dy" /> は <InlineMath math="(0,2)" /> 型で、<InlineMath math="g(u,v)" /> は平面の内積である。<InlineMath math="\displaystyle \delta = \sum\partial_i \otimes dx^i" /> は <InlineMath math="(1,1)" /> 型で、各点の恒等写像にあたる。</p>
            </ContentBox>
            <p className="leading-relaxed">成分の変換は、<InlineMath math="\partial_i" /> と <InlineMath math="dx^j" /> の変換則を掛け合わせたもので滑らかです。よって Theorem 4.1-1 より <InlineMath math="T^r_sM" /> はベクトル束になります。<InlineMath math="(1,0)" /> 型はベクトル場、<InlineMath math="(0,1)" /> 型は1次形式、<InlineMath math="(0,0)" /> 型は関数です。写像 <InlineMath math="F" /> に対し、<InlineMath math="(0,s)" /> 型のテンソル場は <InlineMath math="(F^*T)(v_1,\ldots,v_s) = T(dF\,v_1, \ldots, dF\,v_s)" /> で引き戻せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">テンソル場の型は、受け取る余ベクトルと接ベクトルの個数を表します。<InlineMath math="(0,2)" /> 型の代表例が計量で、<InlineMath math="(1,1)" /> 型は各点の接空間の線形変換とみなせます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">テンソルの判定法</h2>
            <p className="leading-relaxed">ベクトル場の組に関数を対応させる操作が、テンソル場から来ているかを判定できると便利です。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (テンソル判定定理)">
                <p><InlineMath math="\tau : \mathfrak{X}(M)^s \to C^\infty(M)" /> が各変数について <InlineMath math="C^\infty(M)" /> 線形、すなわち和と関数倍を保つとする。このとき <InlineMath math="(0,s)" /> 型テンソル場 <InlineMath math="T" /> で、<InlineMath math="\tau(X_1,\ldots,X_s)(p) = T_p(X_1(p),\ldots,X_s(p))" /> となるものがただ1つある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>値が <InlineMath math="X_i(p)" /> だけで決まることを示せばよく、線形性より、ある <InlineMath math="X_i" /> が <InlineMath math="p" /> で <InlineMath math="0" /> のとき値が <InlineMath math="0" /> であることを示す。まず <InlineMath math="X_i" /> が <InlineMath math="p" /> の近傍で <InlineMath math="0" /> なら、そこに台をもち <InlineMath math="\rho(p) = 1" /> の関数に対し <InlineMath math="\rho X_i = 0" /> なので、<InlineMath math="\rho(p)\tau(\ldots) = 0" /> である。よって値は <InlineMath math="p" /> の近くの <InlineMath math="X_i" /> で決まる。次に座標で <InlineMath math="\displaystyle X_i = \sum a^j\partial_j" />、<InlineMath math="a^j(p) = 0" /> とする。<InlineMath math="a^j" /> と <InlineMath math="\partial_j" /> を切断関数で全体に広げると、線形性より</p>
                <BlockMath math="\tau(\ldots, X_i, \ldots)(p) = \sum_ja^j(p)\,\tau(\ldots, \partial_j, \ldots)(p) = 0" />
                <p>である。得られる <InlineMath math="T" /> の成分は <InlineMath math="\tau" /> を座標場に作用させたもので、滑らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">判定定理の条件は、関数倍が外にそのまま出ることです。このとき、ある点での値は、ベクトル場のその点での値だけで決まります。ベクトル場を微分する操作は、一般にこの性質をもちません。</p>

            <p className="leading-relaxed">線形でない操作の例も見ておきます。</p>

            <ContentBox type="example" title="Example 5.3-2 (テンソルでない操作)">
                <p><InlineMath math="\tau(X,Y) = [X,Y]f" />（<InlineMath math="f" /> は固定）は、<InlineMath math="\tau(X, hY) = h\,\tau(X,Y) + (Xh)(Yf)" /> となる。余分な項があるので <InlineMath math="C^\infty(M)" /> 線形でなく、テンソル場ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">同じ定理は、値がベクトル場になる操作にも使えます。<InlineMath math="\mathfrak{X}(M)^s \to \mathfrak{X}(M)" /> の <InlineMath math="C^\infty(M)" /> 線形な操作は、<InlineMath math="(1,s)" /> 型テンソル場と対応します。</p>

            <ContentBox type="remark" title="リーマン計量">
                <p>各点で正定値な対称 <InlineMath math="(0,2)" /> 型テンソル場をリーマン計量といいます。1の分割で局所的な内積を足し合わせると、どの多様体にも存在することがわかります。長さ、角度、体積、曲率はこの計量から定まり、微分幾何の対象になります。</p>
            </ContentBox>
            <p className="leading-relaxed">テンソル場という言葉で、さまざまな量を統一的に扱えるようになりました。次節では、テンソル場をベクトル場の方向に微分する方法を定めます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>テンソル場は、テンソル束の切断である（Definition 5.3-1）。</li>
                    <li><InlineMath math="(0,s)" /> 型テンソル場は写像で引き戻せる。</li>
                    <li><InlineMath math="C^\infty(M)" /> 線形な操作は、テンソル場と対応する（Theorem 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
