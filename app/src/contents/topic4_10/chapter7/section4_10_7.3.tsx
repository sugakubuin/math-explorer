import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PathologiesOfFourManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">4次元は、微分トポロジーにおいて、最も不思議な次元です。5次元以上では、ホイットニーのトリックが働き、h同境定理が成り立ちます。3次元では、幾何化予想が成り立ちます。ところが、4次元では、どちらの方法も使えず、同相だが微分同相でない構造が、無数に存在します。本節では、4次元の多様体を特徴づける交差形式を調べ、4次元で、位相と微分構造が乖離する現象を概観します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">4次元多様体の交差形式</h2>

            <p className="leading-relaxed">4次元の閉多様体 <InlineMath math="M" /> では、2次ホモロジーの交差形式（Definition 4.2-2）が、位相を決める主要な不変量です。符号数を定義します。</p>

            <ContentBox type="definition" title="Definition 7.3-1 (符号数)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉4次元多様体とし、<InlineMath math="H_2(M)" /> の自由部分 <InlineMath math="L = H_2(M) / \mathrm{Tor}" /> 上の、交差形式 <InlineMath math="Q(\alpha, \beta) = \alpha \cdot \beta" /> を考える。<InlineMath math="Q" /> は、対称な双線型形式で（Proposition 4.1-1 で <InlineMath math="k = 2" />）、完全対である（Proposition 4.2-1）。実数係数に拡張した2次形式の、正の固有値の個数を <InlineMath math="b_2^+" />、負の固有値の個数を <InlineMath math="b_2^-" /> として、次の整数を、<InlineMath math="M" /> の<b>符号数</b>（signature）という。</p>
                <BlockMath math="\sigma(M) = b_2^+ - b_2^-" />
            </ContentBox>

            <p className="leading-relaxed">標準的な4次元多様体の交差形式を確認します。</p>

            <ContentBox type="example" title="Example 7.3-1 (標準的な4次元多様体)">
                <p>(1) <InlineMath math="S^4" /> は <InlineMath math="H_2 = 0" /> で、<InlineMath math="\sigma = 0" />。</p>
                <p>(2) <InlineMath math="\mathbb{C}P^2" /> は <InlineMath math="H_2 = \mathbb{Z}" /> で、交差形式は <InlineMath math="(1)" />（Example 4.2-6）なので、<InlineMath math="\sigma = 1" />。</p>
                <p>(3) <InlineMath math="\overline{\mathbb{C}P^2}" />（向きを逆にした <InlineMath math="\mathbb{C}P^2" />）では、形式は <InlineMath math="(-1)" /> で、<InlineMath math="\sigma = -1" />。</p>
                <p>(4) <InlineMath math="S^2 \times S^2" /> は、<InlineMath math="H_2 = \mathbb{Z}^2" /> で、基底 <InlineMath math="A, B" /> に対し、<InlineMath math="A \cdot A = B \cdot B = 0" />、<InlineMath math="A \cdot B = 1" /> なので、形式は <InlineMath math="\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" /> で、<InlineMath math="b_2^+ = b_2^- = 1" />、<InlineMath math="\sigma = 0" />。</p>
            </ContentBox>

            <p className="leading-relaxed">符号数とオイラー標数の間には、簡単な関係があります。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (オイラー標数と符号数の偶奇)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉4次元多様体とする。このとき、次が成り立つ。</p>
                <BlockMath math="\chi(M) \equiv \sigma(M) \pmod 2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ポアンカレ双対性（4-9 代数的トポロジー の Corollary 7.2-1）により、<InlineMath math="b_0 = b_4 = 1" />、<InlineMath math="b_1 = b_3" /> であり、次を得る。</p>
                <BlockMath math="\chi(M) = 2 - 2 b_1 + b_2 \equiv b_2 \pmod 2" />
                <p>一方、Definition 7.3-1 の形式は、<InlineMath math="L" /> 上で完全対（非退化）なので、固有値に <InlineMath math="0" /> はなく、<InlineMath math="b_2 = b_2^+ + b_2^-" /> である。したがって、<InlineMath math="\sigma = b_2^+ - b_2^- \equiv b_2^+ + b_2^- = b_2 \pmod 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偶奇の関係を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-2 (偶奇の確認)">
                <p><InlineMath math="\mathbb{C}P^2" /> では、<InlineMath math="\chi = 3" />、<InlineMath math="\sigma = 1" /> で、ともに奇数である。<InlineMath math="S^2 \times S^2" /> では、<InlineMath math="\chi = 4" />、<InlineMath math="\sigma = 0" /> で、ともに偶数である。</p>
            </ContentBox>

            <p className="leading-relaxed">符号数は、向き付けられた同境でも不変です。これは、Remark で述べるように、トムの理論と結びつきます。</p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (符号数の加法性)">
                <p><InlineMath math="M, N" /> を、向き付けられた連結な閉4次元多様体とするとき、<InlineMath math="\sigma(M \sqcup N) = \sigma(M) + \sigma(N)" /> と、<InlineMath math="\sigma(-M) = -\sigma(M)" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非交和では、<InlineMath math="H_2(M \sqcup N) = H_2(M) \oplus H_2(N)" /> で、交差形式は直和である。直和の符号数は、固有値の個数の和になるので、加法的である。向きを逆にすると、<InlineMath math="[M]" /> の符号が変わり、交差形式が <InlineMath math="-1" /> 倍されるので、<InlineMath math="b_2^+" /> と <InlineMath math="b_2^-" /> が入れ替わり、<InlineMath math="\sigma" /> の符号が変わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号数の加法性を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.3-3 (CP^2 と逆向きの CP^2)">
                <p><InlineMath math="\mathbb{C}P^2 \sqcup \overline{\mathbb{C}P^2}" /> の符号数は <InlineMath math="1 + (-1) = 0" /> である。実際、この多様体は、向き付けられた意味で零同境である（<InlineMath math="W = \mathbb{C}P^2 \times [0, 1]" /> の境界）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本群と4次元の自由度</h2>

            <p className="leading-relaxed">4次元の多様体では、基本群にほとんど制約がありません。</p>

            <ContentBox type="proposition" title="Proposition 7.3-3 (4次元多様体の基本群)">
                <p>有限表示をもつ任意の群 <InlineMath math="G" /> に対し、<InlineMath math="\pi_1(M) \cong G" /> となる、向き付けられた連結な閉4次元多様体 <InlineMath math="M" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="G = \langle x_1, \dots, x_m \mid r_1, \dots, r_l \rangle" /> とする。<InlineMath math="M_0 = \#_{m} (S^1 \times S^3)" />（連結和）は、<InlineMath math="\pi_1 = F_m" />（自由群）をもつ。各関係式 <InlineMath math="r_j" /> は、<InlineMath math="M_0" /> の中の閉曲線で表されるが、4次元では、一般の位置の議論（Theorem 2.2-1 の考え方）により、これを埋め込まれた円周 <InlineMath math="\varphi_j : S^1 \times D^3 \to M_0" /> にできる（<InlineMath math="M_0" /> は向き付けられるので、法束は自明である）。</p>
                <p>各 <InlineMath math="\varphi_j" /> に沿って、手術（Definition 6.1-2、<InlineMath math="p = 1, q = 2" />）を施し、<InlineMath math="S^1 \times D^3" /> を取り除いて、<InlineMath math="D^2 \times S^2" /> を貼る。円周は余次元 <InlineMath math="3" /> なので、取り除いても基本群は変わらず、貼った <InlineMath math="D^2 \times S^2" /> は、円周 <InlineMath math="\varphi_j(S^1 \times \{0\})" /> を、円板でつぶす。したがって、ザイフェルト＝ファン・カンペンの定理（3-13 位相幾何学）により、<InlineMath math="\pi_1" /> は、<InlineMath math="r_j" /> を割った群になる。すべての <InlineMath math="r_j" /> について行うと、<InlineMath math="\pi_1(M) \cong G" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">巡回群の場合に、具体的に手順を見ます。</p>

            <ContentBox type="example" title="Example 7.3-4 (有限群と4次元多様体)">
                <p><InlineMath math="G = \mathbb{Z}/p" /> の場合は、<InlineMath math="\langle x \mid x^p \rangle" /> である。<InlineMath math="S^1 \times S^3" /> の中の、<InlineMath math="x^p" /> を表す円周に沿って手術すると、<InlineMath math="\pi_1 = \mathbb{Z}/p" /> の4次元多様体が得られる。同じ群は、レンズ空間 <InlineMath math="L(p, q) \times S^1" />（3次元のレンズ空間と円周の積）の基本群 <InlineMath math="\mathbb{Z}/p \times \mathbb{Z}" /> とは異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">Proposition 7.3-3 は、4次元多様体の分類が、不可能であることを意味します。有限表示群の同型問題は、一般には、アルゴリズムで解けないことが知られており（マルコフ）、4次元の閉多様体の同相問題も、アルゴリズムでは解けません。</p>

            <p className="leading-relaxed">最後に、4次元に特有の現象を挙げます。</p>

            <ContentBox type="remark" title="4次元の病理的現象">
                <p>4次元には、次のような、他の次元に見られない現象があります。いずれも、証明は与えていません。(1) フリードマンの定理：単連結な閉4次元位相多様体は、交差形式と、カービー＝ジーベンマン不変量（形式が偶か奇かに関わる）で、同相を除いて分類されます。特に、位相的な4次元ポアンカレ予想が成り立ちます。(2) ドナルドソンの定理：単連結な閉4次元の滑らかな多様体の交差形式が、定符号ならば、対角化可能です。したがって、<InlineMath math="E_8" /> 格子を交差形式にもつ位相多様体（フリードマン）は、滑らかな構造をもちません。(3) 4次元ユークリッド空間 <InlineMath math="\mathbb{R}^4" /> には、<InlineMath math="\mathbb{R}^4" /> と同相だが微分同相でない滑らかな構造（エキゾチック <InlineMath math="\mathbb{R}^4" />）が、非可算無限個存在します（タウベス）。他の次元の <InlineMath math="\mathbb{R}^n" /> では、構造は一意です。(4) ホイットニーのトリックが失敗するため、5次元のh同境定理は、滑らかな意味では成り立ちません。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>4次元閉多様体の交差形式は、対称で完全対であり、符号数 <InlineMath math="\sigma = b_2^+ - b_2^-" /> が定まる。<InlineMath math="\chi \equiv \sigma \pmod 2" /> で、<InlineMath math="\sigma" /> は同境不変量である。</li>
                    <li>任意の有限表示群は、4次元閉多様体の基本群として現れる（手術による）。したがって、4次元多様体の分類は不可能である。</li>
                    <li>4次元では、位相構造と微分構造が乖離する（ドナルドソン、フリードマン、タウベス）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
