import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfAdjoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">随伴は、片方の関手からもう片方をほぼ完全に決定します。さらに、右随伴は極限を、左随伴は余極限を保つという強い性質があります。本節でこれらを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と合成</h2>
            <p className="leading-relaxed">自由群が同型を除いて一意に定まるように、随伴も一意です。左随伴の値 <InlineMath math="FA" /> は、単位 <InlineMath math="\eta_A" /> と組にすると、<InlineMath math="A" /> から <InlineMath math="G" /> への普遍射になります。普遍射は同型を除いて一意なので、左随伴も同型を除いて一意に決まります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (随伴の一意性)">
                <p><InlineMath math="F" /> と <InlineMath math="F'" /> がともに <InlineMath math="G" /> の左随伴ならば <InlineMath math="F \cong F'" /> である。<InlineMath math="G" /> と <InlineMath math="G'" /> がともに <InlineMath math="F" /> の右随伴ならば <InlineMath math="G \cong G'" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\eta, \eta'" /> をそれぞれの単位とする。各 <InlineMath math="A" /> で <InlineMath math="\eta_A" /> と <InlineMath math="\eta'_A" /> は <InlineMath math="A" /> から <InlineMath math="G" /> への普遍射なので（Theorem 6.1-2）、<InlineMath math="G(u_A)\, \eta_A = \eta'_A" /> となる同型射 <InlineMath math="u_A \colon FA \to F'A" /> がただ1つある。<InlineMath math="a \colon A \to B" /> に対し、<InlineMath math="G(u_B\, F a)\, \eta_A" /> と <InlineMath math="G(F' a\, u_A)\, \eta_A" /> はともに <InlineMath math="\eta'_B\, a" /> に等しい。普遍性の一意性により <InlineMath math="u_B\, F a = F' a\, u_A" /> となり、<InlineMath math="u" /> は自然同型である。右随伴については、反対圏に移して同じ議論をする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">反対圏に移す際には、次の事実を使います。<InlineMath math="F \dashv G" /> のとき、全単射の向きを読み替えると <InlineMath math="G^{\mathrm{op}} \dashv F^{\mathrm{op}}" /> になります。</p>

            <ContentBox type="example" title="Example 6.3-1 (自由アーベル群の2つの作り方)">
                <p>包含 <InlineMath math="\mathbf{Ab} \to \mathbf{Grp}" /> と忘却 <InlineMath math="\mathbf{Grp} \to \mathbf{Set}" /> の合成は、<InlineMath math="\mathbf{Ab}" /> の忘却関手である。自由群をアーベル化した群も、直和 <InlineMath math="\mathbb{Z}^{(S)}" /> も、その左随伴の値なので同型である。</p>
            </ContentBox>
            <p className="leading-relaxed">この例で使ったように、随伴は合成できます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (随伴の合成)">
                <p><InlineMath math="F \dashv G" />（<InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" />）かつ <InlineMath math="H \dashv K" />（<InlineMath math="H \colon \mathcal{D} \to \mathcal{E}" />）ならば、次が成り立つ。</p>
                <BlockMath math="H F \dashv G K" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自然な全単射を2回使う。</p>
                <BlockMath math="\begin{aligned} \mathrm{Hom}_{\mathcal{E}}(H F A, E) &\cong \mathrm{Hom}_{\mathcal{D}}(F A, K E) \\ &\cong \mathrm{Hom}_{\mathcal{C}}(A, G K E) \end{aligned}" />
                <p>どちらも <InlineMath math="A" /> と <InlineMath math="E" /> について自然なので、合成も自然である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の保存</h2>
            <p className="leading-relaxed">随伴の最も重要な性質を示します。たとえば、忘却関手 <InlineMath math="\mathbf{Grp} \to \mathbf{Set}" /> は自由群関手の右随伴なので、極限の一種である直積を保ちます。実際、群の直積の台集合は、台集合の直積です。身近な構成の多くが、この性質から説明できます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (右随伴は極限を保存する)">
                <p>関手 <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> が左随伴 <InlineMath math="F" /> をもつならば、<InlineMath math="G" /> は <InlineMath math="\mathcal{D}" /> に存在するすべての極限を保存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(L, \pi)" /> を <InlineMath math="D" /> の極限錐とする。<InlineMath math="(N, \lambda)" /> を <InlineMath math="GD" /> の上の錐とし、<InlineMath math="\mu_j = \varphi^{-1}(\lambda_j) \colon F N \to D_j" /> とおく。<InlineMath math="\varphi" /> の自然性により次が成り立つ。</p>
                <BlockMath math="\varphi(D \alpha \circ \mu_j) = G D \alpha \circ \lambda_j = \lambda_k" />
                <p>よって <InlineMath math="D\alpha\, \mu_j = \mu_k" /> となり、<InlineMath math="\mu" /> は <InlineMath math="D" /> の上の錐である。ゆえに <InlineMath math="\pi_j v = \mu_j" /> となる <InlineMath math="v \colon F N \to L" /> がただ1つある。<InlineMath math="u = \varphi(v)" /> とすると、自然性により <InlineMath math="G \pi_j\, u = \varphi(\pi_j v)" /> である。したがって、条件 <InlineMath math="G \pi_j\, u = \lambda_j" /> は <InlineMath math="\pi_j v = \mu_j" /> と同値である。これを満たす <InlineMath math="u" /> はただ1つなので、<InlineMath math="(GL, G\pi)" /> は極限錐である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">双対原理から、左随伴についての結果が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (左随伴は余極限を保存する)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が右随伴をもつならば、<InlineMath math="F" /> は <InlineMath math="\mathcal{C}" /> に存在するすべての余極限を保存する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F \dashv G" /> ならば <InlineMath math="G^{\mathrm{op}} \dashv F^{\mathrm{op}}" /> である。よって <InlineMath math="F^{\mathrm{op}}" /> は右随伴であり、Theorem 6.3-3 により極限を保存する。これは <InlineMath math="F" /> が余極限を保存することである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この2つの結果は、計算にも否定にも使えます。</p>

            <ContentBox type="example" title="Example 6.3-2 (保存性の使い方)">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由群関手は左随伴なので、<InlineMath math="F(S \sqcup T) \cong F S \ast F T" /> である。</li>
                    <li><InlineMath math="- \otimes V" /> は左随伴なので、直和と可換である。すなわち <InlineMath math="(X \oplus Y) \otimes V \cong (X \otimes V) \oplus (Y \otimes V)" /> である。</li>
                    <li>アーベル化は左随伴なので、<InlineMath math="(G \ast H)^{\mathrm{ab}} \cong G^{\mathrm{ab}} \oplus H^{\mathrm{ab}}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (右随伴がないことの判定)">
                <p>忘却関手 <InlineMath math="U \colon \mathbf{Grp} \to \mathbf{Set}" /> は右随伴をもたない。もし右随伴をもてば、<InlineMath math="U" /> は左随伴となるので、始対象を始対象に送る。しかし、始対象である自明な群の台集合は1点であり、空集合ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">逆に、極限を保存する関手が左随伴をもつかどうかは、追加の条件が必要です。</p>

            <ContentBox type="remark" title="随伴関手定理">
                <p>フレイドの随伴関手定理は、次を主張します。<InlineMath math="\mathcal{D}" /> が完備で、<InlineMath math="G" /> がすべての小さい極限を保存し、各対象 <InlineMath math="A" /> について「解集合条件」という大きさの条件が満たされれば、<InlineMath math="G" /> は左随伴をもちます。解集合条件は、普遍射の候補を集合の範囲に絞れることを要求するもので、省くことはできません。本コースでは証明しません。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、随伴を片側の圏だけから眺めた構造であるモナドを調べます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>左随伴と右随伴は、存在すれば自然同型を除き一意である。</li>
                    <li>随伴は合成できる。</li>
                    <li>右随伴は極限を、左随伴は余極限を保存する。</li>
                    <li>保存性は、構成の計算と、随伴の非存在の証明に使える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
