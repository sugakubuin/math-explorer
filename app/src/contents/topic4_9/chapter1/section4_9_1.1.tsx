import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function DefinitionOfCWComplexes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">代数的トポロジーの目標は、空間にアーベル群などの代数的な対象を対応させ、空間の違いを代数で見分けることです。そのためには、計算できる程度に単純で、しかも十分に多くの空間を含むクラスの空間が必要です。本章では、そのクラスとして、球体を次元の低い順に貼り合わせて作る CW 複体を扱います。基本群の計算で、2次元の胞体を貼り合わせる操作はすでに現れました（3-13 位相幾何学 の Definition 4.3-2）。ここでは、胞体を任意の次元で貼り合わせる構成を、位相を含めて厳密に定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">胞体の接着</h2>

            <p className="leading-relaxed">閉球体 <InlineMath math="D^n" /> の境界球面 <InlineMath math="S^{n-1} = \partial D^n" /> を、与えられた空間の中へ写して貼り付けると、空間に <InlineMath math="n" /> 次元の「かたまり」を加えることができます。これが胞体の接着です。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (胞体の接着)">
                <p><InlineMath math="X" /> を位相空間、<InlineMath math="n \ge 1" /> とし、<InlineMath math="f : S^{n-1} \to X" /> を連続写像とする。直和 <InlineMath math="X \sqcup D^n" /> を、次の同値関係で割った商空間を、<InlineMath math="f" /> による <InlineMath math="X" /> への <b><InlineMath math="n" /> 次元胞体の接着（attaching an <InlineMath math="n" />-cell）</b>といい、<InlineMath math="X \cup_f D^n" /> と書く。</p>
                <BlockMath math="x \sim f(x) \qquad (x \in S^{n-1})" />
                <p><InlineMath math="f" /> を<b>接着写像（attaching map）</b>、<InlineMath math="D^n" /> の内部 <InlineMath math="\mathrm{int}\, D^n = D^n \setminus S^{n-1}" /> の商空間での像を、<b><InlineMath math="n" /> 次元開胞体（open <InlineMath math="n" />-cell）</b>という。<InlineMath math="n = 0" /> のときは、<InlineMath math="D^0" /> は1点で、<InlineMath math="X \cup D^0" /> は <InlineMath math="X" /> に孤立点を1つ加えた空間とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (胞体の接着の例)">
                <p>(1) <InlineMath math="X" /> を1点 <InlineMath math="\{*\}" /> とし、<InlineMath math="f : S^{n-1} \to \{*\}" /> を定値写像とすると、<InlineMath math="X \cup_f D^n = D^n / S^{n-1}" /> で、これは <InlineMath math="n" /> 次元球面 <InlineMath math="S^n" /> と同相である。</p>
                <p>(2) <InlineMath math="X = S^1" />、<InlineMath math="f = \mathrm{id}" /> とすると、<InlineMath math="D^2" /> の境界を <InlineMath math="S^1" /> と同一視した空間になり、<InlineMath math="D^2" /> と同相である。</p>
                <p>(3) <InlineMath math="X" /> を2点 <InlineMath math="\{p, q\}" /> とし、<InlineMath math="f : S^0 = \{-1, 1\} \to X" /> を <InlineMath math="f(-1) = p" />、<InlineMath math="f(1) = q" /> とすると、<InlineMath math="X \cup_f D^1" /> は、<InlineMath math="p" /> と <InlineMath math="q" /> を線分で結んだ空間である。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>胞体の接着の例。</>}>
                <Fig1_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">CW複体と弱位相</h2>

            <p className="leading-relaxed">胞体を、次元の低いものから順に、何度も接着して空間を作ります。無限個の胞体を使う場合に備えて、全体の位相は、各段階の位相から決めます。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (CW複体)">
                <p>位相空間 <InlineMath math="X" /> と、閉部分空間の増大列 <InlineMath math="X^0 \subset X^1 \subset X^2 \subset \cdots" /> が、次を満たすとき、<InlineMath math="X" /> を <b>CW複体（CW complex）</b>といい、<InlineMath math="X^n" /> をその <b><InlineMath math="n" /> 骨格（<InlineMath math="n" />-skeleton）</b>という。</p>
                <p>(1) <InlineMath math="X^0" /> は離散空間である。</p>
                <p>(2) <InlineMath math="n \ge 1" /> に対し、<InlineMath math="X^n" /> は、<InlineMath math="X^{n-1}" /> に、<InlineMath math="n" /> 次元胞体を、接着写像 <InlineMath math="\varphi_\alpha : S^{n-1} \to X^{n-1}" />（<InlineMath math="\alpha \in A_n" />）で接着して得られる。</p>
                <BlockMath math="X^n = X^{n-1} \cup_{\{\varphi_\alpha\}} \bigsqcup_{\alpha \in A_n} D^n_\alpha" />
                <p>(3) <InlineMath math="X = \displaystyle \bigcup_n X^n" /> で、<InlineMath math="A \subset X" /> が閉集合であることは、すべての <InlineMath math="n" /> で <InlineMath math="A \cap X^n" /> が <InlineMath math="X^n" /> の閉集合であることと同値である（<b>弱位相（weak topology）</b>）。</p>
                <p>商写像 <InlineMath math="X^{n-1} \sqcup \bigsqcup D^n_\alpha \to X^n" /> の <InlineMath math="D^n_\alpha" /> への制限 <InlineMath math="\Phi_\alpha : D^n_\alpha \to X" /> を、<b>特性写像（characteristic map）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (CW複体の例)">
                <p>(1) 球面 <InlineMath math="S^n" /> は、1つの0次元胞体と1つの <InlineMath math="n" /> 次元胞体からなる CW 複体である（Example 1.1-1 (1)）。<InlineMath math="X^0 = \cdots = X^{n-1} = \{*\}" />、<InlineMath math="X^n = S^n" /> である。</p>
                <p>(2) 閉区間 <InlineMath math="[0, 1]" /> は、2つの0次元胞体 <InlineMath math="0, 1" /> と、1つの1次元胞体からなる。</p>
                <p>(3) 円周 <InlineMath math="S^1" /> は、1つの0次元胞体と1つの1次元胞体からなる。また、<InlineMath math="3" /> つの0次元胞体と <InlineMath math="3" /> つの1次元胞体（3角形の頂点と辺）からなる CW 構造ももつ。</p>
            </ContentBox>

            <p className="leading-relaxed">この例が示すように、同じ空間が、複数の異なる胞体分割をもちます。胞体の個数は空間だけでは決まらないので、次の章以降で、個数に依存しない量を構成することが、重要になります。次の命題は、CW 複体が、開胞体の非交和に分かれることを示します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (開胞体への分解)">
                <p>CW 複体 <InlineMath math="X" /> について、次が成り立つ。</p>
                <p>(1) 特性写像 <InlineMath math="\Phi_\alpha : D^n_\alpha \to X^n" /> は、内部 <InlineMath math="\mathrm{int}\, D^n_\alpha" /> から、<InlineMath math="X^n" /> の開集合 <InlineMath math="e_\alpha = \Phi_\alpha(\mathrm{int}\, D^n_\alpha)" /> への同相写像を与える。</p>
                <p>(2) <InlineMath math="\Phi_\alpha(S^{n-1}) \subset X^{n-1}" /> で、<InlineMath math="X^n \setminus X^{n-1}" /> は、<InlineMath math="n" /> 次元開胞体 <InlineMath math="e_\alpha" />（<InlineMath math="\alpha \in A_n" />）の非交和である。</p>
                <p>(3) したがって、<InlineMath math="X" /> は、すべての次元の開胞体の非交和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q : X^{n-1} \sqcup \bigsqcup D^n_\alpha \to X^n" /> を商写像とする。商の定義の同値関係は、境界 <InlineMath math="S^{n-1}" /> の点だけを <InlineMath math="X^{n-1}" /> の点と同一視するので、<InlineMath math="\mathrm{int}\, D^n_\alpha" /> の点は、他のどの点とも同一視されない。よって <InlineMath math="q" /> は、<InlineMath math="\bigsqcup \mathrm{int}\, D^n_\alpha" /> 上で単射であり、像は <InlineMath math="X^n \setminus X^{n-1}" /> である。</p>
                <p><InlineMath math="U \subset \mathrm{int}\, D^n_\alpha" /> を開集合とする。<InlineMath math="q^{-1}(q(U)) = U" /> は開集合なので、<InlineMath math="q(U)" /> は <InlineMath math="X^n" /> の開集合である。したがって <InlineMath math="q" /> の <InlineMath math="\mathrm{int}\, D^n_\alpha" /> への制限は、単射な連続開写像で、像への同相写像である。これで (1) と (2) が従い、(3) は (2) を帰納的に使えば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限CW複体</h2>

            <p className="leading-relaxed">本教材では、ホモロジーの計算に使う空間として、おもに、胞体が有限個のものを扱います。この場合、位相の扱いが、大幅に簡単になります。</p>

            <ContentBox type="definition" title="Definition 1.1-3 (有限CW複体)">
                <p>胞体が有限個しかない CW 複体を、<b>有限CW複体（finite CW complex）</b>という。最大の次元の胞体の次元を、<b>次元（dimension）</b>といい、<InlineMath math="\dim X" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (有限CW複体の次元)">
                <p>球面 <InlineMath math="S^n" /> は、胞体が2つの有限 CW 複体で、<InlineMath math="\dim S^n = n" /> である。閉区間 <InlineMath math="[0,1]" /> は、胞体が3つで、次元が1である。一方、実数直線 <InlineMath math="\mathbb{R}" /> は、整数点を0次元胞体、隣り合う整数を結ぶ線分を1次元胞体とする CW 複体で、胞体が無限個なので、有限ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、有限 CW 複体が、コンパクトでハウスドルフであることを示します。ハウスドルフ性の証明では、1つの球体を接着してもハウスドルフ性が保たれることを、次の補題で確認します。</p>

            <ContentBox type="lemma" title="Lemma 1.1-1 (接着とハウスドルフ性)">
                <p><InlineMath math="Y" /> がハウスドルフ空間で、<InlineMath math="f : S^{n-1} \to Y" /> が連続ならば、<InlineMath math="Y \cup_f D^n" /> はハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z = Y \cup_f D^n" />、<InlineMath math="q : Y \sqcup D^n \to Z" /> を商写像とし、<InlineMath math="z_1 \ne z_2" /> とする。</p>
                <p>(i) 両方が開胞体の点 <InlineMath math="z_i = q(a_i)" />（<InlineMath math="a_i \in \mathrm{int}\, D^n" />）のとき、閉球 <InlineMath math="\bar B_r(a_1)" /> と <InlineMath math="\bar B_r(a_2)" /> が、互いに交わらず、<InlineMath math="\mathrm{int}\, D^n" /> に含まれるように <InlineMath math="r > 0" /> をとる。<InlineMath math="q^{-1}(q(B_r(a_i))) = B_r(a_i)" /> は開集合なので、<InlineMath math="q(B_r(a_1))" /> と <InlineMath math="q(B_r(a_2))" /> は、<InlineMath math="Z" /> の交わらない開集合である。</p>
                <p>(ii) <InlineMath math="z_1 = q(a)" />（<InlineMath math="a \in \mathrm{int}\, D^n" />）で、<InlineMath math="z_2 \in q(Y)" /> のとき、<InlineMath math="\bar B_r(a) \subset \mathrm{int}\, D^n" /> となる <InlineMath math="r" /> をとる。<InlineMath math="q(B_r(a))" /> は開集合で、<InlineMath math="Z \setminus q(\bar B_r(a))" /> も、逆像が <InlineMath math="Y \sqcup (D^n \setminus \bar B_r(a))" /> で開集合なので、開集合である。両者は交わらず、前者は <InlineMath math="z_1" />、後者は <InlineMath math="z_2" /> を含む。</p>
                <p>(iii) 両方が <InlineMath math="q(Y)" /> の点のとき、<InlineMath math="Y" /> がハウスドルフなので、交わらない開集合 <InlineMath math="W_1, W_2 \subset Y" /> が、それぞれの点を含むようにとれる。<InlineMath math="V_i = \{ tv : v \in f^{-1}(W_i),\ 1/2 < t \le 1 \} \subset D^n" /> とおく。<InlineMath math="V_i" /> は <InlineMath math="D^n" /> の開集合で、<InlineMath math="V_i \cap S^{n-1} = f^{-1}(W_i)" /> である。<InlineMath math="q^{-1}(q(W_i \sqcup V_i)) = W_i \sqcup V_i" /> なので、<InlineMath math="q(W_i \sqcup V_i)" /> は開集合で、<InlineMath math="V_1 \cap V_2 = \emptyset" /> より、互いに交わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、有限 CW 複体の基本的な性質を示します。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (有限CW複体のコンパクト性)">
                <p>有限 CW 複体は、コンパクトなハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>骨格の次元 <InlineMath math="n" /> についての帰納法で、<InlineMath math="X^n" /> がコンパクトなハウスドルフ空間であることを示す。<InlineMath math="X^0" /> は有限個の点なので明らかである。<InlineMath math="X^{n-1}" /> について成り立つとする。<InlineMath math="X^n" /> は、コンパクト空間 <InlineMath math="X^{n-1} \sqcup \bigsqcup D^n_\alpha" />（有限個の直和）の商空間なので、コンパクトである。ハウスドルフ性は、Lemma 1.1-1 を、有限個の球体に対して繰り返し使えば得られる。有限 CW 複体では、<InlineMath math="X = X^N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の判定法は、具体的に与えられた空間が、胞体の接着で得られること（すなわち CW 構造をもつこと）を確かめるときに、第1.2節以降で何度も使います。</p>

            <ContentBox type="proposition" title="Proposition 1.1-3 (胞体の接着の判定法)">
                <p><InlineMath math="Y" /> をコンパクトなハウスドルフ空間、<InlineMath math="Y' \subset Y" /> を閉部分空間とし、<InlineMath math="\displaystyle \Phi : \bigsqcup_{\alpha} D^n_\alpha \to Y" />（有限個の直和）を連続写像で、次を満たすものとする。</p>
                <p>(1) <InlineMath math="\Phi" /> は、<InlineMath math="\bigsqcup \mathrm{int}\, D^n_\alpha" /> 上で単射で、その像は <InlineMath math="Y \setminus Y'" /> である。</p>
                <p>(2) <InlineMath math="\Phi(\bigsqcup S^{n-1}_\alpha) \subset Y'" /> である。</p>
                <p>このとき、<InlineMath math="\Phi" /> と包含写像から誘導される連続写像は、次の同相写像を与える。</p>
                <BlockMath math="Y' \cup_{\Phi|_{\partial}} \bigsqcup_\alpha D^n_\alpha \;\xrightarrow{\ \cong\ }\; Y" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>誘導される写像 <InlineMath math="\Theta" /> は連続である。条件 (1), (2) より、<InlineMath math="\Theta" /> は、<InlineMath math="Y'" /> 上で恒等写像、<InlineMath math="\mathrm{int}\, D^n_\alpha" /> 上で単射で、<InlineMath math="Y \setminus Y'" /> を覆う。したがって、全単射である。定義域は、コンパクト空間の商空間なのでコンパクトで、値域 <InlineMath math="Y" /> はハウスドルフである。コンパクト空間からハウスドルフ空間への連続な全単射は、同相写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">CW 複体という名前と、位相の入れ方について、補足します。</p>

            <ContentBox type="remark" title="CW複体の名前の由来と弱位相">
                <p>CW 複体の C は閉包有限性（closure-finiteness：各閉胞体が有限個の胞体としか交わらないこと）、W は弱位相（weak topology）の頭文字です。ホワイトヘッドが、ホモトピー論を扱いやすい空間のクラスとして導入しました。本章の定義では、骨格を帰納的に作ることで、閉包有限性が自動的に成り立ちます。弱位相は、無限個の胞体をもつ複体で効いてきます。たとえば、無限個の円周を1点で貼り合わせた空間では、弱位相と、距離から決まる位相が一致しません。有限 CW 複体では、Proposition 1.1-2 のように、位相が自然な形に決まるので、弱位相を意識する必要はありません。以降、おもに有限 CW 複体を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間 <InlineMath math="X" /> に <InlineMath math="D^n" /> を、<InlineMath math="f : S^{n-1} \to X" /> で貼り合わせた商空間が <InlineMath math="X \cup_f D^n" /> である（Definition 1.1-1）。</li>
                    <li>CW 複体は、胞体を次元の低い順に接着し、弱位相を入れた空間である（Definition 1.1-2）。</li>
                    <li>CW 複体は、開胞体の非交和に分かれる（Proposition 1.1-1）。</li>
                    <li>有限 CW 複体は、コンパクトなハウスドルフ空間である（Proposition 1.1-2）。</li>
                    <li>コンパクトなハウスドルフ空間が胞体の接着で得られることは、全単射性だけで判定できる（Proposition 1.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
