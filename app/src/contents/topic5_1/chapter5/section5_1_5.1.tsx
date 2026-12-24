import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigH51 } from '../figures/Figures';

export default function SymbolClasses() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">定数係数の微分作用素 <InlineMath math="\displaystyle P(D) = \sum_\alpha c_\alpha D^\alpha" />（<InlineMath math="D = -i\partial" />）は、フーリエ変換で、多項式 <InlineMath math="P(\xi)" /> をかける作用素になります。変数係数の微分作用素 <InlineMath math="\displaystyle \sum_\alpha a_\alpha(x)D^\alpha" /> は、<InlineMath math="x" /> と <InlineMath math="\xi" /> の両方に依存する多項式 <InlineMath math="a(x, \xi) = \sum a_\alpha(x)\xi^\alpha" /> で表せます。この表示を、多項式から、より一般の関数 <InlineMath math="a(x, \xi)" /> に拡げたものが、擬微分作用素です。擬微分作用素は、微分作用素の逆作用素（パラメトリックス）を含む、積と逆に関して閉じた作用素の類をなします。</p>

            <p className="leading-relaxed">この章では、擬微分作用素の基本を、記号の類の定義（この節）、作用素の定義（§5.2）、合成公式（§5.3）、楕円型作用素の正則性（§5.4）の順に展開します。この節では、記号の満たすべき評価を定め、記号に対する基本的な演算と、漸近和を調べます。<InlineMath math="\langle\xi\rangle = (1 + |\xi|^2)^{1/2}" /> と書きます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号クラス</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (記号クラス)">
                <p><InlineMath math="m \in \mathbb{R}" />、<InlineMath math="0 \le \delta < \rho \le 1" /> とする。<InlineMath math="a \in C^\infty(\mathbb{R}^n \times \mathbb{R}^n)" /> が<b>記号クラス</b> <InlineMath math="S^m_{\rho, \delta}" /> に属するとは、すべての多重指数 <InlineMath math="\alpha, \beta" /> に対して、ある定数 <InlineMath math="C_{\alpha\beta}" /> が存在して、次が成り立つことをいう。</p>
                <BlockMath math="\bigl|\partial_\xi^\alpha\partial_x^\beta a(x, \xi)\bigr| \le C_{\alpha\beta}\,\langle\xi\rangle^{m - \rho|\alpha| + \delta|\beta|}" />
                <p><InlineMath math="S^m_{1, 0}" /> を <InlineMath math="S^m" /> と書く。<InlineMath math="\displaystyle S^{-\infty} = \bigcap_mS^m_{\rho, \delta}" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (標準的な記号)">
                <p><InlineMath math="a(\xi) = \langle\xi\rangle^m" /> は <InlineMath math="S^m" /> に属する。実際、<InlineMath math="\partial_{\xi_j}\langle\xi\rangle^m = m\xi_j\langle\xi\rangle^{m-2}" /> で、1 回の微分ごとに、次数が 1 下がる。<InlineMath math="a(x, \xi) = (2 + \sin x)\langle\xi\rangle^2" />（<InlineMath math="n = 1" />）は <InlineMath math="S^2" /> に属する。<InlineMath math="x" /> に関する微分は、有界な関数にしかならず、次数が上がらないからである。ガウス関数 <InlineMath math="e^{-|\xi|^2}" /> は <InlineMath math="S^{-\infty}" /> に属する。一方、<InlineMath math="e^\xi" /> は、どの <InlineMath math="S^m_{\rho, \delta}" /> にも属さない。</p>
            </ContentBox>

            <p className="leading-relaxed">記号のクラスは、微分や積などの基本演算で閉じていると便利です。次の命題で、これを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (微分係数の多項式と基本演算)">
                <p><InlineMath math="a_\alpha \in C_b^\infty(\mathbb{R}^n)" />（すべての導関数が有界な関数）のとき、<InlineMath math="\displaystyle \sum_{|\alpha| \le m}a_\alpha(x)\xi^\alpha \in S^m" /> である。<InlineMath math="a \in S^{m_1}_{\rho, \delta}" />、<InlineMath math="b \in S^{m_2}_{\rho, \delta}" /> に対し、次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="ab \in S^{m_1 + m_2}_{\rho, \delta}" /> である。</li>
                    <li><InlineMath math="\partial_\xi^\alpha\partial_x^\beta a \in S^{m_1 - \rho|\alpha| + \delta|\beta|}_{\rho, \delta}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>多項式の場合は、<InlineMath math="\partial_\xi^\gamma\xi^\alpha" /> が <InlineMath math="|\xi|^{|\alpha| - |\gamma|}" /> 程度で、<InlineMath math="\partial_x^\beta a_\alpha" /> が有界であることから従う（<InlineMath math="|\xi|^k \le \langle\xi\rangle^k" />）。積は、ライプニッツの法則で、各項の次数が <InlineMath math="m_1 + m_2 - \rho|\alpha| + \delta|\beta|" /> になることから従う。微分に関する主張は、定義から直ちに従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.1-1 の基本演算を、具体的な記号で確かめます。</p>

            <ContentBox type="example" title={<span>Example 5.1-2 (<InlineMath math="\rho < 1" /> の記号)</span>}>
                <p><InlineMath math="n = 1" />、<InlineMath math="0 < \rho < 1" /> として、<InlineMath math="a(\xi) = \langle\xi\rangle^me^{i\langle\xi\rangle^{1-\rho}}" /> とする。<InlineMath math="\partial_\xi e^{i\langle\xi\rangle^{1-\rho}} = i(1 - \rho)\dfrac{\xi}{\langle\xi\rangle^{1+\rho}}e^{i\langle\xi\rangle^{1-\rho}}" /> は、次数が <InlineMath math="-\rho" /> なので、<InlineMath math="a \in S^m_{\rho, 0}" /> である。しかし、<InlineMath math="\partial_\xi a" /> の次数は <InlineMath math="m - \rho" /> で、<InlineMath math="m - 1" /> より大きいので、<InlineMath math="a \notin S^m_{1, 0}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>記号クラス <InlineMath math="S^m_{\rho, \delta}" /> のパラメータ領域。<InlineMath math="0 \le \delta < \rho \le 1" /> の三角形（斜線部）で、<InlineMath math="(\rho, \delta) = (1, 0)" /> が標準的なクラス <InlineMath math="S^m" /> に対応する。対角線 <InlineMath math="\delta = \rho" /> は含まれない。</>}>
                <FigH51 />
            </Figure>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">漸近和</h2>

            <p className="leading-relaxed">次数が下がっていく記号の列から、全体として 1 つの記号を作る操作が、漸近和です。</p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (漸近和)">
                <p><InlineMath math="a_j \in S^{m_j}_{\rho, \delta}" />（<InlineMath math="j = 0, 1, 2, \dots" />）で、<InlineMath math="m_j" /> が単調に減少して <InlineMath math="-\infty" /> に発散するとする。このとき、<InlineMath math="a \in S^{m_0}_{\rho, \delta}" /> で、すべての <InlineMath math="N" /> について <InlineMath math="\displaystyle a - \displaystyle \sum_{j < N}a_j \in S^{m_N}_{\rho, \delta}" /> となるものが存在し、<InlineMath math="S^{-\infty}" /> を除いて一意である。この <InlineMath math="a" /> を、<InlineMath math="\displaystyle a \sim \sum_ja_j" /> と書く。</p>
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。次数が下がる記号の列を、そのまま足しても、和が記号になるとは限りません。そこで、各項に、原点の近くで 0 になる打ち切り関数 <InlineMath math="\chi(\xi/R_j)" /> をかけて、<InlineMath math="\xi" /> が大きいところだけを残し、<InlineMath math="R_j" /> を十分速く大きくして、和を収束させます。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi \in C^\infty(\mathbb{R}^n)" /> を、<InlineMath math="|\xi| \le 1" /> で <InlineMath math="0" />、<InlineMath math="|\xi| \ge 2" /> で <InlineMath math="1" /> とし、<InlineMath math="\displaystyle a = \sum_j\chi(\xi/R_j)a_j" />（<InlineMath math="R_j \nearrow \infty" />）を考える。各 <InlineMath math="j" /> の項について、<InlineMath math="\chi(\xi/R_j)a_j" /> の <InlineMath math="S^{m_j}" /> のセミノルムが <InlineMath math="R_j" /> によらず有界で、<InlineMath math="S^{m_{j-1}}" /> 以下のセミノルムは、<InlineMath math="R_j \to \infty" /> で任意に小さくできる。そこで <InlineMath math="R_j" /> を十分速く増加させて、<InlineMath math="|\alpha| + |\beta| \le j" /> について、<InlineMath math="\bigl|\partial_\xi^\alpha\partial_x^\beta(\chi(\xi/R_j)a_j)\bigr| \le 2^{-j}\langle\xi\rangle^{m_{j-1} - \rho|\alpha| + \delta|\beta|}" /> とできる。すると、和が収束し、<InlineMath math="\displaystyle a - \sum_{j < N}a_j" /> の各項が <InlineMath math="S^{m_N}" /> に属する。一意性は、<InlineMath math="a, a'" /> が同じ漸近展開をもてば、すべての <InlineMath math="N" /> で <InlineMath math="a - a' \in S^{m_N}" /> になることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Proposition 5.1-2（漸近和）の例として、<InlineMath math="\langle\xi\rangle^m" /> を、<InlineMath math="|\xi|" /> のべきの無限和に展開します。</p>

            <ContentBox type="example" title={<span>Example 5.1-3 (<InlineMath math="\langle\xi\rangle^m" /> の漸近展開)</span>}>
                <p><InlineMath math="|\xi| > 1" /> で、二項展開により <InlineMath math="\displaystyle \langle\xi\rangle^m = |\xi|^m(1 + |\xi|^{-2})^{m/2} \sim |\xi|^m\displaystyle \sum_{k \ge 0}\binom{m/2}{k}|\xi|^{-2k}" /> である。<InlineMath math="m = 1" />、<InlineMath math="|\xi| = 10" /> のとき、<InlineMath math="\langle\xi\rangle = \sqrt{101} \approx 10.049876" /> で、展開の第 3 項までの和は <InlineMath math="10\bigl(1 + \tfrac{1}{2}\cdot 10^{-2} - \tfrac{1}{8}\cdot 10^{-4}\bigr) = 10.049875" /> で、一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">記号の次数が下がる方向の列は、漸近的にしか意味をもたない量を、きちんと扱う道具になります。</p>

            <ContentBox type="remark" title="古典記号と展開">
                <p>記号 <InlineMath math="a" /> が<b>古典的</b>であるとは、<InlineMath math="\displaystyle a \sim \sum_ja_j" /> で、各 <InlineMath math="a_j" /> が <InlineMath math="|\xi| \ge 1" /> で <InlineMath math="\xi" /> について <InlineMath math="m - j" /> 次の斉次関数であることをいいます。多項式（微分作用素）、<InlineMath math="\langle\xi\rangle^m" />、楕円型作用素のパラメトリックス（§5.4）は、古典記号です。古典記号の <InlineMath math="a_0" /> を<b>主記号</b>といい、偏微分方程式の解析では、主記号が、解の性質を決めます。<InlineMath math="S^m_{\rho, \delta}" /> は、これらを含むより広い類で、<InlineMath math="\rho < 1" /> の記号は、超局所解析の応用で必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、擬微分作用素の記号を定め、基本的な演算と漸近和を確かめました。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>記号クラス <InlineMath math="S^m_{\rho, \delta}" /> は、<InlineMath math="\xi" /> の微分で次数が <InlineMath math="\rho" /> ずつ下がり、<InlineMath math="x" /> の微分で次数が <InlineMath math="\delta" /> ずつ上がる関数のクラスである（Definition 5.1-1）。</li>
                    <li>変数係数の多項式、<InlineMath math="\langle\xi\rangle^m" /> は <InlineMath math="S^m" /> に属し、積と微分は記号クラスと整合する（Example 5.1-1、Proposition 5.1-1）。</li>
                    <li>次数が下がる記号の列は、漸近和で 1 つの記号にまとめられる（Proposition 5.1-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
