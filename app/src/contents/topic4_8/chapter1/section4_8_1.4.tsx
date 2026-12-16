import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function TopologicalTransitivity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">カオス的な系の特徴の1つは、状態空間のどの部分も、時間がたてば他のどの部分にも混ざり合うことです。この性質を位相的に定式化したのが位相的推移性で、稠密な軌道の存在と深く結びついています。本節では、その定義と基本定理を述べ、より強い混合性との違いを見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的推移性と稠密軌道</h2>
            <p className="leading-relaxed">以下、<InlineMath math="X" /> は完備な可分距離空間（特に断らなければコンパクト距離空間）、<InlineMath math="f : X\to X" /> は連続写像とします。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (位相的推移性)">
                <p>任意の空でない開集合 <InlineMath math="U,V\subset X" /> に対して、ある <InlineMath math="n\ge1" /> が存在して、次が成り立つとき、<InlineMath math="f" /> は<b>位相的推移的（topologically transitive）</b>であるという。</p>
                <BlockMath math="f^n(U)\cap V\ne\emptyset" />
                <p>前向き軌道 <InlineMath math="O^+(x)" /> が <InlineMath math="X" /> で稠密であるような点 <InlineMath math="x" /> を、<b>稠密軌道</b>をもつ点という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (無理数回転)">
                <p>無理数 <InlineMath math="\alpha" /> による回転 <InlineMath math="R_\alpha(x) = x+\alpha \bmod 1" /> を考える。点 <InlineMath math="n\alpha \bmod 1" />（<InlineMath math="n = 0,1,2,\ldots" />）は、すべて異なる（<InlineMath math="n\alpha - m\alpha\in\mathbb{Z}" /> は <InlineMath math="n = m" /> を導く）。<InlineMath math="\varepsilon>0" /> に対し、<InlineMath math="S^1" /> は長さ <InlineMath math="\varepsilon" /> 未満の有限個の区間で被われる。鳩の巣原理により、<InlineMath math="N > 1/\varepsilon" /> 個の点 <InlineMath math="0,\alpha,\ldots,(N-1)\alpha" /> のうち、2点 <InlineMath math="m\alpha,\ n\alpha" />（<InlineMath math="m<n" />）の距離が <InlineMath math="\varepsilon" /> 未満となる。<InlineMath math="k = n-m" /> とおくと、<InlineMath math="R_\alpha^k" /> は長さ <InlineMath math="0<\delta<\varepsilon" /> の回転で、点 <InlineMath math="x" /> の軌道 <InlineMath math="\{x+jk\alpha\}" /> は、刻み <InlineMath math="\delta" /> で円周を一周する。よって軌道は <InlineMath math="\varepsilon" /> 稠密であり、<InlineMath math="\varepsilon" /> は任意なので、すべての軌道が稠密である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>無理数回転の軌道。</>}>
                <Fig1_4_1 />
            </Figure>

            <p className="leading-relaxed">稠密軌道の存在と推移性の関係は、次の定理で整理されます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (バーコフの推移性定理)">
                <p><InlineMath math="X" /> は孤立点をもたない完備可分距離空間、<InlineMath math="f : X\to X" /> は連続写像とする。</p>
                <p>(1) <InlineMath math="f" /> が稠密な前向き軌道をもつならば、<InlineMath math="f" /> は位相的推移的である。</p>
                <p>(2) <InlineMath math="f" /> が位相的推移的ならば、稠密な前向き軌道をもつ点の全体は、<InlineMath math="X" /> の稠密な <InlineMath math="G_\delta" /> 集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="O^+(x)" /> が稠密とする。空でない開集合 <InlineMath math="U" /> は、孤立点がないので無限個の点を含む。軌道の稠密性より、<InlineMath math="O^+(x)\cap U" /> は空でなく、有限個を除いても <InlineMath math="U" /> の空でない開部分集合が残るので、<InlineMath math="O^+(x)\cap U" /> は無限集合である。<InlineMath math="V" /> についても同様である。よって <InlineMath math="f^i(x)\in U" /> かつ <InlineMath math="f^j(x)\in V" />（<InlineMath math="j>i" />）となる <InlineMath math="i,j" /> がとれ、<InlineMath math="f^{j-i}(f^i(x)) = f^j(x)\in V" /> となるので <InlineMath math="f^{j-i}(U)\cap V\ne\emptyset" /> である。</p>
                <p>(2) <InlineMath math="X" /> の可算な開基 <InlineMath math="\{B_k\}" /> をとる。<InlineMath math="\displaystyle W_k = \bigcup_{n\ge1}f^{-n}(B_k)" /> は開集合である。任意の空でない開集合 <InlineMath math="V" /> について、推移性から <InlineMath math="f^n(V)\cap B_k\ne\emptyset" /> となる <InlineMath math="n" /> があり、<InlineMath math="V\cap f^{-n}(B_k)\ne\emptyset" /> なので、<InlineMath math="W_k" /> は稠密である。ベールのカテゴリー定理（2-5 位相空間論 の Theorem 10.6-1）より、<InlineMath math="\displaystyle \bigcap_kW_k" /> は稠密な <InlineMath math="G_\delta" /> 集合である。<InlineMath math="\displaystyle x\in\bigcap_kW_k" /> は、すべての <InlineMath math="B_k" /> に軌道が入るので、稠密軌道をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の (2) は、稠密軌道をもつ点が、「ほとんどすべて」のベールの意味での点であることを示しています。</p>

            <ContentBox type="example" title="Example 1.4-2 (倍写像の推移性)">
                <p>倍写像 <InlineMath math="f(x) = 2x \bmod 1" /> は、長さ <InlineMath math="\ell" /> の区間 <InlineMath math="I" /> を長さ <InlineMath math="2\ell" /> の区間（<InlineMath math="2\ell<1" /> のとき）に写す。空でない開集合 <InlineMath math="U" /> は区間 <InlineMath math="I" /> を含むので、<InlineMath math="2^n\ell\ge1" /> となる <InlineMath math="n" /> では <InlineMath math="f^n(I) = S^1" /> である。したがって、<InlineMath math="n" /> が十分大きければ、任意の開集合 <InlineMath math="V" /> について <InlineMath math="f^n(U)\cap V\ne\emptyset" /> であり、<InlineMath math="f" /> は位相的推移的である。Theorem 1.4-1 (2) により、稠密軌道をもつ点が存在する。たとえば、<InlineMath math="x" /> の2進展開に、すべての有限の0-1列が現れる点（正規数）の軌道は稠密である。</p>
            </ContentBox>
            <p className="leading-relaxed">推移性の他の特徴づけとして、不変な閉集合の分類があります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (不変閉集合の自明性)">
                <p><InlineMath math="f" /> が位相的推移的で、閉集合 <InlineMath math="A" /> が <InlineMath math="f(A)\subset A" /> を満たし、空でない内部をもつならば、<InlineMath math="A = X" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U = \mathrm{int}\,A\ne\emptyset" /> とする。任意の空でない開集合 <InlineMath math="V" /> に対し、推移性より <InlineMath math="f^n(U)\cap V\ne\emptyset" /> となる <InlineMath math="n" /> がある。<InlineMath math="f^n(U)\subset f^n(A)\subset A" /> なので <InlineMath math="A\cap V\ne\emptyset" /> である。したがって <InlineMath math="A" /> は <InlineMath math="X" /> で稠密で、閉集合なので <InlineMath math="A = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的混合性</h2>
            <p className="leading-relaxed">推移性は、ある時刻に <InlineMath math="U" /> が <InlineMath math="V" /> に届くことを要請するだけです。すべての十分大きな時刻でこれが成り立つとき、より強い混合性が得られます。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (位相的混合性)">
                <p>任意の空でない開集合 <InlineMath math="U,V" /> に対して、ある <InlineMath math="N" /> が存在して、すべての <InlineMath math="n\ge N" /> で次が成り立つとき、<InlineMath math="f" /> は<b>位相的混合的（topologically mixing）</b>であるという。</p>
                <BlockMath math="f^n(U)\cap V\ne\emptyset" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (倍写像は混合的)">
                <p>Example 1.4-2 で、<InlineMath math="n\ge N" />（<InlineMath math="2^N\ell\ge1" />）のすべてで <InlineMath math="f^n(U) = S^1" /> であったから、倍写像は位相的混合的である。</p>
            </ContentBox>
            <p className="leading-relaxed">混合性は推移性より真に強いことを、無理数回転で確かめます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (無理数回転は混合的でない)">
                <p>無理数回転 <InlineMath math="R_\alpha" /> は、位相的推移的であるが、位相的混合的ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>推移性は Example 1.4-1 と Theorem 1.4-1 (1) による。混合的でないことを示す。<InlineMath math="\|\alpha\|" /> を <InlineMath math="\alpha" /> から最も近い整数までの距離とする。<InlineMath math="\|\alpha\|>0" /> である。<InlineMath math="4\varepsilon<\|\alpha\|" /> と <InlineMath math="\varepsilon<1/8" /> を満たす <InlineMath math="\varepsilon" /> をとり、<InlineMath math="U = B(0,\varepsilon)" />、<InlineMath math="V = B(1/2,\varepsilon)" /> とおく。<InlineMath math="R_\alpha^n(U) = B(n\alpha,\varepsilon)" /> であり、これが <InlineMath math="V" /> と交わることは <InlineMath math="d(n\alpha,1/2)<2\varepsilon" /> と同値である。もしすべての <InlineMath math="n\ge N" /> でこれが成り立つとすると、<InlineMath math="n" /> と <InlineMath math="n+1" /> の両方で成り立つので、<InlineMath math="d(\alpha,0)<4\varepsilon" /> となり、<InlineMath math="\|\alpha\|<4\varepsilon" /> と矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、第1章の基礎概念がそろいました。最後に、連続時間の場合に触れておきます。</p>

            <ContentBox type="remark" title="流れの推移性と、遍歴性の予告">
                <p>流れ <InlineMath math="\varphi^t" /> に対する位相的推移性は、「ある <InlineMath math="t>0" /> について <InlineMath math="\varphi^t(U)\cap V\ne\emptyset" />」で定義され、Theorem 1.4-1 も同様に成り立ちます。ただし、推移性は位相の概念で、軌道が空間のどこにどれだけの時間を過ごすか（時間平均）という量的な情報は与えません。これは第8章で、不変測度とエルゴード性として扱います。無理数回転は、推移的ですが、軌道がどの区間にもその長さに比例する時間だけ滞在する（一様分布する）という強い性質をもち、これがエルゴード性の原型です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位相的推移性は、どの開集合も、いつかどの開集合に届くという性質で、稠密軌道の存在と結びつく（Definition 1.4-1、Theorem 1.4-1）。</li>
                    <li>無理数回転や倍写像は推移的である（Example 1.4-1、Example 1.4-2）。</li>
                    <li>混合性は、すべての十分大きな時刻での到達を要請し、推移性より真に強い（Definition 1.4-2、Proposition 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
