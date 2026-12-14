import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ZariskiTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の性質から、代数的集合の全体は、有限和と任意の共通部分で閉じています。これは閉集合が満たすべき性質そのものです。そこで代数的集合を閉集合と定めると、アフィン空間に位相が入ります。</p>

            <p className="leading-relaxed">この位相は、微分積分で使う距離の位相とは大きく異なります。多項式の零点はごく薄い集合なので、開集合がとても大きくなるのが特徴です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ザリスキー位相</h2>

            <p className="leading-relaxed">Proposition 1.1-1 の性質は、閉集合の公理を確かめたことにほかなりません。零点集合以外の特別な構造を使わないので、この位相はどんな代数閉体の上でも定義できます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (ザリスキー位相)">
                <p>代数的集合を閉集合とする <InlineMath math="\mathbb{A}^n" /> の位相を<b>ザリスキー位相</b>という。代数的集合 <InlineMath math="X" /> には、その部分位相を入れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (直線のザリスキー位相)">
                <p><InlineMath math="\mathbb{A}^1" /> の閉集合は、<InlineMath math="\mathbb{A}^1" /> と有限集合である。<InlineMath math="0" /> でない 1 変数多項式の零点は有限個だからである。開集合は、空集合と、有限個の点を除いた集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">閉集合が零点集合なら、開集合は「ある多項式たちのどれかが <InlineMath math="0" /> にならない点」の集合です。中でも、1 つの多項式 <InlineMath math="f" /> が <InlineMath math="0" /> にならない点の集合は扱いやすく、開集合の基本的な部品になります。</p>

            <p className="leading-relaxed">実分析で開球がどんな開集合も覆うように、この形の開集合の有限個の和で、すべての開集合が表せます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (基本開集合)">
                <p><InlineMath math="D(f) = \{ a \in X \mid f(a) \neq 0 \}" /> は開集合で、このような集合の全体は <InlineMath math="X" /> の開基である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(f) = X \setminus V(f)" /> は開である。開集合 <InlineMath math="U = X \setminus V(f_1, \ldots, f_r)" /> は <InlineMath math="D(f_1) \cup \cdots \cup D(f_r)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">位相空間論では、異なる 2 点を交わらない開集合で分けられる空間をハウスドルフ空間と呼びました。距離空間はすべてこの性質をもちますが、ザリスキー位相は持ちません。</p>

            <ContentBox type="example" title="Example 1.2-2 (ハウスドルフでないこと)">
                <p><InlineMath math="\mathbb{A}^1" /> の空でない開集合は有限個の点を除くので、<InlineMath math="k" /> が無限集合だから、2 つの空でない開集合は交わる。よって <InlineMath math="\mathbb{A}^1" /> はハウスドルフでない。</p>
            </ContentBox>

            <p className="leading-relaxed">ハウスドルフでないのは欠点のように見えますが、実は既約性の表れです。既約な空間では、どんなに離れた場所にある 2 つの空でない開集合も必ず交わります。</p>

            <p className="leading-relaxed">次の定理は、この性質が既約性と同じことだと述べています。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (既約空間の性質)">
                <p>代数的集合 <InlineMath math="X \neq \emptyset" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> は既約である。</p>
                <p className="mt-2">(2) 空でない 2 つの開集合は交わる。</p>
                <p className="mt-2">(3) 空でない開集合は <InlineMath math="X" /> で稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2 つの開集合が交わらないことは、その補集合の和が <InlineMath math="X" /> になることで、(1) と (2) の同値が従う。(2) と (3) の同値は、稠密の定義による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">開集合が稠密であることは、強力な道具になります。多項式で書ける等式は閉じた条件なので、空でない開集合の上で成り立てば、閉包である全体でも成り立つからです。</p>

            <p className="leading-relaxed">複素解析の一致の定理に似た現象が、純粋に代数的な理由で起こります。</p>

            <ContentBox type="example" title="Example 1.2-3 (恒等式の延長)">
                <p><InlineMath math="X" /> が既約で、多項式 <InlineMath math="f" /> が空でない開集合 <InlineMath math="U" /> 上で消えるならば、<InlineMath math="X \cap V(f)" /> は稠密な集合を含む閉集合なので <InlineMath math="X" /> に等しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ネーター性</h2>

            <p className="leading-relaxed">ザリスキー位相のもう 1 つの特徴は、閉集合を次々に小さくしていく操作が、必ず有限回で止まることです。これは多項式環の昇鎖条件を、図形の側から見たものです。この性質をもつ空間に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (ネーター空間)">
                <p>閉集合の降鎖が必ず止まる位相空間を<b>ネーター空間</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (ネーター空間の例)">
                <p>代数的集合は、イデアルの昇鎖が止まるのでネーター空間である。<InlineMath math="\mathbb{R}" /> では、閉区間 <InlineMath math="[0, 1/n]" /> の列が止まらない。</p>
            </ContentBox>

            <p className="leading-relaxed">降鎖条件は、位相の性質としてはコンパクト性を強くしたものです。任意の開被覆から有限個を選べるだけでなく、すべての部分集合についても同じことが成り立ちます。証明は、有限個の和を大きくしていく列が止まることを使います。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (ネーター空間のコンパクト性)">
                <p>ネーター空間 <InlineMath math="X" /> の任意の開集合は、コンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>開集合 <InlineMath math="U" /> の開被覆から有限個をとって作る和集合のうち、極大なもの <InlineMath math="W" /> がある（閉集合の降鎖条件は開集合の昇鎖条件である）。<InlineMath math="W \neq U" /> なら、被覆の元を加えてより大きい和が作れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまで見たように、ザリスキー位相は解析の立場からは非常に粗い位相です。それでも、多項式で表される条件をもれなく閉集合として捉えるので、代数的な議論にはちょうどよい強さをもちます。</p>

            <p className="leading-relaxed">ただし直積をとるときには注意が必要です。</p>

            <ContentBox type="remark" title="積の位相との違い">
                <p><InlineMath math="\mathbb{A}^2 = \mathbb{A}^1 \times \mathbb{A}^1" /> ですが、ザリスキー位相は積位相と一致しません。たとえば対角線 <InlineMath math="V(x - y)" /> は、積位相では閉集合になりません。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、代数的集合を閉集合とする位相を定め、既約性と稠密性の関係を確かめました。次の節では、図形の上の関数を調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ザリスキー位相の閉集合は代数的集合で、<InlineMath math="D(f)" /> が開基をなす。</li>
                    <li>既約な空間では、空でない開集合は稠密である。</li>
                    <li>代数的集合はネーター空間で、各開集合はコンパクトである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
