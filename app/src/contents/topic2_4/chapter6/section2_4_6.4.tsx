import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EquivalencesOfAC() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「元を選ぶ」「極大元を探す」「一列に並べる」――これらは一見すると全く異なる主張に見えます。
                しかし、数学的に驚くべき事実は、これらがすべて<strong>論理的に等価</strong>であるということです。
                この最後のセクションでは、これらの命題がつくる巨大な「同値の環」と、選択公理が現代数学において果たす役割について総括します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3命題の同値性</h2>

            <p>
                標準的な集合論（ZF）の枠組みにおいて、次の定理が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (同値性の定理)">
                <p>
                    以下の3つの主張は、ZF公理系の下で互いに同値である。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-4 ml-4 font-semibold">
                    <li>選択公理 (Axiom of Choice)</li>
                    <li>ツォルンの補題 (Zorn's Lemma)</li>
                    <li>整列定理 (Well-ordering Theorem)</li>
                </ol>
            </ContentBox>

            <div className="space-y-8">
            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (3)：選択公理を認めると、Theorem 6.3-1 の証明により、任意の集合は整列できる（整列定理）。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (2)：整列定理を認めると、Theorem 6.2-1 の証明により、帰納的順序集合は極大元をもつ（ツォルンの補題）。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：ツォルンの補題を認めると、Proposition 6.2-2 により、選択関数が存在する（選択公理）。</p>
                <p className="mt-2">以上の循環により、3つの主張は互いに同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                3つの命題が同値であることを、最も簡単な集合で確認しておきます。
            </p>

            <ContentBox type="example" title="Example 6.4-1 (可算集合における3命題)">
                <p><InlineMath math="A = \mathbb{N}" /> では、通常の順序が整列順序であり（整列定理が具体的に成り立つ）、<InlineMath math="\Phi(S) = \min S" /> が選択関数を与える（選択公理が具体的に成り立つ）。選択公理と同値であるといっても、この場合は公理を用いずに実現できる。非自明なのは、<InlineMath math="\mathbb{R}" /> や任意の集合のような、具体的な選び方・順序が与えられない場合である。</p>
            </ContentBox>

            </div>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">選択公理がもたらす「光」と「影」</h2>

            <p>
                選択公理を認めることで、数学は飛躍的に豊かになりましたが、同時に私たちの直感を激しく揺さぶる結果も導かれます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <ContentBox type="remark" title="選択公理の光と影">
                <p>選択公理を認めることで、数学は飛躍的に豊かになりました。「任意のベクトル空間は基底を持つ」「任意の可換環は極大イデアルを持つ」「コンパクト空間の直積はコンパクトである（チコノフの定理）」など、現代数学の「当たり前」が支えられています。</p>
                <p className="mt-2">一方で、直感を激しく揺さぶる結果も導かれます。選択公理を認めると、「一つの球体を有限個に分割し、それらを回転・平行移動して並べ替えるだけで、元の球体と同じ大きさの球体を2つ作ることができる」というバナッハ＝タルスキーのパラドックスが証明できます。これは、選択公理によって「体積が定義できないほど複雑な図形」が構成できてしまうことを意味しています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「3命題の同値性」の説明を終えます。最後に、この節の要点を振り返っておきます。
            </p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>選択公理</strong>、<strong>ツォルンの補題</strong>、<strong>整列定理</strong>の3つは、ZF公理系の下で論理的に同値である。</li>
                    <li>これらは現代数学（解析・代数・幾何）の極めて広範な定理の証明において、暗黙的または明示的な基礎をなしている。</li>
                    <li>一方で、バナッハ＝タルスキーのパラドックスのように、常識に反する帰結を導く側面も持っている。</li>
                    <li>これらを公理として認めるかどうかは、私たちがどのような「数学の世界」を採用するかという選択の問題でもある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
