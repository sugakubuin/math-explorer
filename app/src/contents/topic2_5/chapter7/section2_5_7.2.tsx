import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicPropertiesOfCompactSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節ではコンパクト性の定義を確認しました。
                本節では、コンパクト集合が持つ非常に強力な性質をいくつか紹介します。
                これらの性質は、連続像の保存、ハウスドルフ空間における閉集合性、そして閉部分集合のコンパクト性の継承など、位相空間論の核心的な部分をカバーしています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像による像の保存</h2>

            <p>
                コンパクト性は連続写像によって保存されます。これは「コンパクト性が位相的不変量である」ことを意味する重要な結果です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (連続像の保存)">
                <p>
                    <InlineMath math="X, Y" /> を位相空間とし、<InlineMath math="f: X \to Y" /> を連続写像とする。
                    <InlineMath math="K \subset X" /> がコンパクトであれば、その像 <InlineMath math="f(K) \subset Y" /> もコンパクトである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f(K)" /> の任意の開被覆 <InlineMath math="\mathcal{V} = \{V_\lambda\}_{\lambda \in \Lambda}" /> をとる。
                    各 <InlineMath math="V_\lambda" /> は <InlineMath math="Y" /> の開集合である。
                </p>
                <p className="mt-2">
                    <InlineMath math="f" /> は連続なので、各逆像 <InlineMath math="U_\lambda = f^{-1}(V_\lambda)" /> は <InlineMath math="X" /> の開集合である。
                    また、<InlineMath math="f(K) \subset \bigcup V_\lambda" /> より、
                    <BlockMath math="\begin{aligned} K &\subset f^{-1}(f(K)) \subset f^{-1}\left(\bigcup_{\lambda \in \Lambda} V_\lambda\right) \\ &= \bigcup_{\lambda \in \Lambda} f^{-1}(V_\lambda) \\ &= \bigcup_{\lambda \in \Lambda} U_\lambda \end{aligned}" />
                    が成り立つ。したがって、<InlineMath math="\{U_\lambda\}_{\lambda \in \Lambda}" /> は <InlineMath math="K" /> の開被覆である。
                </p>
                <p className="mt-2">
                    <InlineMath math="K" /> のコンパクト性より、ある有限個の添字 <InlineMath math="\lambda_1, \dots, \lambda_n" /> が存在して、
                    <BlockMath math="K \subset U_{\lambda_1} \cup \dots \cup U_{\lambda_n}" />
                    が成り立つ。この両辺を <InlineMath math="f" /> で送ると、
                    <BlockMath math="\begin{aligned} f(K) &\subset f(U_{\lambda_1} \cup \dots \cup U_{\lambda_n}) \\ &= f(U_{\lambda_1}) \cup \dots \cup f(U_{\lambda_n}) \subset V_{\lambda_1} \cup \dots \cup V_{\lambda_n} \end{aligned}" />
                    となる。よって、<InlineMath math="\{V_{\lambda_1}, \dots, V_{\lambda_n}\}" /> は <InlineMath math="f(K)" /> の有限部分被覆である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                連続写像による像の例を、具体的に見てみます。
            </p>
            <ContentBox type="example" title="Example 7.2-1 (連続像の例)">
                <p>
                    実数直線上の連続関数 <InlineMath math="f(x) = \sin x" /> を考える。
                </p>
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li>
                        閉区間 <InlineMath math="K = [0, 2\pi]" /> はコンパクト集合である。
                    </li>
                    <li>
                        その像は <InlineMath math="f(K) = [-1, 1]" /> となり、これもまたコンパクト（有界閉集合）である。
                    </li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハウスドルフ空間内のコンパクト集合</h2>

            <p>
                一般に、コンパクト集合が閉集合であるとは限りませんが、空間がハウスドルフ空間であれば閉集合であることが保証されます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (ハウスドルフ空間内のコンパクト集合)">
                <p><InlineMath math="X" /> をハウスドルフ空間とする。</p>
                <p className="mt-2">(1) <InlineMath math="K \subset X" /> をコンパクト集合、<InlineMath math="x \in X \setminus K" /> とすると、<InlineMath math="x \in U" />、<InlineMath math="K \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在する。特に <InlineMath math="K" /> は閉集合である。</p>
                <p className="mt-2">(2) <InlineMath math="K, L \subset X" /> を交わらないコンパクト集合とすると、<InlineMath math="K \subset U" />、<InlineMath math="L \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 各 <InlineMath math="y \in K" /> について、<InlineMath math="x \neq y" /> であるから、ハウスドルフ性より <InlineMath math="x \in U_y" />、<InlineMath math="y \in V_y" />、<InlineMath math="U_y \cap V_y = \emptyset" /> をみたす開集合 <InlineMath math="U_y, V_y" /> がある。<InlineMath math="\{V_y\}_{y \in K}" /> は <InlineMath math="K" /> の開被覆であるから、<InlineMath math="K" /> のコンパクト性（Proposition 7.1-2）より有限個の <InlineMath math="y_1, \dots, y_n" /> で <InlineMath math="K \subset V_{y_1} \cup \dots \cup V_{y_n}" /> となる。<InlineMath math="U = U_{y_1} \cap \dots \cap U_{y_n}" />、<InlineMath math="V = V_{y_1} \cup \dots \cup V_{y_n}" /> とおくと、<InlineMath math="U" /> は <InlineMath math="x" /> を含む開集合、<InlineMath math="V" /> は <InlineMath math="K" /> を含む開集合である。各 <InlineMath math="i" /> について <InlineMath math="U \cap V_{y_i} \subset U_{y_i} \cap V_{y_i} = \emptyset" /> であるから <InlineMath math="U \cap V = \emptyset" /> である。特に <InlineMath math="U \cap K = \emptyset" /> であり、<InlineMath math="X \setminus K" /> の各点が <InlineMath math="X \setminus K" /> に含まれる開集合をもつので、<InlineMath math="X \setminus K" /> は開集合、すなわち <InlineMath math="K" /> は閉集合である。</p>
                <p className="mt-2">(2) 各 <InlineMath math="x \in L" /> について、<InlineMath math="x \notin K" /> であるから (1) より <InlineMath math="x \in U_x" />、<InlineMath math="K \subset V_x" />、<InlineMath math="U_x \cap V_x = \emptyset" /> をみたす開集合がある。<InlineMath math="\{U_x\}_{x \in L}" /> は <InlineMath math="L" /> の開被覆であるから、有限個の <InlineMath math="x_1, \dots, x_m" /> で <InlineMath math="L \subset U_{x_1} \cup \dots \cup U_{x_m}" /> となる。<InlineMath math="U = V_{x_1} \cap \dots \cap V_{x_m}" />、<InlineMath math="V = U_{x_1} \cup \dots \cup U_{x_m}" /> とおくと、<InlineMath math="U" /> は <InlineMath math="K" /> を含む開集合、<InlineMath math="V" /> は <InlineMath math="L" /> を含む開集合であり、各 <InlineMath math="j" /> について <InlineMath math="U \cap U_{x_j} \subset V_{x_j} \cap U_{x_j} = \emptyset" /> であるから <InlineMath math="U \cap V = \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ハウスドルフ空間では、コンパクト集合を開集合で分離できます。実際に確かめます。
            </p>
            <ContentBox type="example" title="Example 7.2-2 (離れたコンパクト集合の分離)">
                <p><InlineMath math="\mathbb{R}" /> はハウスドルフであり、<InlineMath math="K = [0, 1]" /> と <InlineMath math="L = [2, 3]" /> はコンパクトで交わらない。<InlineMath math="U = (-1, 3/2)" /> と <InlineMath math="V = (3/2, 4)" /> は交わらない開集合で、<InlineMath math="K \subset U" />、<InlineMath math="L \subset V" /> をみたす。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉部分集合のコンパクト性</h2>

            <p>
                全空間がコンパクトであれば、その閉部分集合もまたコンパクトになります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (コンパクト空間の閉部分集合)">
                <p>
                    コンパクト空間 <InlineMath math="X" /> の閉部分集合 <InlineMath math="A" /> はコンパクトである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="A" /> の開被覆 <InlineMath math="\mathcal{U} = \{U_\lambda\}_{\lambda \in \Lambda}" /> をとる。
                    各 <InlineMath math="U_\lambda" /> は <InlineMath math="X" /> の開集合である。
                </p>
                <p className="mt-2">
                    <InlineMath math="A" /> は閉集合なので、<InlineMath math="X \setminus A" /> は <InlineMath math="X" /> の開集合である。
                    ここで、族 <InlineMath math="\mathcal{U} \cup \{X \setminus A\}" /> を考えると、これは <InlineMath math="X" /> 全体の開被覆となっている。
                </p>
                <p className="mt-2">
                    <InlineMath math="X" /> のコンパクト性より、この被覆から有限部分被覆が選べる。
                    もしその有限個の中に <InlineMath math="X \setminus A" /> が含まれていなければ、それら有限個の <InlineMath math="U_\lambda" /> だけで <InlineMath math="X" />（したがって <InlineMath math="A" />）を覆っている。
                    もし含まれていれば、それ以外の（有限個の）<InlineMath math="U_\lambda" /> たちが <InlineMath math="A" /> を覆っていることになり（なぜなら <InlineMath math="X \setminus A" /> は <InlineMath math="A" /> の点を含まないから）、いずれにせよ <InlineMath math="A" /> の有限部分被覆が得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクト空間の閉部分集合がコンパクトであることを、例で確認します。
            </p>
            <ContentBox type="example" title="Example 7.2-3 (閉部分集合のコンパクト性)">
                <p><InlineMath math="[0, 1]" /> はコンパクトであり、<InlineMath math="\{0\} \cup \{ 1/n \mid n \in \mathbb{N} \}" /> は <InlineMath math="[0, 1]" /> の閉集合であるから、Proposition 7.2-1 よりコンパクトである（Example 7.1-4 の別証明）。</p>
            </ContentBox>

            <p>
                コンパクト性とハウスドルフ性を組み合わせると、分離公理の階層で最も強い正規性が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (コンパクト・ハウスドルフ空間は正規)">
                <p>コンパクト・ハウスドルフ空間は正規空間（T4 空間）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> をコンパクト・ハウスドルフ空間とし、<InlineMath math="F_1, F_2" /> を交わらない閉集合とする。Proposition 7.2-1 より <InlineMath math="F_1, F_2" /> はコンパクトであるから、Theorem 7.2-2 (2) より、<InlineMath math="F_1 \subset U" />、<InlineMath math="F_2 \subset V" />、<InlineMath math="U \cap V = \emptyset" /> をみたす開集合 <InlineMath math="U, V" /> がある。よって <InlineMath math="X" /> は正規である。ハウスドルフ空間は T1 であるから、<InlineMath math="X" /> は T4 空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                コンパクト・ハウスドルフ空間の具体例を見ます。
            </p>
            <ContentBox type="example" title="Example 7.2-4 (コンパクト・ハウスドルフ空間の例)">
                <p>閉区間 <InlineMath math="[0, 1]" /> や、単位円 <InlineMath math="S^1" />、閉円板 <InlineMath math="\{ (x, y) \mid x^2 + y^2 \leq 1 \}" /> は、いずれも <InlineMath math="\mathbb{R}" /> や <InlineMath math="\mathbb{R}^2" /> のコンパクトな部分集合（Theorem 7.5-1）であり、ハウスドルフ空間の部分空間としてハウスドルフであるから（Proposition 5.1-5）、Corollary 7.2-1 より正規である。</p>
            </ContentBox>


            <p>
                コンパクト性と閉集合性の間には、ハウスドルフ性の下で密接な関係があります。
            </p>
            <ContentBox type="remark" title="コンパクト性と閉集合性">
                <p>
                    以上の定理をまとめると、ハウスドルフ空間においては「コンパクト」と「閉集合」は非常に密接な関係にあることが分かります。
                </p>
                <ul className="list-disc list-inside mt-2">
                    <li>コンパクト空間内の閉集合はコンパクト。</li>
                    <li>ハウスドルフ空間内のコンパクト集合は閉集合。</li>
                </ul>
                <p className="mt-2">
                    この対応関係は、第4章で学んだ同相写像の判定などにおいて決定的な役割を果たします。
                </p>
                <p className="mt-2">
                    2つ目の主張（Theorem 7.2-2）では、ハウスドルフ性を外すことはできません。無限集合 <InlineMath math="X" /> に余有限位相を入れた空間は T1 ですがハウスドルフでなく（Example 6.1-3）、そこでは任意の部分集合がコンパクトになります。実際、部分集合 <InlineMath math="K" /> の開被覆から、<InlineMath math="K" /> と交わる1つの開集合 <InlineMath math="U_0" /> を選ぶと、<InlineMath math="K \setminus U_0" /> は有限集合ですから、残りの点を覆う有限個の開集合を加えれば有限部分被覆が得られます。一方、余有限位相の閉集合は有限集合か <InlineMath math="X" /> 全体だけですから、無限な真部分集合はコンパクトであっても閉集合ではありません。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「コンパクト集合の基本性質」の内容を、次にまとめます。続く §7.3 では「コンパクト空間上の連続写像」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>連続像の保存</strong>：コンパクト集合を連続写像で送った先もコンパクトである。</li>
                    <li><strong>ハウスドルフ空間</strong>においては、コンパクト集合は常に<strong>閉集合</strong>である。</li>
                    <li><strong>コンパクト空間</strong>内の<strong>閉部分集合</strong>は常にコンパクトである。</li>
                    <li>ハウスドルフ空間では、コンパクト集合と点、あるいは交わらない2つのコンパクト集合は開集合で分離でき、コンパクト・ハウスドルフ空間は正規である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
