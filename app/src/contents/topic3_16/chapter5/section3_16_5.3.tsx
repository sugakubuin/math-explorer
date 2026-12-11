import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function Colimits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">極限の定義で射の向きをすべて逆にすると、余極限が得られます。双対原理により、極限について示した一般的な事実は、そのまま余極限にも成り立ちます。ただし、具体的な圏での姿は大きく異なります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">余極限の定義</h2>
            <p className="leading-relaxed">極限が「条件を満たすものを切り出す」構成だとすれば、余極限は「貼り合わせる」構成です。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (余極限)">
                <p>図式 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> の<b>余極限（colimit、帰納極限、順極限、直極限）</b>とは、次の性質をもつ余錐 <InlineMath math="(L, \iota)" /> である。任意の余錐 <InlineMath math="(N, \lambda)" /> に対し、すべての <InlineMath math="j" /> で次を満たす射 <InlineMath math="u \colon L \to N" /> がただ1つ存在する。</p>
                <BlockMath math="u \circ \iota_j = \lambda_j" />
                <p>頂点を <InlineMath math="\mathrm{colim}\, D" /> または <InlineMath math="\displaystyle \varinjlim D" /> と書く。離散な図式の余極限を<b>余積（coproduct、直和）</b> <InlineMath math="\displaystyle \coprod_j A_j" />、平行な射の余極限を<b>余等化子（coequalizer）</b>、<InlineMath math="A \leftarrow C \to B" /> の余極限を<b>押し出し（pushout、融合和）</b> <InlineMath math="A \sqcup_C B" /> という。空の図式の余極限を<b>始対象（initial object）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (集合の圏の余積と余等化子)">
                <p><InlineMath math="\mathbf{Set}" /> の始対象は空集合、余積は非交和である。非交和からの写像は、各成分からの写像の組とちょうど対応するからである。<InlineMath math="f, g \colon A \to B" /> の余等化子は、すべての <InlineMath math="a \in A" /> で <InlineMath math="f(a)" /> と <InlineMath math="g(a)" /> を同一視する、最小の同値関係による商集合 <InlineMath math="B / {\sim}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">どの圏かによって、余積の姿は大きく変わります。</p>

            <ContentBox type="example" title="Example 5.3-2 (余積のさまざまな姿)">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbf{Top}" />：非交和に直和位相を入れたもの。</li>
                    <li><InlineMath math="\mathbf{Ab}" />：直和 <InlineMath math="A \oplus B" />。準同型 <InlineMath math="f, g" /> の組は <InlineMath math="(a, b) \mapsto f(a) + g(b)" /> とただ一通りに対応する。</li>
                    <li><InlineMath math="\mathbf{Grp}" />：自由積 <InlineMath math="A \ast B" />（位相幾何学）。</li>
                    <li>順序集合：上限。</li>
                </ul>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>余積と押し出しの普遍性。一般の場合を示した。</>}>
                <Fig5_3_1 />
            </Figure>
            <p className="leading-relaxed">集合の圏では、すべての余極限を一つの式で表せます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (集合の圏は余完備)">
                <p><InlineMath math="\mathbf{Set}" /> の任意の小さい図式 <InlineMath math="D" /> は余極限をもつ。非交和 <InlineMath math="\displaystyle \coprod_j D_j" /> の元を <InlineMath math="(j, x)" /> と書き、すべての <InlineMath math="\alpha \colon j \to k" /> と <InlineMath math="x \in D_j" /> で次を同一視する最小の同値関係を <InlineMath math="\sim" /> とする。</p>
                <BlockMath math="(j, x) \sim (k, D(\alpha)(x))" />
                <p>このとき、商集合と、<InlineMath math="\iota_j(x) = [j, x]" /> が余極限を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sim" /> の定め方から <InlineMath math="\iota_k D(\alpha) = \iota_j" /> なので、余錐である。余錐 <InlineMath math="(N, \lambda)" /> に対し、<InlineMath math="u[j, x] = \lambda_j(x)" /> と定める。関係 <InlineMath math="(j, x) \approx (k, y)" /> を <InlineMath math="\lambda_j(x) = \lambda_k(y)" /> で定めると、これは同値関係であり、余錐の条件により生成元の対を含む。最小性により <InlineMath math="\sim" /> を含むので、<InlineMath math="u" /> は well-defined である。<InlineMath math="u \iota_j = \lambda_j" /> であり、すべての元は <InlineMath math="[j, x]" /> の形なので、<InlineMath math="u" /> は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">すべての小さい図式の余極限をもつ圏を<b>余完備（cocomplete）</b>といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">貼り合わせとしての余極限</h2>
            <p className="leading-relaxed">余極限の代表的な使い方を見ます。</p>

            <ContentBox type="example" title="Example 5.3-3 (増大列の合併)">
                <p>包含の列 <InlineMath math="X_0 \subset X_1 \subset X_2 \subset \cdots" /> の <InlineMath math="\mathbf{Set}" /> における余極限は、合併 <InlineMath math="\displaystyle \bigcup_n X_n" /> である。合併の上の写像は、整合的な写像の列 <InlineMath math="\lambda_n \colon X_n \to N" /> とちょうど対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">位相空間や群では、押し出しが重要な役割を果たします。</p>

            <ContentBox type="example" title="Example 5.3-4 (空間と群の押し出し)">
                <p>位相空間 <InlineMath math="X" /> が開集合 <InlineMath math="U, V" /> の合併のとき、包含からなる <InlineMath math="U \leftarrow U \cap V \to V" /> の押し出しは <InlineMath math="X" /> である。<InlineMath math="U, V" /> で連続で <InlineMath math="U \cap V" /> で一致する写像は、貼り合わせて <InlineMath math="X" /> 上の連続写像になるからである。また <InlineMath math="\mathbf{Grp}" /> の押し出しは融合積である。</p>
            </ContentBox>
            <p className="leading-relaxed">この2つを組み合わせると、位相幾何学のファン・カンペンの定理の意味がはっきりします。<InlineMath math="U" />、<InlineMath math="V" />、<InlineMath math="U \cap V" /> が弧状連結で、基点が共通部分にあるとき、定理は次の同型を主張しました。</p>
            <BlockMath math="\begin{aligned} \pi_1(X) &\cong \pi_1(U) \ast_{\pi_1(U \cap V)} \pi_1(V) \end{aligned}" />
            <p className="leading-relaxed">これは、関手 <InlineMath math="\pi_1" /> がこの形の押し出しを保つ、という主張です。基本群はすべての余極限を保つわけではないので、仮定が必要になります。</p>
            <p className="leading-relaxed">余積と余等化子があれば、すべての余極限が作れます。これは Theorem 5.2-1 の双対であり、別の証明は要りません。</p>

            <ContentBox type="example" title="Example 5.3-5 (アーベル群の余極限)">
                <p><InlineMath math="\mathbf{Ab}" /> には直和があり、<InlineMath math="f, g \colon A \to B" /> の余等化子は商群 <InlineMath math="B / \mathrm{Im}(f - g)" /> である。よって <InlineMath math="\mathbf{Ab}" /> は余完備である。図式 <InlineMath math="D" /> の余極限は、直和 <InlineMath math="\displaystyle \bigoplus_j D_j" /> を、<InlineMath math="\iota_k(D(\alpha) x) - \iota_j(x)" /> の全体が生成する部分群で割ったものになる。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、極限と余極限の現れ方の違いを述べておきます。</p>

            <ContentBox type="remark" title="極限と余極限の非対称性">
                <p>圏の公理は双対ですが、<InlineMath math="\mathbf{Set}" /> は自分の反対圏と同値ではありません。そのため、<InlineMath math="\mathbf{Set}" /> では極限が部分集合、余極限が商集合という、性質の異なる構成になります。一般に、代数系の圏では極限は台集合で計算できますが、余極限は台集合では計算できないことが多いです。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、関手が極限を保つかどうかを調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>余極限は、極限の射の向きを逆にした普遍的な余錐である。</li>
                    <li><InlineMath math="\mathbf{Set}" /> の余極限は、非交和を同値関係で割ったものである。</li>
                    <li>余積は、圏によって非交和、直和、自由積などになる。</li>
                    <li>ファン・カンペンの定理は、基本群が押し出しを保つという主張である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
