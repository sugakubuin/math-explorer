import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HilbertBasisTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ネーター性が重要なのは、多項式環を作る操作で保たれるからです。これがヒルベルトの基底定理です。そのため、実際に現れる多くの環がネーター環になります。</p>

            <p className="leading-relaxed">この節では、定理を加群の形に広げ、不変式への応用と、形式的べき級数環の場合を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環のネーター性と応用</h2>

            <p className="leading-relaxed"><InlineMath math="A" /> がネーター環なら <InlineMath math="A[x]" /> もネーター環です（3-9 環論 の Theorem 9.3-1）。証明は、多項式の最高次の係数に注目するものでした。</p>

            <p className="leading-relaxed">同じ議論は加群に対しても通用します。<InlineMath math="A" /> 加群 <InlineMath math="M" /> に対して、<InlineMath math="M" /> の元を係数とする多項式の全体 <InlineMath math="M[x]" /> は、自然に <InlineMath math="A[x]" /> 加群になります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (基底定理の加群版)">
                <p><InlineMath math="M" /> がネーター <InlineMath math="A" /> 加群ならば、<InlineMath math="M[x]" /> はネーター <InlineMath math="A[x]" /> 加群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \subset M[x]" /> を部分加群とし、<InlineMath math="N" /> の元の最高次係数と <InlineMath math="0" /> の全体を <InlineMath math="L_n" />（次数 <InlineMath math="n" /> の元に対するもの）とする。<InlineMath math="x" /> を掛けると <InlineMath math="L_n \subset L_{n+1}" /> なので、昇鎖はある <InlineMath math="d" /> で停止する。</p>
                <p className="mt-2"><InlineMath math="n \leq d" /> について <InlineMath math="L_n" /> の有限個の生成元を選び、それを最高次係数にもつ <InlineMath math="n" /> 次の元を <InlineMath math="N" /> からとる。これら有限個の元で生成される部分加群を <InlineMath math="N'" /> とする。<InlineMath math="f \in N" /> の次数が <InlineMath math="n" /> なら、<InlineMath math="m = \min(n, d)" /> の生成元に <InlineMath math="x^{n - m}" /> と <InlineMath math="A" /> の元を掛けて加えると、<InlineMath math="f" /> の最高次の項が打ち消せる。次数に関する帰納法により <InlineMath math="f \in N'" /> である。よって <InlineMath math="N = N'" /> は有限生成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">多項式環の剰余環として得られる環は、幾何学や整数論で最もよく現れます。これをまとめて扱うために、用語を用意します。環として有限個の元で生成されることと、加群として有限個の元で生成されることを区別するのが大切です。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (有限生成代数と有限代数)">
                <p>環準同型 <InlineMath math="A \to B" /> を指定した環 <InlineMath math="B" /> を <InlineMath math="A" /> <b>代数（A-algebra）</b>という。<InlineMath math="B = A[b_1, \ldots, b_n]" /> となる有限個の元があるとき、<InlineMath math="B" /> は<b>有限生成</b> <InlineMath math="A" /> 代数（有限型）であるという。<InlineMath math="B" /> が <InlineMath math="A" /> 加群として有限生成であるとき、<InlineMath math="B" /> は <InlineMath math="A" /> 上<b>有限（finite）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (2 つの有限性の違い)">
                <p><InlineMath math="\mathbb{Z}[x]" /> は有限生成 <InlineMath math="\mathbb{Z}" /> 代数だが、<InlineMath math="\mathbb{Z}" /> 加群としては有限生成でない。ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> は <InlineMath math="1, i" /> で生成されるので、<InlineMath math="\mathbb{Z}" /> 上有限である。</p>
            </ContentBox>

            <p className="leading-relaxed">有限生成代数 <InlineMath math="B = A[b_1, \ldots, b_n]" /> は多項式環の剰余環なので、<InlineMath math="A" /> がネーター環なら <InlineMath math="B" /> もネーター環です（3-9 環論 の Corollary 9.3-1）。</p>

            <p className="leading-relaxed">では、有限生成代数の部分代数はどうでしょうか。部分環はネーター性を受け継がないので、一般には有限生成とは限りません。しかし、次の条件があれば大丈夫です。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (アルティン・テイトの補題)">
                <p><InlineMath math="A \subset B \subset C" /> を環の拡大とし、<InlineMath math="A" /> はネーター環、<InlineMath math="C" /> は有限生成 <InlineMath math="A" /> 代数で <InlineMath math="B" /> 上有限とする。このとき <InlineMath math="B" /> は有限生成 <InlineMath math="A" /> 代数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C = A[x_1, \ldots, x_m]" />、<InlineMath math="\displaystyle C = \sum_j B y_j" /> とする。次のように書ける係数 <InlineMath math="b" /> がとれる。</p>
                <BlockMath math="x_i = \sum_j b_{ij} y_j, \quad y_i y_j = \sum_k b_{ijk} y_k" />
                <p className="mt-2"><InlineMath math="B_0 = A[b_{ij}, b_{ijk}]" /> はネーター環で、この関係式から <InlineMath math="\displaystyle C = B_0 + \sum_j B_0 y_j" /> である。よって <InlineMath math="C" /> は <InlineMath math="B_0" /> 上有限である。<InlineMath math="B" /> はその部分加群なので <InlineMath math="B_0" /> 上有限である。したがって <InlineMath math="B" /> は <InlineMath math="A" /> 上有限生成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、不変式の環の有限生成性が従います。多項式の中で、変数の入れ替えなどの対称性で変わらないものを集めるという、古くからの問題です。</p>

            <p className="leading-relaxed">群 <InlineMath math="G" /> が環 <InlineMath math="C" /> に自己同型として作用するとき、すべての <InlineMath math="g \in G" /> で動かない元の全体を <InlineMath math="C^G" /> と書きます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-3 (ネーターの有限性定理)">
                <p><InlineMath math="k" /> を体、<InlineMath math="C" /> を有限生成 <InlineMath math="k" /> 代数とし、有限群 <InlineMath math="G" /> が <InlineMath math="k" /> 代数の自己同型として <InlineMath math="C" /> に作用するとする。このとき <InlineMath math="C^G" /> は有限生成 <InlineMath math="k" /> 代数で、<InlineMath math="C" /> は <InlineMath math="C^G" /> 上有限である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c \in C" /> は、次の多項式の根である。</p>
                <BlockMath math="P_c(X) = \prod_{g \in G} (X - g c)" />
                <p className="mt-2"><InlineMath math="G" /> の元は因子を入れ替えるだけなので、<InlineMath math="P_c" /> の係数は <InlineMath math="C^G" /> に入り、<InlineMath math="P_c" /> はモニックである。<InlineMath math="C = k[c_1, \ldots, c_m]" /> とする。各 <InlineMath math="c_i" /> の高い冪は <InlineMath math="P_{c_i}" /> の関係式で下げられるので、<InlineMath math="C" /> は有限個の単項式で <InlineMath math="C^G" /> 上生成される。よって <InlineMath math="C" /> は <InlineMath math="C^G" /> 上有限である。Theorem 1.2-2 を <InlineMath math="k \subset C^G \subset C" /> に適用すれば、<InlineMath math="C^G" /> は有限生成である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は有限個の生成元があることを保証しますが、それを具体的に教えてはくれません。小さな例で、生成元と関係式を見てみます。</p>

            <ContentBox type="example" title="Example 1.2-2 (符号を変える作用の不変式)">
                <p><InlineMath math="k" /> の標数は <InlineMath math="2" /> でないとし、<InlineMath math="k[x, y]" /> に <InlineMath math="(x, y) \mapsto (-x, -y)" /> で位数 <InlineMath math="2" /> の群を作用させる。不変式は偶数次の単項式の一次結合なので、次が成り立つ。</p>
                <BlockMath math="k[x, y]^G = k[x^2, x y, y^2]" />
                <p className="mt-2">3 つの生成元の間には <InlineMath math="(x y)^2 = x^2 \cdot y^2" /> という関係がある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">形式的べき級数環</h2>

            <p className="leading-relaxed">次はべき級数環です。多項式の次数を無限に伸ばすと、形式的べき級数になります。解析学と違って収束は考えず、係数の列として、和と積を計算します。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (形式的べき級数環)">
                <p><InlineMath math="A" /> の元 <InlineMath math="a_0, a_1, \ldots" /> を使った形式的な和 <InlineMath math="\displaystyle \sum_{n \geq 0} a_n x^n" /> の全体に、多項式と同じ規則で和と積を定めた環を<b>形式的べき級数環（formal power series ring）</b>といい、<InlineMath math="A[[x]]" /> と書く。多変数の場合は <InlineMath math="A[[x_1, \ldots, x_n]] = A[[x_1, \ldots, x_{n-1}]][[x_n]]" /> と定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (べき級数の逆元)">
                <p><InlineMath math="A[[x]]" /> では <InlineMath math="(1 - x)(1 + x + x^2 + \cdots) = 1" /> なので、<InlineMath math="1 - x" /> は単元である。一般に定数項 <InlineMath math="a_0" /> が <InlineMath math="A" /> の単元なら、逆元の係数は低い次数から順に解けるので、べき級数は単元である。</p>
            </ContentBox>

            <p className="leading-relaxed">べき級数には次数の一番高い項がないので、基底定理の証明がそのままは使えません。次数の一番低い項に注目する必要があります。ここではコーエンの定理が役立ちます。素イデアルだけを調べればよいからです。</p>

            <ContentBox type="theorem" title="Theorem 1.2-4 (べき級数環のネーター性)">
                <p><InlineMath math="A" /> がネーター環ならば、<InlineMath math="A[[x]]" /> もネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コーエンの定理（Theorem 1.1-3）により、素イデアル <InlineMath math="\mathfrak{P} \subset A[[x]]" /> が有限生成であることを示せばよい。<InlineMath math="\mathfrak{P}" /> の元の定数項の全体は <InlineMath math="A" /> のイデアルなので、有限個の元 <InlineMath math="a_1, \ldots, a_r" /> で生成される。</p>
                <p className="mt-2"><InlineMath math="x \in \mathfrak{P}" /> の場合は、<InlineMath math="\mathfrak{P} = (a_1, \ldots, a_r, x)" /> である。</p>
                <p className="mt-2"><InlineMath math="x \notin \mathfrak{P}" /> の場合は、定数項が <InlineMath math="a_i" /> の <InlineMath math="f_i \in \mathfrak{P}" /> をとる。<InlineMath math="g \in \mathfrak{P}" /> の定数項を <InlineMath math="\displaystyle \sum b_{i0} a_i" /> と書くと <InlineMath math="\displaystyle g - \sum b_{i0} f_i = x g_1" /> となる。<InlineMath math="\mathfrak{P}" /> は素イデアルで <InlineMath math="x \notin \mathfrak{P}" /> なので <InlineMath math="g_1 \in \mathfrak{P}" /> である。これを繰り返すと <InlineMath math="\displaystyle g = \sum_i h_i f_i" />、<InlineMath math="\displaystyle h_i = \sum_n b_{in} x^n" /> を得る。よって <InlineMath math="\mathfrak{P} = (f_1, \ldots, f_r)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を繰り返し使えば、変数が何個でも同じ結論になります。特に、体 <InlineMath math="k" /> 上の <InlineMath math="k[[x_1, \ldots, x_n]]" /> や <InlineMath math="\mathbb{Z}[[x]]" /> はネーター環です。1 変数の場合は、イデアルがすべて書き下せます。</p>

            <ContentBox type="example" title="Example 1.2-4 (1 変数べき級数環のイデアル)">
                <p>体 <InlineMath math="k" /> 上の <InlineMath math="k[[x]]" /> では、<InlineMath math="0" /> でない元は <InlineMath math="x^m u" />（<InlineMath math="u" /> は単元）と一意に書ける。よって <InlineMath math="0" /> でないイデアルは <InlineMath math="(x^m)" /> の形だけで、昇鎖条件は直接にも確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">べき級数環は、第7章で完備化の例として再び現れます。この節の前半の不変式の話の歴史にも触れておきます。</p>

            <ContentBox type="remark" title="不変式論との関係">
                <p>基底定理は、もともとヒルベルトが不変式の有限生成性を示すために証明したものです。生成元を具体的に計算せずに存在だけを示す方法は、当時の数学者を驚かせました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、多項式環とべき級数環のネーター性を確かめました。次の節では、昇鎖条件の向きを逆にした条件を調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="M" /> がネーター加群なら <InlineMath math="M[x]" /> もネーター加群である。</li>
                    <li>有限生成代数がその中間の環上有限なら、中間の環も有限生成である。</li>
                    <li>有限群の作用の不変式環は有限生成である。</li>
                    <li><InlineMath math="A" /> がネーター環なら <InlineMath math="A[[x]]" /> もネーター環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
