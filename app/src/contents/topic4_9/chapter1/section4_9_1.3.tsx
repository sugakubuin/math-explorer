import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SubcomplexesProductsAndQuotients() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">空間の作り方には、部分空間をとる、商をとる、積をとる、という基本的な操作があります。CW 複体のクラスは、これらの操作で閉じています。本節では、この性質を、有限 CW 複体について確かめます。以降の章で、空間の対 <InlineMath math="(X, A)" /> を調べるときの、基本的な設定が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分複体</h2>

            <p className="leading-relaxed">空間の一部分が、それ自身 CW 複体であるためには、含まれる胞体の閉包が、部分の中に収まっている必要があります。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (部分複体・CW対)">
                <p>有限 CW 複体 <InlineMath math="X" /> の閉部分集合 <InlineMath math="A" /> が、開胞体のいくつかの和集合になっているとき、<InlineMath math="A" /> を <InlineMath math="X" /> の<b>部分複体（subcomplex）</b>という。このとき、<InlineMath math="(X, A)" /> を <b>CW対（CW pair）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (部分複体の例)">
                <p>(1) 骨格 <InlineMath math="X^k" /> は、<InlineMath math="X" /> の部分複体である。</p>
                <p>(2) <InlineMath math="\mathbb{R}P^n" /> の標準的な胞体分割（Proposition 1.2-2）では、<InlineMath math="\mathbb{R}P^k" />（<InlineMath math="k \le n" />）が部分複体である。</p>
                <p>(3) トーラス <InlineMath math="T^2" /> の標準分割（頂点1個、辺2個、面1個）では、頂点と2辺からなる 1 骨格 <InlineMath math="S^1 \vee S^1" /> が部分複体である。一方、面だけからなる集合は、閉集合でないので、部分複体ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質は、部分複体の定義から、次のように従います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (部分複体は CW 複体)">
                <p><InlineMath math="A" /> を、有限 CW 複体 <InlineMath math="X" /> の部分複体とする。このとき、<InlineMath math="A" /> は、<InlineMath math="X" /> の胞体のうち <InlineMath math="A" /> に含まれるものを胞体とする有限 CW 複体で、骨格は <InlineMath math="A^n = A \cap X^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \cap X^0" /> は有限集合で、離散空間である。<InlineMath math="A" /> に含まれる <InlineMath math="n" /> 次元胞体 <InlineMath math="e_\alpha" /> について、<InlineMath math="A" /> が閉集合なので、<InlineMath math="\Phi_\alpha(D^n_\alpha) \subset A" /> である。したがって <InlineMath math="\Phi_\alpha(S^{n-1}) \subset A \cap X^{n-1} = A^{n-1}" /> である。<InlineMath math="A^n" /> は、<InlineMath math="X" /> の閉部分集合なので、コンパクトなハウスドルフ空間で、<InlineMath math="A^n \setminus A^{n-1}" /> は、<InlineMath math="A" /> に含まれる <InlineMath math="n" /> 次元開胞体の非交和である。Proposition 1.1-3 を <InlineMath math="Y = A^n" />、<InlineMath math="Y' = A^{n-1}" /> に適用して、<InlineMath math="A^n" /> が、<InlineMath math="A^{n-1}" /> への胞体の接着で得られることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">商CW複体と楔和（くさびわ）</h2>

            <p className="leading-relaxed">部分複体を1点につぶすと、新しい空間が得られます。これは、次章以降、相対ホモロジーと結び付くので、重要な構成です。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (商空間と楔和)">
                <p>CW対 <InlineMath math="(X, A)" />（<InlineMath math="A \ne \emptyset" />）に対し、<InlineMath math="A" /> を1点につぶした商空間 <InlineMath math="X/A" /> を考える。<InlineMath math="A" /> に対応する点を <InlineMath math="*" /> と書く。</p>
                <p>基点 <InlineMath math="x_0 \in X" />、<InlineMath math="y_0 \in Y" />（ともに0次元胞体）をもつ有限 CW 複体 <InlineMath math="X, Y" /> に対し、次の商空間を、<b>楔和（くさびわ、wedge sum）</b>または<b>一点和</b>といい、<InlineMath math="X \vee Y" /> と書く。</p>
                <BlockMath math="X \vee Y = (X \sqcup Y) / \{x_0, y_0\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (商空間と楔和の例)">
                <p>(1) <InlineMath math="D^n / S^{n-1} \cong S^n" />。</p>
                <p>(2) 2つの円周の楔和 <InlineMath math="S^1 \vee S^1" /> は、8の字形の空間である。</p>
                <p>(3) <InlineMath math="S^n \vee S^n" /> は、2つの <InlineMath math="n" /> 次元球面を1点で貼り合わせた空間である。</p>
            </ContentBox>

            <p className="leading-relaxed">商空間も、胞体で記述できます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (商複体の胞体分割)">
                <p><InlineMath math="(X, A)" /> を、<InlineMath math="A \ne \emptyset" /> の有限 CW 対とする。このとき、<InlineMath math="X/A" /> は、1つの0次元胞体 <InlineMath math="*" /> と、<InlineMath math="X" /> の胞体のうち <InlineMath math="A" /> に含まれないものからなる、有限 CW 複体である。骨格は <InlineMath math="(X/A)^n = X^n / A^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="X/A" /> は、コンパクト空間の商なのでコンパクトである。ハウスドルフ性を示す。<InlineMath math="X" /> はコンパクトなハウスドルフ空間なので正規である。<InlineMath math="A" /> に属さない2点は、<InlineMath math="X" /> で、交わらない開集合で、<InlineMath math="A" /> から離れた形で分離できる。<InlineMath math="A" /> と、<InlineMath math="A" /> に属さない1点は、正規性で、交わらない開集合に入れられ、前者は <InlineMath math="A" /> を含むので <InlineMath math="A" /> の飽和な開集合である。したがって <InlineMath math="X/A" /> はハウスドルフである。</p>
                <p><InlineMath math="q : X \to X/A" /> を商写像とし、<InlineMath math="Y_n = q(X^n) = X^n / A^n" /> とおく。<InlineMath math="Y_n" /> はコンパクトなハウスドルフ空間で、<InlineMath math="A" /> に含まれない <InlineMath math="n" /> 次元胞体 <InlineMath math="e_\alpha" /> について、<InlineMath math="q \circ \Phi_\alpha" /> は、内部で単射で、像は <InlineMath math="Y_n \setminus Y_{n-1}" /> を覆う。また、境界は <InlineMath math="Y_{n-1}" /> に写る。Proposition 1.1-3 より、<InlineMath math="Y_n" /> は、<InlineMath math="Y_{n-1}" /> に、これらの胞体を接着した空間である。<InlineMath math="Y_0" /> は、<InlineMath math="*" /> と、<InlineMath math="A" /> に含まれない0次元胞体からなる離散空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、商複体の胞体を確認します。</p>

            <ContentBox type="example" title="Example 1.3-3 (商複体の例)">
                <p>(1) <InlineMath math="\mathbb{R}P^n / \mathbb{R}P^{n-1}" /> は、<InlineMath math="*" /> と <InlineMath math="n" /> 次元胞体1個からなるので、<InlineMath math="S^n" /> と同相である。</p>
                <p>(2) トーラス <InlineMath math="T^2" /> を、1骨格 <InlineMath math="S^1 \vee S^1" /> でつぶすと、<InlineMath math="*" /> と2次元胞体1個からなる、<InlineMath math="S^2" /> が得られる。</p>
                <p>(3) <InlineMath math="X \vee Y = (X \sqcup Y)/\{x_0, y_0\}" /> は、Proposition 1.3-2 により、有限 CW 複体で、胞体は、<InlineMath math="X" /> と <InlineMath math="Y" /> の胞体から基点を除いたものと、新しい0次元胞体1個である。たとえば <InlineMath math="S^n \vee S^m" /> は、0次元胞体1個、<InlineMath math="n" /> 次元と <InlineMath math="m" /> 次元の胞体を1個ずつもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積CW複体</h2>

            <p className="leading-relaxed">2つの空間の積を考えるときは、胞体どうしの積が、新しい胞体になります。球体の積が、より高次の球体と同相であることを使います。</p>

            <ContentBox type="proposition" title="Proposition 1.3-3 (積CW複体)">
                <p><InlineMath math="X, Y" /> を有限 CW 複体とする。このとき、積空間 <InlineMath math="X \times Y" /> は、<InlineMath math="X" /> の <InlineMath math="p" /> 次元胞体 <InlineMath math="e_\alpha" /> と、<InlineMath math="Y" /> の <InlineMath math="q" /> 次元胞体 <InlineMath math="e'_\beta" /> の積 <InlineMath math="e_\alpha \times e'_\beta" /> を、<InlineMath math="(p+q)" /> 次元胞体とする有限 CW 複体である。骨格は、次で与えられる。</p>
                <BlockMath math="(X \times Y)^n = \bigcup_{p + q \le n} X^p \times Y^q" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X \times Y" /> は、コンパクトなハウスドルフ空間で、<InlineMath math="\displaystyle Z_n = \bigcup_{p+q \le n} X^p \times Y^q" /> は閉部分空間である。<InlineMath math="Z_n \setminus Z_{n-1}" /> は、<InlineMath math="p + q = n" /> である開胞体の積 <InlineMath math="e_\alpha \times e'_\beta" /> の非交和である。</p>
                <p>積 <InlineMath math="D^p \times D^q" /> は、立方体 <InlineMath math="[-1,1]^{p+q}" /> と同相で、後者は、境界を境界に写す同相写像で、<InlineMath math="D^{p+q}" /> と同相である。したがって、<InlineMath math="D^p \times D^q" /> は、境界 <InlineMath math="S^{p-1} \times D^q \cup D^p \times S^{q-1}" /> を、<InlineMath math="S^{p+q-1}" /> に写す同相写像で、<InlineMath math="D^{p+q}" /> と同一視できる。特性写像 <InlineMath math="\Phi_\alpha \times \Psi_\beta" /> は、内部で単射で、像は <InlineMath math="e_\alpha \times e'_\beta" /> である。境界は、<InlineMath math="X^{p-1} \times Y^q \cup X^p \times Y^{q-1} \subset Z_{n-1}" /> に写る。Proposition 1.1-3 より、<InlineMath math="Z_n" /> は、<InlineMath math="Z_{n-1}" /> に、<InlineMath math="(p + q = n)" /> 次元胞体を接着して得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積の胞体分割の例を挙げます。</p>

            <ContentBox type="example" title="Example 1.3-4 (積の胞体分割)">
                <p>(1) <InlineMath math="S^1 \times S^1" /> は、<InlineMath math="S^1" /> の標準分割（0次元胞体1個、1次元胞体1個）の積として、0次元1個、1次元2個、2次元1個の胞体をもつ。これは、Proposition 1.2-4 のトーラスの分割と一致する。</p>
                <p>(2) <InlineMath math="S^n \times S^m" />（標準分割の積）は、0次元、<InlineMath math="n" /> 次元、<InlineMath math="m" /> 次元、<InlineMath math="n + m" /> 次元の胞体を、1個ずつもつ。</p>
                <p>(3) <InlineMath math="[0,1]" /> を、頂点2個と辺1個に分割すると、積 <InlineMath math="[0,1] \times [0,1]" /> は、頂点 <InlineMath math="2 \times 2 = 4" /> 個、辺 <InlineMath math="2 \times 1 + 1 \times 2 = 4" /> 個、面 <InlineMath math="1 \times 1 = 1" /> 個の、計9個の胞体からなる。</p>
            </ContentBox>

            <p className="leading-relaxed">無限複体を扱うときの注意を述べておきます。</p>

            <ContentBox type="remark" title="無限複体の積と位相">
                <p>無限個の胞体をもつ CW 複体の積は、積位相が弱位相と一致するとは限らず、一般には CW 複体になりません。一方の複体が局所コンパクト（たとえば、有限個の胞体としか交わらない閉包をもつ）ならば、積が CW 複体になることが知られています。本教材では、積を作る場合は、有限 CW 複体に限るので、この問題は起こりません。また、商をとる操作も、有限 CW 複体では、Proposition 1.3-2 のように、胞体で記述できます。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>開胞体の和集合である閉集合は、部分複体で、それ自身 CW 複体である（Definition 1.3-1, Proposition 1.3-1）。</li>
                    <li>CW対 <InlineMath math="(X, A)" /> の商 <InlineMath math="X/A" /> は、<InlineMath math="*" /> と <InlineMath math="A" /> の外の胞体からなる CW 複体である（Proposition 1.3-2）。</li>
                    <li>楔和 <InlineMath math="X \vee Y" /> は、商の特別な場合として、CW 複体になる。</li>
                    <li>積 <InlineMath math="X \times Y" /> は、胞体の積を胞体とする CW 複体で、胞体の次元は和になる（Proposition 1.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
