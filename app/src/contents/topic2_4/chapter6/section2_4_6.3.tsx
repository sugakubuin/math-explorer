import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WellOrderingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「どんな集合でも、元を順番に一列に並べて、どの部分集合にも必ず『一番目の元』があるようにできるだろうか？」
                この問いに対する答えが<strong>整列定理 (Well-ordering Theorem)</strong> です。
                この定理は、私たちの「順序」に対する直感を一変させる強力な結論を導き出します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整列定理の主張</h2>

            <p>
                §4.4 で学んだ「整列集合」の概念が、あらゆる集合に対して適用可能であることを意味します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ツェルメロの整列定理)">
                <p>
                    任意の集合 <InlineMath math="A" /> に対して、
                    <InlineMath math="A" /> を<strong>整列集合</strong>にするような全順序関係 <InlineMath math="\leq" /> が存在する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>選択関数</p>
                <BlockMath math="\Phi \colon \mathcal{P}(A) \setminus \{\emptyset\} \to A" />
                <p className="mt-2">をとる（選択公理）。<InlineMath math="A" /> の部分集合 <InlineMath math="W" /> とその上の整列順序 <InlineMath math="\prec" /> の組が<b><InlineMath math="\Phi" />-列</b>であるとは、すべての <InlineMath math="x \in W" /> について</p>
                <BlockMath math="x = \Phi\bigl(A \setminus \{ y \in W \mid y \prec x \}\bigr)" />
                <p className="mt-2">が成り立つことをいう。各元は、それより前の元の全体によって一意に定まる。</p>
                <p className="mt-2">2つの <InlineMath math="\Phi" />-列を最小元から順に比べると、最初に食い違う位置があるとすれば、それより前は一致しているので、その位置の元はどちらも同じ式で定まり等しい。したがって、2つの <InlineMath math="\Phi" />-列では一方が他方の始切片になる。そこで、すべての <InlineMath math="\Phi" />-列の和集合 <InlineMath math="U" /> に、順序を合わせて整列順序を入れると、<InlineMath math="U" /> 自身が <InlineMath math="\Phi" />-列になる。</p>
                <p className="mt-2"><InlineMath math="U \ne A" /> とすると、<InlineMath math="U" /> の最後に <InlineMath math="\Phi(A \setminus U)" /> を付け加えたものが、<InlineMath math="U" /> を真に拡張する <InlineMath math="\Phi" />-列になり、<InlineMath math="U" /> の定め方に反する。よって <InlineMath math="U = A" /> であり、<InlineMath math="A" /> は整列される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                整列順序は、通常の順序とは別に作ることができます。整数を例に具体的に見てみましょう。
            </p>

            <ContentBox type="example" title="Example 6.3-1 (整数の整列順序)">
                <p><InlineMath math="\mathbb{Z}" /> の通常の順序は、<InlineMath math="\{\dots, -2, -1\}" /> に最小元がないので整列順序でない。しかし、<InlineMath math="0 \prec 1 \prec -1 \prec 2 \prec -2 \prec \cdots" /> と並べ替えた順序は、<InlineMath math="\mathbb{N}" /> との全単射を通じて <InlineMath math="\mathbb{N}" /> の順序と同じになり、整列順序である。</p>
                <p className="mt-2">有限集合は任意の全順序が整列順序である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直感とのギャップ：実数は並べられるか？</h2>

            <p>
                整列定理の驚くべき点は、<strong>「実数集合 <InlineMath math="\mathbb{R}" /> でさえも、整列させることが可能である」</strong>と主張していることです。
            </p>

            <ContentBox type="remark" title="構成できない順序">
                <p>
                    実数の通常の順序（<InlineMath math="<" />）では、開区間 <InlineMath math="(0, 1)" /> に最小元がないため、整列順序ではありません。
                    整列定理は、「通常の順序とは全く別の、非常に複雑で人工的な順序を定義すれば、実数集合のどの部分集合にも最小元が存在するようにできる」と教えてくれます。
                </p>
                <p className="mt-4">
                    しかし、その順序を具体的に数式で書き下すことは、現在の人類には不可能です。
                    選択公理が「存在」を保証するものの、その姿を「見せて」くれない典型的な例といえます。
                </p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節で扱った「整列定理」の内容を、次にまとめます。続く §6.4 では「3命題の同値性」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>整列定理</strong>は、どんな集合にもそれを整列集合にする順序が存在することを主張する。</li>
                    <li>選択公理を認めれば、実数のような巨大な集合も「数え上げる（整列させる）」ことができる。</li>
                    <li>この定理は選択公理と論理的に同値であり、現代集合論の根幹をなす。</li>
                    <li>「存在はするが、具体的には記述できない順序」という数学の深淵に触れる定理である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
