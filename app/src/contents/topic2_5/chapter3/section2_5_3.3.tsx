import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContinuityStability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                連続写像は、合成、制限、あるいは複数の写像の「貼り合わせ」といった操作に対しても非常に安定しています。
                これらの性質により、複雑な連続写像を単純な部品の組み合わせから構成することが可能になります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">合成の連続性</h2>

            <p>
                「連続な変化の連続」は、やはり連続です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (合成の連続性)">
                <p>
                    2つの連続写像 <InlineMath math="f: X \to Y" /> と <InlineMath math="g: Y \to Z" /> の合成写像
                    <InlineMath math="g \circ f: X \to Z" /> は連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="Z" /> の任意の開集合 <InlineMath math="W" /> をとる。
                    逆像の性質より、
                    <BlockMath math="(g \circ f)^{-1}(W) = f^{-1}(g^{-1}(W))" />
                    である。
                    <InlineMath math="g" /> は連続なので <InlineMath math="V = g^{-1}(W)" /> は <InlineMath math="Y" /> の開集合である。
                    さらに <InlineMath math="f" /> も連続なので <InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合である。
                    したがって <InlineMath math="g \circ f" /> は連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                合成写像の連続性を、具体的な写像で確かめます。
            </p>
            <ContentBox type="example" title="Example 3.3-1 (合成の連続性の確認)">
                <p><InlineMath math="f(x) = x + 1" />、<InlineMath math="g(y) = 2y" /> はいずれも <InlineMath math="\mathbb{R}" /> から <InlineMath math="\mathbb{R}" /> への連続写像である。合成 <InlineMath math="g \circ f(x) = 2x + 2" /> について、開区間の逆像を計算すると、次のように開区間になる。</p>
                <BlockMath math="(g \circ f)^{-1}((a, b)) = \left( \frac{a}{2} - 1, \frac{b}{2} - 1 \right)" />
                <p className="mt-2">これは <InlineMath math="f^{-1}(g^{-1}((a, b)))" /> と一致する。実際 <InlineMath math="g^{-1}((a, b)) = (a/2, b/2)" />、<InlineMath math="f^{-1}((a/2, b/2)) = (a/2 - 1, b/2 - 1)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制限の連続性</h2>

            <p>
                全体で連続な写像を一部分に限定しても、連続性は失われません。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (制限の連続性)">
                <p>連続写像 <InlineMath math="f: X \to Y" /> と、部分空間 <InlineMath math="A \subset X" /> に対して、<InlineMath math="f" /> の <InlineMath math="A" /> への制限 <InlineMath math="f|_A: A \to Y" />（<InlineMath math="f|_A(a) = f(a)" /> で定まる写像。2-4 素朴集合論 の Definition 2.1-5）は連続である。ただし、<InlineMath math="A" /> には相対位相 <InlineMath math="\{ U \cap A \mid U \text{ は } X \text{ の開集合} \}" /> を入れる（相対位相は §5.1 で詳しく扱う）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y" /> の任意の開集合 <InlineMath math="V" /> をとる。</p>
                <BlockMath math="(f|_A)^{-1}(V) = \{ a \in A \mid f(a) \in V \} = f^{-1}(V) \cap A" />
                <p className="mt-2">である。<InlineMath math="f" /> は連続なので <InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合であり、相対位相の定義より <InlineMath math="f^{-1}(V) \cap A" /> は <InlineMath math="A" /> の開集合である。よって <InlineMath math="f|_A" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                定義域を制限すると、連続でなかった写像が連続になることがあります。
            </p>
            <ContentBox type="example" title="Example 3.3-2 (制限による連続性の回復)">
                <p>実数 <InlineMath math="x" /> 以下の最大の整数を <InlineMath math="\lfloor x \rfloor" /> と書き、<InlineMath math="x" /> の<strong>床関数（Floor Function）</strong>またはガウス記号 <InlineMath math="[x]" /> とよぶ。たとえば <InlineMath math="\lfloor 1.5 \rfloor = 1" />、<InlineMath math="\lfloor 1 \rfloor = 1" />、<InlineMath math="\lfloor -0.5 \rfloor = -1" /> である。<InlineMath math="\mathbb{R}" /> から <InlineMath math="\mathbb{R}" /> への写像 <InlineMath math="f(x) = \lfloor x \rfloor" /> は <InlineMath math="x = 1" /> などで連続でない。しかし区間 <InlineMath math="A = [0, 1)" /> に制限すると、<InlineMath math="f|_A" /> は定数 <InlineMath math="0" /> をとる写像であり、Example 3.1-4 より連続である。このように、全体で不連続な写像も、部分空間に制限すると連続になることがある。ただし、制限が連続であっても元の写像が連続とは限らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">貼り合わせ補題</h2>

            <p>
                バラバラに定義された連続写像が、「境界」で一致していれば、それらを繋ぎ合わせても連続性は保たれます。
            </p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (貼り合わせ補題)">
                <p>
                    位相空間 <InlineMath math="X" /> が有限個の閉集合によって <InlineMath math="X = F_1 \cup \dots \cup F_n" /> と覆われているとする。
                    各 <InlineMath math="F_i" /> 上で連続な写像 <InlineMath math="f_i: F_i \to Y" /> が与えられ、
                    共通部分上で <InlineMath math="f_i|_{F_i \cap F_j} = f_j|_{F_i \cap F_j}" /> を満たすならば、
                    これらを合わせた写像 <InlineMath math="f: X \to Y" /> は連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y" /> の任意の閉集合 <InlineMath math="V" /> をとる。各 <InlineMath math="x \in X" /> は少なくとも1つの <InlineMath math="F_i" /> に属し、<InlineMath math="f|_{F_i} = f_i" /> であるから、次が成り立つ。</p>
                <BlockMath math="f^{-1}(V) = \bigcup_{i=1}^n \left( f^{-1}(V) \cap F_i \right) = \bigcup_{i=1}^n f_i^{-1}(V)" />
                <p className="mt-2">各 <InlineMath math="f_i" /> は連続であるから、Theorem 3.2-1 (2) より <InlineMath math="f_i^{-1}(V)" /> は <InlineMath math="F_i" /> の閉集合である。相対位相における閉集合は、<InlineMath math="X" /> の閉集合と <InlineMath math="F_i" /> の共通部分であるから、<InlineMath math="f_i^{-1}(V) = C_i \cap F_i" /> をみたす <InlineMath math="X" /> の閉集合 <InlineMath math="C_i" /> が存在する。<InlineMath math="F_i" /> 自身が <InlineMath math="X" /> の閉集合なので <InlineMath math="f_i^{-1}(V)" /> は <InlineMath math="X" /> の閉集合であり、有限個の閉集合の和集合である <InlineMath math="f^{-1}(V)" /> も閉集合である。よって Theorem 3.2-1 (2) より <InlineMath math="f" /> は連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                貼り合わせの補題を使うと、場合分けで定義された関数の連続性を示せます。
            </p>
            <ContentBox type="example" title="Example 3.3-3 (絶対値関数)">
                <p>実関数 <InlineMath math="f(x) = |x|" /> は、<InlineMath math="F_1 = [0, \infty)" /> 上では <InlineMath math="f_1(x) = x" />、<InlineMath math="F_2 = (-\infty, 0]" /> 上では <InlineMath math="f_2(x) = -x" /> として定義される。これらはそれぞれの閉集合上で連続であり、共通部分 <InlineMath math="F_1 \cap F_2 = \{0\}" /> 上では <InlineMath math="f_1(0) = f_2(0) = 0" /> で一致する。したがって、貼り合わせ補題より <InlineMath math="f(x)" /> は <InlineMath math="\mathbb{R}" /> 全体で連続である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-4 (閉集合でない場合と無限個の場合)">
                <p>貼り合わせ補題の「閉集合」と「有限個」の条件は外せない。</p>
                <p className="mt-2">閉集合でない場合：<InlineMath math="F_1 = (-\infty, 0]" />、<InlineMath math="F_2 = (0, \infty)" /> 上で <InlineMath math="f_1 = 0" />、<InlineMath math="f_2 = 1" /> とすると、<InlineMath math="F_1 \cap F_2 = \emptyset" /> で一致条件は成り立つが、貼り合わせた写像 <InlineMath math="f" /> は <InlineMath math="x = 0" /> で連続でない。</p>
                <p className="mt-2">無限個の場合：<InlineMath math="\mathbb{R}" /> を一点集合 <InlineMath math="F_x = \{x\}" /> の和集合とみなし、<InlineMath math="f_x = f|_{F_x}" /> とすると、任意の写像 <InlineMath math="f: \mathbb{R} \to \mathbb{R}" /> が条件を満たす（各 <InlineMath math="F_x" /> 上の写像は常に連続である）。しかし <InlineMath math="f" /> が連続とは限らない（たとえば Example 3.2-2 の <InlineMath math="h" />）。</p>
            </ContentBox>



            <p>
                貼り合わせの補題には、閉集合や有限個という仮定が必要です。その意味を整理します。
            </p>
            <ContentBox type="remark" title="貼り合わせ補題の使いどころ">
                <p>貼り合わせ補題は、区分的に定義された関数の連続性を確かめるときの標準的な道具です。各区間上での連続性は個別に確かめ、あとは区間の境目で値が一致するかどうかだけを調べればよくなります。閉被覆の代わりに開被覆であっても、有限個の条件を外して任意個の開集合で貼り合わせることができます（開被覆では「連続性が局所的な性質である」ことが本質です）。いずれの場合も、写像が各部分でうまく定まっていることと、全体で連続であることの間の橋渡しが、この補題の役割です。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「連続写像の合成と制限」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §3.4 では「始位相・終位相」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続写像の合成は、再び連続写像となる。</li>
                    <li>連続写像の定義域を部分集合に制限しても、連続性は維持される。</li>
                    <li><strong>貼り合わせ補題</strong>は、局所的な連続性から全域的な連続性を保証する強力な道具である。</li>
                    <li>特に有限個の閉集合による被覆を用いた貼り合わせは、微積分や幾何学で頻出する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
