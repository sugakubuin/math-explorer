import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeparationInSubspacesAndProducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                第5章では、与えられた空間から部分空間と積空間を作る方法を学びました。本節では、§6.1〜§6.4 で定義した分離公理が、これらの構成で保たれるかどうかを調べます。
                あわせて、第2章で学んだ可算公理と可分性が積空間に引き継がれることも示します。
                ハウスドルフ性と可算公理が部分空間に遺伝することは、すでに Proposition 5.1-5 で見ました。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間と分離公理</h2>

            <p>
                点や閉集合を開集合で分離する性質は、部分空間に移っても失われないことが多くあります。部分空間の閉集合が全体の閉集合と部分空間との共通部分であること（Proposition 5.1-2）が、証明の鍵です。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (T1 性と正則性の遺伝)">
                <p>位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="X" /> が T1 空間ならば、<InlineMath math="A" /> も T1 空間である。</p>
                <p className="mt-2">(2) <InlineMath math="X" /> が正則空間ならば、<InlineMath math="A" /> も正則空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a \in A" /> をとる。Proposition 6.1-1 より <InlineMath math="\{a\}" /> は <InlineMath math="X" /> の閉集合であり、<InlineMath math="\{a\} = \{a\} \cap A" /> であるから、Proposition 5.1-2 (1) より <InlineMath math="\{a\}" /> は <InlineMath math="A" /> の閉集合である。再び Proposition 6.1-1 より、<InlineMath math="A" /> は T1 空間である。</p>
                <p className="mt-2">(2) <InlineMath math="F" /> を <InlineMath math="A" /> の閉集合、<InlineMath math="x \in A \setminus F" /> とする。<InlineMath math="X" /> における閉包を <InlineMath math="\overline{F}" /> とすると、Proposition 5.1-2 (2) より <InlineMath math="F = \overline{F}^A = \overline{F} \cap A" /> である。<InlineMath math="x \in A" /> かつ <InlineMath math="x \notin F" /> であるから <InlineMath math="x \notin \overline{F}" /> である。<InlineMath math="X" /> の正則性より、<InlineMath math="x \in U" />、<InlineMath math="\overline{F} \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす <InlineMath math="X" /> の開集合 <InlineMath math="U, V" /> がある。このとき <InlineMath math="U \cap A" /> と <InlineMath math="V \cap A" /> は <InlineMath math="A" /> の開集合であり、<InlineMath math="x \in U \cap A" />、<InlineMath math="F \subset V \cap A" /> をみたし、交わらない。よって <InlineMath math="A" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実数直線の部分空間である有理数全体で、正則性を具体的に確かめます。
            </p>

            <ContentBox type="example" title="Example 6.5-1 (有理数全体の正則性)">
                <p><InlineMath math="\mathbb{R}" /> は正則である（Example 6.3-1）から、Proposition 6.5-1 より部分空間 <InlineMath math="\mathbb{Q}" /> も正則である。たとえば、点 <InlineMath math="0" /> と <InlineMath math="\mathbb{Q}" /> の閉集合 <InlineMath math="F = \mathbb{Q} \cap [1, \infty)" /> は、<InlineMath math="\mathbb{Q}" /> の開集合 <InlineMath math="\mathbb{Q} \cap (-1/2, 1/2)" /> と <InlineMath math="\mathbb{Q} \cap (1/2, \infty)" /> で分離される。これらは <InlineMath math="\mathbb{R}" /> の交わらない開集合と <InlineMath math="\mathbb{Q}" /> との共通部分である。</p>
            </ContentBox>

            <p>
                正規性は、一般の部分空間には遺伝しません（本節末の備考を参照）。しかし、閉部分空間に限れば遺伝します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-2 (正規性の閉部分空間への遺伝)">
                <p>正規空間 <InlineMath math="X" /> の閉集合 <InlineMath math="A" /> は、部分空間として正規である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_1, F_2" /> を <InlineMath math="A" /> の交わらない閉集合とする。<InlineMath math="A" /> は <InlineMath math="X" /> の閉集合であるから、Proposition 5.1-3 (3) より <InlineMath math="F_1, F_2" /> は <InlineMath math="X" /> の閉集合である。<InlineMath math="X" /> の正規性より、<InlineMath math="F_1 \subset U" />、<InlineMath math="F_2 \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす <InlineMath math="X" /> の開集合 <InlineMath math="U, V" /> がある。<InlineMath math="U \cap A" />、<InlineMath math="V \cap A" /> は <InlineMath math="A" /> の交わらない開集合で、それぞれ <InlineMath math="F_1, F_2" /> を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                閉区間は実数直線の閉集合ですから、この命題が使えます。ウリゾーンの補題が保証する関数も、具体的に作れます。
            </p>

            <ContentBox type="example" title="Example 6.5-2 (閉区間の正規性)">
                <p><InlineMath math="\mathbb{R}" /> は正規であり（Example 6.4-1）、<InlineMath math="[0, 1]" /> は <InlineMath math="\mathbb{R}" /> の閉集合であるから、Proposition 6.5-2 より <InlineMath math="[0, 1]" /> は正規である。たとえば交わらない閉集合 <InlineMath math="\{0\}" /> と <InlineMath math="[1/2, 1]" /> は、開集合 <InlineMath math="[0, 1/4)" /> と <InlineMath math="(1/3, 1]" /> で分離される。さらに <InlineMath math="f(x) = \min\{1, 2x\}" /> は <InlineMath math="[0, 1]" /> 上の連続関数で、<InlineMath math="f(0) = 0" />、<InlineMath math="[1/2, 1]" /> 上で <InlineMath math="f = 1" /> をみたす。これはウリゾーンの補題（Lemma 6.4-1）が保証する関数の具体例である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積空間と分離公理・可算公理</h2>

            <p>
                次に、積空間を考えます。点と点を区別する性質や、位相の大きさを可算個で制限する性質は、有限個の積で素直に保存されます。証明では、積位相の開基が開集合の直積からなること（Proposition 5.2-1）を使います。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-3 (分離・可算公理の積での保存)">
                <p>位相空間 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="X, Y" /> がハウスドルフ空間ならば、<InlineMath math="X \times Y" /> もハウスドルフ空間である。</p>
                <p className="mt-2">(2) <InlineMath math="X, Y" /> が第1可算公理を満たすならば、<InlineMath math="X \times Y" /> も第1可算公理を満たす。</p>
                <p className="mt-2">(3) <InlineMath math="X, Y" /> が第2可算公理を満たすならば、<InlineMath math="X \times Y" /> も第2可算公理を満たす。</p>
                <p className="mt-2">(4) <InlineMath math="X, Y" /> が可分ならば、<InlineMath math="X \times Y" /> も可分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 異なる2点 <InlineMath math="(x_1, y_1), (x_2, y_2)" /> をとる。少なくとも一つの成分が異なる。<InlineMath math="x_1 \neq x_2" /> とすると、<InlineMath math="X" /> のハウスドルフ性より、<InlineMath math="x_1 \in U" />、<InlineMath math="x_2 \in V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V \subset X" /> がある。<InlineMath math="U \times Y" />、<InlineMath math="V \times Y" /> は <InlineMath math="X \times Y" /> の開集合で、<InlineMath math="(x_1, y_1) \in U \times Y" />、<InlineMath math="(x_2, y_2) \in V \times Y" /> であり、<InlineMath math="(U \times Y) \cap (V \times Y) = (U \cap V) \times Y = \emptyset" /> である。<InlineMath math="y_1 \neq y_2" /> の場合も同様である。</p>
                <p className="mt-2">(2) <InlineMath math="(x, y) \in X \times Y" /> とし、<InlineMath math="\{B_n\}" />、<InlineMath math="\{C_m\}" /> をそれぞれ <InlineMath math="x" />、<InlineMath math="y" /> の可算な近傍基とする（開集合としてよい）。<InlineMath math="(x, y)" /> の近傍 <InlineMath math="N" /> は、開長方形 <InlineMath math="U \times V \ni (x, y)" /> を含み、ある <InlineMath math="B_n \subset U" />、<InlineMath math="C_m \subset V" /> がある。よって <InlineMath math="B_n \times C_m \subset N" /> であり、<InlineMath math="\{ B_n \times C_m \}" /> は <InlineMath math="(x, y)" /> の可算な近傍基である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathcal{B}_X, \mathcal{B}_Y" /> をそれぞれ <InlineMath math="X, Y" /> の可算開基とし、<InlineMath math="\mathcal{B} = \{ U \times V \mid U \in \mathcal{B}_X,\ V \in \mathcal{B}_Y \}" /> とおく。<InlineMath math="\mathcal{B}" /> は可算である。<InlineMath math="X \times Y" /> の開集合 <InlineMath math="W" /> と <InlineMath math="(x, y) \in W" /> について、Proposition 5.2-1 より <InlineMath math="(x, y) \in U' \times V' \subset W" /> をみたす開集合 <InlineMath math="U', V'" /> があり、さらに <InlineMath math="x \in U \subset U'" />、<InlineMath math="y \in V \subset V'" /> をみたす <InlineMath math="U \in \mathcal{B}_X" />、<InlineMath math="V \in \mathcal{B}_Y" /> がある。よって <InlineMath math="(x, y) \in U \times V \subset W" /> であり、<InlineMath math="\mathcal{B}" /> は開基である。</p>
                <p className="mt-2">(4) <InlineMath math="D_X, D_Y" /> をそれぞれ <InlineMath math="X, Y" /> の可算な稠密部分集合とする。<InlineMath math="D_X \times D_Y" /> は可算である。<InlineMath math="X \times Y" /> の空でない開集合 <InlineMath math="W" /> は、空でない開長方形 <InlineMath math="U \times V" /> を含み、<InlineMath math="D_X" />、<InlineMath math="D_Y" /> の稠密性より <InlineMath math="U \cap D_X \neq \emptyset" />、<InlineMath math="V \cap D_Y \neq \emptyset" /> であるから、<InlineMath math="W \cap (D_X \times D_Y) \neq \emptyset" /> である。よって <InlineMath math="D_X \times D_Y" /> は稠密であり、<InlineMath math="X \times Y" /> は可分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                積空間で保たれる性質を、具体的な空間で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.5-3 (平面の性質)">
                <p><InlineMath math="\mathbb{R}" /> はハウスドルフであり、第2可算公理を満たし（Example 1.3-5）、<InlineMath math="\mathbb{Q}" /> を稠密部分集合にもつ。したがって Proposition 6.5-3 より、<InlineMath math="\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}" /> もハウスドルフ空間であり、第2可算公理を満たし、<InlineMath math="\mathbb{Q} \times \mathbb{Q}" /> を可算な稠密部分集合にもつ。</p>
            </ContentBox>

            <p>
                ここまでで保たれる性質を見てきましたが、保たれない性質もあります。代表的なものを挙げておきます。
            </p>

            <ContentBox type="remark" title="遺伝しない性質・積で保たれない性質">
                <p>
                    正規性は、一般の部分空間には遺伝せず、積空間でも保たれません。たとえば、ゾルゲンフライ直線（半開区間 <InlineMath math="[a, b)" /> を開基とする <InlineMath math="\mathbb{R}" /> の位相）は正規ですが、その2つの積であるゾルゲンフライ平面は正規でないことが知られています。
                    このため、分離公理の階層の中で、正規性は「扱いにくい」性質とされます。
                    また、可算公理は有限積では保存されますが、非可算個の積（Definition 5.2-2 の任意個の積位相）では一般に保存されません。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「部分空間・積空間と分離公理」を学びました。大切な点を次に整理します。次の第7章では「コンパクト性」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>T1 性・ハウスドルフ性・正則性は、任意の部分空間に遺伝する。</li>
                    <li>正規性は閉部分空間には遺伝するが、一般の部分空間には遺伝しない。</li>
                    <li>有限積では、ハウスドルフ性・第1可算公理・第2可算公理・可分性が保存される。</li>
                    <li>正規性は積で保たれるとは限らず、可算公理は非可算個の積では一般に保存されない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
