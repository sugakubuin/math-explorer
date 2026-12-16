import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TopologicalInvariants() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                「2つの空間が同相であること」を直接示すには同相写像を作ればよいですが、
                「同相でないこと」を示すにはどうすればよいでしょうか？
                ここで重要になるのが、同相写像によって保たれる性質、すなわち<strong>位相的不変量</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的不変量の定義</h2>

            <p>
                トポロジーにおいて、空間を分類するための「尺度」となる性質です。
            </p>

            <ContentBox type="definition" title="Definition 4.3-1 (位相的不変量)">
                <p>
                    位相空間の性質 <InlineMath math="P" /> が、任意の同相な2つの空間 <InlineMath math="X, Y" /> に対して、
                    「<InlineMath math="X" /> が <InlineMath math="P" /> を満たすならば、<InlineMath math="Y" /> も <InlineMath math="P" /> を満たす」
                    という条件を満たすとき、その性質 <InlineMath math="P" /> を<strong>位相的不変量 (Topological Invariant)</strong> と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (不変量でない性質)">
                <p>有界性は位相的不変量でない。開区間 <InlineMath math="(-1, 1)" /> は有界であるが、これと同相な <InlineMath math="\mathbb{R}" /> は有界でない（Example 4.2-1）。同様に、区間の長さや空間内での距離も位相的不変量でない。位相的不変量は、開集合の構造だけから決まる性質でなければならない。</p>
            </ContentBox>

            <p className="mt-4">
                もし、2つの空間 <InlineMath math="X, Y" /> に対して、一方が持っている位相的不変量を他方が持っていないことが分かれば、
                それだけで <InlineMath math="X \not\cong Y" />（同相ではない）と断定できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主な位相的不変量</h2>

            <p>
                これまでの学習で触れた、あるいはこれから詳しく学ぶ以下の性質はすべて位相的不変量です。
            </p>

            <ContentBox type="example" title="Example 4.3-2 (代表的な位相的不変量)">
                <p>次の性質はいずれも位相的不変量である。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>コンパクト性（第7章）</li>
                    <li>連結性・弧状連結性（第8章）</li>
                    <li>分離公理（<InlineMath math="T_0" />、<InlineMath math="T_1" />、<InlineMath math="T_2" />（ハウスドルフ）など、第6章）</li>
                    <li>可算公理（第一・第二可算公理、§2.5、§2.6）</li>
                    <li>可分性（§2.3）</li>
                </ul>
            </ContentBox>

            <p>
                このうち、可算公理と可分性が位相的不変量であることは、ここまでの知識で証明できます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (第2可算公理は位相的不変量)">
                <p>位相空間 <InlineMath math="X, Y" /> が同相であり、<InlineMath math="X" /> が第2可算公理を満たすならば、<InlineMath math="Y" /> も第2可算公理を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f: X \to Y" /> を同相写像とし、<InlineMath math="\mathcal{B}" /> を <InlineMath math="X" /> の可算開基とする。<InlineMath math="\mathcal{B}' = \{ f(B) \mid B \in \mathcal{B} \}" /> は可算であり、<InlineMath math="f^{-1}" /> が連続であることから <InlineMath math="f(B) = (f^{-1})^{-1}(B)" /> は <InlineMath math="Y" /> の開集合である。</p>
                <p className="mt-2"><InlineMath math="V" /> を <InlineMath math="Y" /> の開集合、<InlineMath math="y \in V" /> とする。<InlineMath math="f^{-1}(V)" /> は <InlineMath math="X" /> の開集合で <InlineMath math="x = f^{-1}(y)" /> を含むから、<InlineMath math="x \in B \subset f^{-1}(V)" /> をみたす <InlineMath math="B \in \mathcal{B}" /> がある。このとき <InlineMath math="y \in f(B) \subset V" /> であり、<InlineMath math="f(B) \in \mathcal{B}'" /> である。したがって <InlineMath math="\mathcal{B}'" /> は <InlineMath math="Y" /> の開基であり、<InlineMath math="Y" /> は第2可算公理を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                可分性も、同相写像で保たれる性質の一つです。
            </p>
            <ContentBox type="proposition" title="Proposition 4.3-2 (可分性は位相的不変量)">
                <p>位相空間 <InlineMath math="X, Y" /> が同相であり、<InlineMath math="X" /> が可分であるならば、<InlineMath math="Y" /> も可分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f: X \to Y" /> を同相写像とし、<InlineMath math="D" /> を <InlineMath math="X" /> の可算な稠密部分集合とする。<InlineMath math="f(D)" /> は可算である。<InlineMath math="f" /> は連続であるから、Theorem 3.2-1 (5) より <InlineMath math="f(\overline{D}) \subset \overline{f(D)}" /> である。<InlineMath math="\overline{D} = X" /> であり <InlineMath math="f" /> は全射であるから、<InlineMath math="Y = f(X) = f(\overline{D}) \subset \overline{f(D)}" /> であり、<InlineMath math="f(D)" /> は <InlineMath math="Y" /> で稠密である。よって <InlineMath math="Y" /> は可分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                位相的不変量を使うと、2つの空間が同相でないことを示せます。
            </p>
            <ContentBox type="example" title="Example 4.3-3 (不変量による非同相性の証明)">
                <p><InlineMath math="\mathbb{R}" /> に離散位相を入れた空間 <InlineMath math="(\mathbb{R}, \mathcal{O}_d)" /> は、通常の位相の <InlineMath math="\mathbb{R}" /> と同相でない。実際、離散位相では各一点集合 <InlineMath math="\{x\}" /> が開集合であり、開基の元の和集合として表されるから、<InlineMath math="\{x\}" /> 自身が開基の元でなければならない。したがって開基は非可算であり、第2可算公理を満たさない。通常の位相の <InlineMath math="\mathbb{R}" /> は、有理開区間による可算開基をもつ（Example 1.3-5）。Proposition 4.3-1 より、両者は同相でない。</p>
                <p className="mt-2">同様に <InlineMath math="(\mathbb{R}, \mathcal{O}_d)" /> では、すべての部分集合が閉集合であるから、稠密な部分集合は <InlineMath math="\mathbb{R}" /> 全体に限られ、可分でない。一方、通常の位相の <InlineMath math="\mathbb{R}" /> は <InlineMath math="\mathbb{Q}" /> を稠密部分集合にもち可分である。このことからも Proposition 4.3-2 により、両者は同相でないことがわかる。</p>
            </ContentBox>


            <p>
                不変量が違えば同相でないとわかりますが、不変量が同じでも同相とは限りません。
            </p>
            <ContentBox type="remark" title="不変量の「強さ」">
                <p>不変量が多ければ多いほど、空間を細かく分類できます。たとえば「濃度（点の数）」も同相で保たれる不変量ですが、非常に弱い不変量です。閉区間 <InlineMath math="[0, 1]" /> と開区間 <InlineMath math="(0, 1)" /> は濃度が等しいにもかかわらず、同相でないことが Proposition 4.2-2 からわかります。濃度が等しいという情報だけでは、位相の違いは捉えられません。</p>
                <p className="mt-2">トポロジーの目標の一つは、それらが等しければ同相であると言えるような「完全な不変量」を見つけることですが、それは一般には非常に困難です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「位相的不変量」を学びました。大切な点を次に整理します。続く §4.4 では「埋め込みと位相的不変量の応用」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>位相的不変量</strong>は、同相写像によって引き継がれる空間の性質である。</li>
                    <li>不変量の違いを示すことで、2つの空間が「同相ではない」ことを厳密に証明できる。</li>
                    <li>コンパクト性、連結性、各種公理は、トポロジーにおける最も強力な武器（不変量）である。</li>
                    <li>第2可算公理と可分性は、同相写像によって保たれる位相的不変量である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
