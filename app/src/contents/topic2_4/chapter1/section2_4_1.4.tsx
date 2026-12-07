import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LimsupLiminfOfSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">数列に上極限と下極限があるように、集合の列 <InlineMath math="A_1, A_2, \ldots" /> にもそれに対応する概念があります。本節では、和集合と共通部分を組み合わせてこれを定義します。確率論や測度論で基本となる道具です。以下、<InlineMath math="A_n" /> はすべて集合 <InlineMath math="X" /> の部分集合とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">上極限集合と下極限集合</h2>
            <p className="leading-relaxed">「無限に多くの <InlineMath math="n" /> で属する」と「ある番号から先すべてで属する」という2つの条件を区別します。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (上極限集合・下極限集合)">
                <p>次の集合を、順に集合列 <InlineMath math="(A_n)" /> の<b>上極限（上極限集合、limit superior）</b>、<b>下極限（下極限集合、limit inferior）</b>という。<InlineMath math="\varlimsup A_n" />、<InlineMath math="\varliminf A_n" /> とも書く。</p>
                <BlockMath math="\begin{aligned} \limsup_{n \to \infty} A_n &= \bigcap_{N=1}^{\infty} \bigcup_{n=N}^{\infty} A_n, \\ \liminf_{n \to \infty} A_n &= \bigcup_{N=1}^{\infty} \bigcap_{n=N}^{\infty} A_n \end{aligned}" />
                <p>2つが一致するとき、その集合を <InlineMath math="\displaystyle \lim A_n" /> と書き、列は<b>収束する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (交互に現れる集合)">
                <p><InlineMath math="n" /> が奇数なら <InlineMath math="A_n = A" />、偶数なら <InlineMath math="A_n = B" /> とする。どの <InlineMath math="N" /> でも <InlineMath math="\displaystyle \bigcup_{n \geq N} A_n = A \cup B" />、<InlineMath math="\displaystyle \bigcap_{n \geq N} A_n = A \cap B" /> である。よって上極限は <InlineMath math="A \cup B" />、下極限は <InlineMath math="A \cap B" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">定義の式の意味を、元の言葉で言い直しておきます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (元による特徴付け)">
                <p><InlineMath math="x \in X" /> について次が成り立つ。</p>
                <p>(1) <InlineMath math="\displaystyle x \in \limsup A_n" /> は、<InlineMath math="x \in A_n" /> となる <InlineMath math="n" /> が無限に多いことと同値である。</p>
                <p>(2) <InlineMath math="\displaystyle x \in \liminf A_n" /> は、<InlineMath math="x \notin A_n" /> となる <InlineMath math="n" /> が有限個であることと同値である。</p>
                <p>特に <InlineMath math="\displaystyle \liminf A_n \subset \limsup A_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle x \in \limsup A_n" /> は「任意の <InlineMath math="N" /> に対して、ある <InlineMath math="n \geq N" /> で <InlineMath math="x \in A_n" />」ということである。これは該当する <InlineMath math="n" /> がいくらでも大きくとれること、つまり無限に多いことである。</p>
                <p>(2) <InlineMath math="\displaystyle x \in \liminf A_n" /> は「ある <InlineMath math="N" /> があって、すべての <InlineMath math="n \geq N" /> で <InlineMath math="x \in A_n" />」ということである。これは例外の <InlineMath math="n" /> が有限個であることと同じである。例外が有限個ならば該当する <InlineMath math="n" /> は無限個あるので、包含関係が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">補集合をとると、2つの極限は入れ替わります。ド・モルガンの法則により <InlineMath math="\displaystyle (\limsup A_n)^c = \liminf A_n^c" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調列と定義関数</h2>
            <p className="leading-relaxed">集合が増え続ける、あるいは減り続ける列は、必ず収束します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (単調な集合列)">
                <p>(1) <InlineMath math="A_n \subset A_{n+1}" /> ならば <InlineMath math="\displaystyle \lim A_n = \bigcup_n A_n" /> である。</p>
                <p>(2) <InlineMath math="A_n \supset A_{n+1}" /> ならば <InlineMath math="\displaystyle \lim A_n = \bigcap_n A_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 増加列では <InlineMath math="\displaystyle \bigcup_{n \geq N} A_n" /> はどの <InlineMath math="N" /> でも全体の和集合 <InlineMath math="\displaystyle U = \bigcup A_n" /> であり、上極限は <InlineMath math="U" /> である。また <InlineMath math="\displaystyle \bigcap_{n \geq N} A_n = A_N" /> なので、下極限は <InlineMath math="\displaystyle \bigcup_N A_N = U" /> である。(2) は補集合をとって (1) を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">数列の上極限との関係は、定義関数を使うと正確に述べられます。<InlineMath math="A" /> の定義関数（特性関数）<InlineMath math="1_A" /> は、<InlineMath math="x \in A" /> で <InlineMath math="1" />、それ以外で <InlineMath math="0" /> をとる関数です。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (定義関数との関係)">
                <p>すべての <InlineMath math="x \in X" /> で次が成り立つ。</p>
                <BlockMath math="1_{\limsup A_n}(x) = \limsup_{n \to \infty} 1_{A_n}(x)" />
                <p>下極限についても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺は <InlineMath math="0" /> と <InlineMath math="1" /> からなる数列の上極限なので、<InlineMath math="1" /> が無限に多く現れれば <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> である。Proposition 1.4-1 (1) より、これは左辺と一致する。下極限は Proposition 1.4-1 (2) による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この対応により、集合列の収束は、定義関数の各点収束と同じことになります。</p>

            <ContentBox type="example" title="Example 1.4-2 (区間の列)">
                <p><InlineMath math="A_n = [0, 1 + 1/n]" /> は減少列なので <InlineMath math="\displaystyle \lim A_n = \bigcap A_n = [0, 1]" /> である。<InlineMath math="B_n = [0, 1 - 1/n]" /> は増加列なので <InlineMath math="\displaystyle \lim B_n = [0, 1)" /> となる。<InlineMath math="C_n = [(-1)^n, 2]" /> では、上極限は <InlineMath math="[-1, 2]" />、下極限は <InlineMath math="[1, 2]" /> で収束しない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="確率論での使い方">
                <p>事象の列 <InlineMath math="A_n" /> について、<InlineMath math="\displaystyle \limsup A_n" /> は「<InlineMath math="A_n" /> が無限回起こる」という事象です。<InlineMath math="\displaystyle \sum P(A_n) < \infty" /> ならばこの事象の確率は <InlineMath math="0" /> になる、というのがボレル＝カンテリの補題です。詳しくは 3-3 測度論 と 3-7 確率論I で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>上極限は無限に多くの <InlineMath math="A_n" /> に属する元の全体である。</li>
                    <li>下極限は、有限個を除くすべての <InlineMath math="A_n" /> に属する元の全体である。</li>
                    <li>単調な集合列は収束する。</li>
                    <li>定義関数の上極限・下極限が、集合の上極限・下極限に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
