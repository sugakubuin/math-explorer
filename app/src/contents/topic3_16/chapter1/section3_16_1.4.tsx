import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1 } from '../figures/Figures';

export default function ProductAndOppositeCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、圏から新しい圏を作る2つの構成を学びます。特に、射の向きをすべて逆にする反対圏は、一つの定理から「もう一つの定理」を自動的に与えてくれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">反対圏と双対原理</h2>
            <p className="leading-relaxed">圏の公理は、射の向きを一斉に逆にしても変わらない形をしています。この対称性を、圏の構成として表します。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (反対圏)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の<b>反対圏（opposite category、双対圏 dual category）</b> <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> を次で定める。対象は <InlineMath math="\mathcal{C}" /> と同じで、射の集合は次のとおりとする。</p>
                <BlockMath math="\mathrm{Hom}_{\mathcal{C}^{\mathrm{op}}}(A, B) = \mathrm{Hom}_{\mathcal{C}}(B, A)" />
                <p><InlineMath math="\mathcal{C}" /> の射 <InlineMath math="f" /> を <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> の射とみたものを <InlineMath math="f^{\mathrm{op}}" /> と書く。合成は <InlineMath math="g^{\mathrm{op}} \circ f^{\mathrm{op}} = (f \circ g)^{\mathrm{op}}" />、恒等射は <InlineMath math="\mathrm{id}_A^{\mathrm{op}}" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (順序の反転とモノイドの反転)">
                <p>前順序集合 <InlineMath math="P" /> の定める圏の反対圏は、順序を逆にした前順序集合の定める圏である。<InlineMath math="\mathbf{B}M" /> の反対圏は、演算を <InlineMath math="x \ast y = y x" /> に取り替えたモノイドの定める圏である。いずれも <InlineMath math="(\mathcal{C}^{\mathrm{op}})^{\mathrm{op}} = \mathcal{C}" /> を満たす。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>反対圏での射の向き。一般の場合を示した。</>}>
                <Fig1_4_1 />
            </Figure>
            <p className="leading-relaxed">反対圏では、ある概念が別の概念に入れ替わります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (モノ射とエピ射の双対性)">
                <p><InlineMath math="\mathcal{C}" /> の射 <InlineMath math="f" /> がエピ射であることと、<InlineMath math="f^{\mathrm{op}}" /> が <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> のモノ射であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f^{\mathrm{op}}" /> がモノ射であるとは、<InlineMath math="f^{\mathrm{op}} g^{\mathrm{op}} = f^{\mathrm{op}} h^{\mathrm{op}}" /> から <InlineMath math="g = h" /> が従うことである。左辺は <InlineMath math="(g f)^{\mathrm{op}}" />、右辺は <InlineMath math="(h f)^{\mathrm{op}}" /> なので、この条件は「<InlineMath math="g f = h f" /> ならば <InlineMath math="g = h" />」と同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ考え方は、どんな主張にも使えます。圏の言葉（対象、射、始域、終域、合成、恒等射）だけで書かれた文 <InlineMath math="\sigma" /> に対し、始域と終域を入れ替え、合成の順序を逆にした文を <InlineMath math="\sigma^{\mathrm{op}}" /> と書き、<InlineMath math="\sigma" /> の<b>双対（dual）</b>といいます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (双対原理)">
                <p>文 <InlineMath math="\sigma" /> がすべての圏で成り立つならば、その双対 <InlineMath math="\sigma^{\mathrm{op}}" /> もすべての圏で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反対圏の定義により、<InlineMath math="\mathcal{C}" /> で <InlineMath math="\sigma^{\mathrm{op}}" /> が成り立つことと、<InlineMath math="\mathcal{C}^{\mathrm{op}}" /> で <InlineMath math="\sigma" /> が成り立つことは同じである。<InlineMath math="\mathcal{C}^{\mathrm{op}}" /> も圏なので、仮定により <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> で <InlineMath math="\sigma" /> が成り立つ。よって、任意の圏 <InlineMath math="\mathcal{C}" /> で <InlineMath math="\sigma^{\mathrm{op}}" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理を使うと、証明の手間が半分になります。</p>

            <ContentBox type="example" title="Example 1.4-2 (双対原理の使い方)">
                <p>「モノ射の合成はモノ射である」は、モノ射の定義にある打ち消しを2回使えば示せる。その双対は「エピ射の合成はエピ射である」であり、双対原理により、別の証明は要らない。同様に「分裂モノ射でかつエピ射ならば同型射」の双対は、「分裂エピ射でかつモノ射ならば同型射」である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積圏</h2>
            <p className="leading-relaxed">2つの対象を同時に動かす構成を扱うには、2つの圏を組にします。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (積圏)">
                <p>圏 <InlineMath math="\mathcal{C}, \mathcal{D}" /> の<b>積圏（product category）</b> <InlineMath math="\mathcal{C} \times \mathcal{D}" /> を次で定める。対象は対象の組 <InlineMath math="(A, X)" />、射 <InlineMath math="(A, X) \to (B, Y)" /> は射の組 <InlineMath math="(f, u)" />（<InlineMath math="f \colon A \to B" />、<InlineMath math="u \colon X \to Y" />）とする。合成と恒等射は成分ごとに定める。</p>
                <BlockMath math="(g, v) \circ (f, u) = (g \circ f, v \circ u)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (積圏の例)">
                <p><InlineMath math="\mathbf{2} \times \mathbf{2}" /> は4つの対象をもち、恒等射でない射は、4辺と対角線の5本である。2通りの辺の合成はどちらも対角線に等しいので、<InlineMath math="\mathbf{2} \times \mathbf{2}" /> は可換な四角形の形をしている。また <InlineMath math="\mathbf{B}M \times \mathbf{B}N" /> は、直積モノイドの定める圏 <InlineMath math="\mathbf{B}(M \times N)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">積圏の性質は、成分ごとに調べられます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (積圏の同型射)">
                <p><InlineMath math="\mathcal{C} \times \mathcal{D}" /> の射 <InlineMath math="(f, u)" /> が同型射であるための必要十分条件は、<InlineMath math="f" /> と <InlineMath math="u" /> がともに同型射であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(g, v)" /> が <InlineMath math="(f, u)" /> の逆射であるとは、<InlineMath math="(g f, v u)" /> と <InlineMath math="(f g, u v)" /> がそれぞれ恒等射の組になることである。これは、<InlineMath math="g" /> が <InlineMath math="f" /> の逆射であり、かつ <InlineMath math="v" /> が <InlineMath math="u" /> の逆射であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">積圏は、2変数の対応を一つの圏の上の対応にまとめる道具です。次章の hom の対応は <InlineMath math="\mathcal{C}^{\mathrm{op}} \times \mathcal{C}" /> の上で定義されます。</p>

            <ContentBox type="remark" title="反対圏は具体的にはわかりにくい">
                <p><InlineMath math="\mathbf{Set}^{\mathrm{op}}" /> の射 <InlineMath math="A \to B" /> は、写像 <InlineMath math="B \to A" /> を向きを変えて読んだものにすぎず、<InlineMath math="A" /> から <InlineMath math="B" /> への写像ではありません。ただし、反対圏が見慣れた圏と本質的に同じになる場合があります。たとえば有限次元ベクトル空間の圏は、双対空間をとる操作を通じて自分の反対圏と対応します（Chapter 3）。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、圏と圏を結ぶ「関手」を導入します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>反対圏は、射の向きをすべて逆にした圏である。</li>
                    <li>双対原理により、すべての圏で成り立つ主張の双対も成り立つ。</li>
                    <li>積圏の対象と射は組であり、演算は成分ごとである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
