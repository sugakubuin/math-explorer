import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PreservationInProducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                個々の空間 <InlineMath math="X, Y" /> が持っている位相的な性質は、それらの積空間 <InlineMath math="X \times Y" /> にどのように引き継がれるでしょうか。
                トポロジーにおける主要な性質の多くは、積をとる操作に対して安定しています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離公理と可算公理の保存</h2>

            <p>
                点と点を区別する性質や、位相の大きさを制限する性質は、積において素直に保存されます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (分離・可算公理の保存)">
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
            <ContentBox type="example" title="Example 5.3-1 (平面の性質)">
                <p><InlineMath math="\mathbb{R}" /> はハウスドルフであり、第2可算公理を満たし（Example 1.3-5）、<InlineMath math="\mathbb{Q}" /> を稠密部分集合にもつ。したがって Proposition 5.3-1 より、<InlineMath math="\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}" /> もハウスドルフ空間であり、第2可算公理を満たし、<InlineMath math="\mathbb{Q} \times \mathbb{Q}" /> を可算な稠密部分集合にもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結性の保存</h2>

            <p>
                「つながっている」という性質も、積によって失われることはありません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (連結性の保存)">
                <p>
                    位相空間 <InlineMath math="X, Y" /> が連結であれば、その積空間 <InlineMath math="X \times Y" /> も連結である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>点 <InlineMath math="(x_0, y_0) \in X \times Y" /> を固定する。任意の点 <InlineMath math="(x, y)" /> について、<InlineMath math="y' \mapsto (x, y')" /> は <InlineMath math="Y" /> から <InlineMath math="\{x\} \times Y" /> への写像であり、Theorem 5.2-1 より連続である。逆写像は射影 <InlineMath math="p_Y" /> の制限であり連続であるから、<InlineMath math="\{x\} \times Y" /> は <InlineMath math="Y" /> と同相であり、連結である。同様に <InlineMath math="X \times \{y_0\}" /> は <InlineMath math="X" /> と同相で連結である。</p>
                <p className="mt-2">集合 <InlineMath math="C_x = (X \times \{y_0\}) \cup (\{x\} \times Y)" /> は、2つの連結集合が共通点 <InlineMath math="(x, y_0)" /> を持つため、連結である（§8.1）。また、すべての <InlineMath math="C_x" /> は共通点 <InlineMath math="(x_0, y_0)" /> を含む。<InlineMath math="X \times Y = \bigcup_{x \in X} C_x" /> であり、共通点を持つ連結集合の和集合は連結であるから（§8.1）、<InlineMath math="X \times Y" /> は連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連結性が積で保たれることから、ユークリッド空間の連結性が従います。
            </p>
            <ContentBox type="example" title="Example 5.3-2 (ユークリッド空間の連結性)">
                <p><InlineMath math="\mathbb{R}" /> は連結である（区間は連結、§8.1）。Proposition 5.3-2 より、<InlineMath math="\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}" /> は連結であり、帰納的に <InlineMath math="\mathbb{R}^n" /> も連結である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">有限積とコンパクト性</h2>

            <p>
                有限個の積では、コンパクト性（任意の開被覆から有限部分被覆が選べる性質、§7.1）も保存されます。その証明の鍵は、次の「チューブ補題」です。
            </p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (チューブ補題)">
                <p>位相空間 <InlineMath math="X" />、コンパクト空間 <InlineMath math="Y" /> と、点 <InlineMath math="x_0 \in X" /> について、<InlineMath math="\{x_0\} \times Y \subset W" /> をみたす <InlineMath math="X \times Y" /> の開集合 <InlineMath math="W" /> があるとき、<InlineMath math="U \times Y \subset W" /> をみたす <InlineMath math="x_0" /> の開近傍 <InlineMath math="U" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="y \in Y" /> について <InlineMath math="(x_0, y) \in W" /> であるから、Proposition 5.2-1 より <InlineMath math="(x_0, y) \in U_y \times V_y \subset W" /> をみたす開集合 <InlineMath math="U_y, V_y" /> がある。<InlineMath math="\{V_y\}_{y \in Y}" /> は <InlineMath math="Y" /> の開被覆であり、<InlineMath math="Y" /> のコンパクト性から有限個の <InlineMath math="y_1, \dots, y_n" /> で <InlineMath math="Y = V_{y_1} \cup \dots \cup V_{y_n}" /> となる。<InlineMath math="U = U_{y_1} \cap \dots \cap U_{y_n}" /> とおくと、<InlineMath math="U" /> は <InlineMath math="x_0" /> を含む開集合である。任意の <InlineMath math="(x, y) \in U \times Y" /> について、<InlineMath math="y \in V_{y_i}" /> となる <InlineMath math="i" /> をとると、<InlineMath math="x \in U \subset U_{y_i}" /> であるから <InlineMath math="(x, y) \in U_{y_i} \times V_{y_i} \subset W" /> である。よって <InlineMath math="U \times Y \subset W" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクト性も有限個の積で保たれます。そのために必要な補題を用意しました。
            </p>
            <ContentBox type="proposition" title="Proposition 5.3-3 (有限積のコンパクト性)">
                <p>コンパクト空間 <InlineMath math="X, Y" /> の積空間 <InlineMath math="X \times Y" /> はコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{G}" /> を <InlineMath math="X \times Y" /> の開被覆とする。点 <InlineMath math="x \in X" /> を固定する。各 <InlineMath math="y \in Y" /> について <InlineMath math="(x, y) \in G_y" /> をみたす <InlineMath math="G_y \in \mathcal{G}" /> をとり、Proposition 5.2-1 より <InlineMath math="(x, y) \in U_y \times V_y \subset G_y" /> をみたす開集合 <InlineMath math="U_y, V_y" /> をとる。<InlineMath math="\{V_y\}" /> は <InlineMath math="Y" /> の開被覆であるから、有限個の <InlineMath math="y_1, \dots, y_n" /> で <InlineMath math="Y = V_{y_1} \cup \dots \cup V_{y_n}" /> となる。このとき <InlineMath math="W_x = G_{y_1} \cup \dots \cup G_{y_n}" /> は <InlineMath math="\{x\} \times Y" /> を含む開集合である。実際、<InlineMath math="y \in V_{y_i}" /> ならば <InlineMath math="(x, y) \in U_{y_i} \times V_{y_i} \subset G_{y_i}" /> である。</p>
                <p className="mt-2">チューブ補題（Lemma 5.3-1）より、<InlineMath math="U_x \times Y \subset W_x" /> をみたす <InlineMath math="x" /> の開近傍 <InlineMath math="U_x" /> がある。<InlineMath math="\{U_x\}_{x \in X}" /> は <InlineMath math="X" /> の開被覆であるから、<InlineMath math="X" /> のコンパクト性より有限個の <InlineMath math="x_1, \dots, x_m" /> で <InlineMath math="X = U_{x_1} \cup \dots \cup U_{x_m}" /> となる。<InlineMath math="X \times Y = \bigcup_{k=1}^m (U_{x_k} \times Y) \subset \bigcup_{k=1}^m W_{x_k}" /> であり、各 <InlineMath math="W_{x_k}" /> は <InlineMath math="\mathcal{G}" /> の有限個の元の和集合であるから、<InlineMath math="\mathcal{G}" /> から有限部分被覆が選べる。よって <InlineMath math="X \times Y" /> はコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                この命題を使って、閉区間の積のコンパクト性を示します。
            </p>
            <ContentBox type="example" title="Example 5.3-3 (閉区間の積)">
                <p><InlineMath math="[0, 1]" /> はコンパクトである（ハイネ・ボレルの定理、§7.4）。したがって Proposition 5.3-3 より、<InlineMath math="[0, 1] \times [0, 1]" /> もコンパクトであり、帰納的に <InlineMath math="[0, 1]^n" /> もコンパクトである。</p>
            </ContentBox>



            <p>
                有限積では成り立つ性質も、無限積では扱いが変わります。その違いを整理します。
            </p>
            <ContentBox type="remark" title="有限積と無限積の違い">
                <p>有限積に対するコンパクト性の保存は、チューブ補題を用いて初等的に示せます。一方、無限個のコンパクト空間の積がコンパクトであること（チコノフの定理）は、証明の途中でツォルンの補題を用いる深い定理です。§5.5 で扱います。可算公理は有限積では保存されますが、非可算個の積では一般に保存されません。</p>
            </ContentBox>
            {/* まとめ */}
            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>主要な分離・可算公理は、積空間へそのまま引き継がれる。</li>
                    <li>連結空間の積は連結である。これは各成分を「十字」に繋ぐことで理解できる。</li>
                    <li>性質の保存を示すことは、複雑な空間を単純な空間の積として分解して解析することを可能にする。</li>
                    <li>有限積では、ハウスドルフ性・可算公理・可分性・連結性・コンパクト性がすべて保存される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
