import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TranscendenceBases() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形代数では、どのベクトル空間にも基底があり、基底の個数は取り方によらず一定でした。この個数が次元です。超越拡大でも、同じ役割を果たす集合がとれます。</p>

            <p className="leading-relaxed">違うのは、「残りの元が基底の 1 次結合で書ける」代わりに、「残りの元が基底の生成する体の上で代数的になる」という点です。この節では超越基底の存在と、その濃度が一定であることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超越基底の存在</h2>

            <p className="leading-relaxed">独立な元をできるだけ多く集めていくと、それ以上加えられなくなります。その時点で、残りの元はすべて、集めた元の上で代数的になっています。この状態の集合を基底とよびます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (超越基底)">
                <p><InlineMath math="F" /> 上代数的独立な集合 <InlineMath math="S \subset K" /> で、<InlineMath math="K/F(S)" /> が代数拡大であるものを <InlineMath math="K/F" /> の<b>超越基底（transcendence basis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (超越基底の例)">
                <p>(1) <InlineMath math="F(x_1, \ldots, x_n)" /> では <InlineMath math="\lbrace x_1, \ldots, x_n \rbrace" /> が超越基底である。</p>
                <p className="mt-2">(2) <InlineMath math="F(x)" /> では <InlineMath math="\lbrace x^2 \rbrace" /> も超越基底である。<InlineMath math="x" /> は <InlineMath math="y^2 - x^2 \in F(x^2)[y]" /> の根だからである。超越基底は一意でなく、<InlineMath math="F(S) = K" /> とも限らない。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{C}/\mathbb{R}" /> は代数拡大なので、空集合が超越基底である。</p>
            </ContentBox>

            <p className="leading-relaxed">基底を調べるには、代数性を何段も積み重ねて使います。代数拡大の上の代数拡大が再び代数拡大になる、という事実です。このあと何度も使うので、先に示します。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (代数拡大の推移性)">
                <p><InlineMath math="F \subset E \subset L" /> で、<InlineMath math="E/F" /> と <InlineMath math="L/E" /> が代数拡大ならば、<InlineMath math="L/F" /> は代数拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\beta \in L" /> の <InlineMath math="E" /> 上の最小多項式の係数を <InlineMath math="c_0, \ldots, c_m" /> とし、<InlineMath math="E_0 = F(c_0, \ldots, c_m)" /> とおく。<InlineMath math="c_i" /> は <InlineMath math="F" /> 上代数的なので <InlineMath math="[E_0 : F] < \infty" /> である（3-10 体論I の Corollary 1.3-1）。<InlineMath math="\beta" /> は <InlineMath math="E_0" /> 上代数的なので <InlineMath math="[E_0(\beta) : E_0] < \infty" /> である。連鎖律により <InlineMath math="[E_0(\beta) : F] < \infty" /> となり、<InlineMath math="\beta" /> は <InlineMath math="F" /> 上代数的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">超越基底は、独立な集合の中で極大なものとしてとらえられます。こうとらえると、存在はベクトル空間の基底と同じように、極大元の存在に帰着します。無限個の元が必要な場合にはツォルンの補題を使います。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (超越基底の存在)">
                <p><InlineMath math="S_0 \subset T \subset K" /> で、<InlineMath math="S_0" /> は <InlineMath math="F" /> 上代数的独立、<InlineMath math="K/F(T)" /> は代数拡大とする。このとき、<InlineMath math="S_0 \subset S \subset T" /> を満たす超越基底 <InlineMath math="S" /> が存在する。特に、任意の拡大は超越基底をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S_0" /> を含み <InlineMath math="T" /> に含まれる代数的独立な集合の全体を、包含関係で順序づける。鎖の和集合は、その有限部分集合がどれも鎖のある元に含まれるので、代数的独立である。ツォルンの補題により極大元 <InlineMath math="S" /> がある。</p>
                <p className="mt-2"><InlineMath math="t \in T \setminus S" /> が <InlineMath math="F(S)" /> 上超越的なら、Proposition 1.1-2 により <InlineMath math="S \cup \lbrace t \rbrace" /> も独立となり、極大性に反する。よって <InlineMath math="T" /> の各元は <InlineMath math="F(S)" /> 上代数的で、<InlineMath math="F(S \cup T)/F(S)" /> は代数拡大である。<InlineMath math="K" /> は <InlineMath math="F(T)" /> 上、したがって <InlineMath math="F(S \cup T)" /> 上代数的なので、Lemma 1.2-1 により <InlineMath math="K/F(S)" /> は代数拡大である。</p>
                <p className="mt-2">後半は <InlineMath math="S_0" /> を空集合、<InlineMath math="T = K" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の形にしておくと、基底を都合のよい集合の中から選べます。独立な集合を含み、生成する集合に含まれる基底がとれるのです。具体例では、超越基底でない生成元が残りの代数的な部分を作ります。</p>

            <ContentBox type="example" title="Example 1.2-2 (平方根を含む体の超越基底)">
                <p><InlineMath math="K = \mathbb{Q}(s, t, r)" />、<InlineMath math="r^2 = s^2 + t^2" /> とする。<InlineMath math="K" /> は <InlineMath math="T = \lbrace s, t, r \rbrace" /> で生成される。<InlineMath math="S = \lbrace s, t \rbrace" /> は独立で、<InlineMath math="r" /> は <InlineMath math="\mathbb{Q}(s, t)" /> 上 <InlineMath math="y^2 - s^2 - t^2" /> の根なので、<InlineMath math="S" /> は超越基底である。<InlineMath math="s^2 + t^2" /> は <InlineMath math="\mathbb{Q}(s, t)" /> の平方でないので <InlineMath math="[K : \mathbb{Q}(S)] = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超越基底の濃度</h2>

            <p className="leading-relaxed">次に、基底の個数が取り方によらないことを示します。線形代数と同じように、一方の基底の元を、もう一方の基底の元で 1 つずつ入れ替えていきます。入れ替えが可能であることを保証するのが交換補題です。</p>

            <ContentBox type="lemma" title="Lemma 1.2-2 (交換補題)">
                <p><InlineMath math="E \subset K" /> を部分体、<InlineMath math="\alpha, \beta \in K" /> とする。<InlineMath math="\beta" /> が <InlineMath math="E(\alpha)" /> 上代数的で <InlineMath math="E" /> 上超越的ならば、<InlineMath math="\alpha" /> は <InlineMath math="E(\beta)" /> 上代数的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha" /> が <InlineMath math="E" /> 上代数的なら、Lemma 1.2-1 により <InlineMath math="\beta" /> も <InlineMath math="E" /> 上代数的になって仮定に反する。よって <InlineMath math="\alpha" /> は <InlineMath math="E" /> 上超越的である。</p>
                <p className="mt-2"><InlineMath math="\beta" /> は <InlineMath math="E(\alpha)" /> 上代数的なので、分母を払うと、<InlineMath math="P(z, y) \in E[z, y]" /> で、<InlineMath math="P(\alpha, y)" /> が <InlineMath math="y" /> の多項式として <InlineMath math="0" /> でなく、<InlineMath math="P(\alpha, \beta) = 0" /> となるものがある。<InlineMath math="\displaystyle P(z, y) = \sum_i c_i(y) z^i" /> と書く。<InlineMath math="\beta" /> は超越的なので、<InlineMath math="c_i \neq 0" /> なら <InlineMath math="c_i(\beta) \neq 0" /> である。したがって <InlineMath math="P(z, \beta)" /> は <InlineMath math="E(\beta)[z]" /> の <InlineMath math="0" /> でない多項式で、<InlineMath math="\alpha" /> を根にもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限個の場合は交換を繰り返せば済みます。基底が無限集合の場合には、この方法が使えないので、濃度の計算で比べます。そのために集合論の事実を 1 つ準備します。</p>

            <ContentBox type="lemma" title="Lemma 1.2-3 (無限集合の可算倍)">
                <p><InlineMath math="A" /> を無限集合とすると、<InlineMath math="A \times \mathbb{N}" /> と <InlineMath math="A" /> の濃度は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>互いに交わらない <InlineMath math="A" /> の可算無限部分集合からなる族の全体を包含で順序づけると、ツォルンの補題により極大な族 <InlineMath math="\mathcal{B}" /> がある。残り <InlineMath math="\displaystyle R = A \setminus \bigcup \mathcal{B}" /> が無限集合なら、整列定理により <InlineMath math="R" /> は可算無限部分集合を含み、極大性に反する。よって <InlineMath math="R" /> は有限である。<InlineMath math="A" /> は無限なので <InlineMath math="\mathcal{B}" /> は空でなく、<InlineMath math="R" /> を <InlineMath math="\mathcal{B}" /> の 1 つの元に合わせれば、<InlineMath math="A" /> は可算無限集合の非交和になる。</p>
                <p className="mt-2">したがって <InlineMath math="A" /> は <InlineMath math="\mathcal{B} \times \mathbb{N}" /> と対等である。<InlineMath math="\mathbb{N} \times \mathbb{N}" /> は可算なので、<InlineMath math="A \times \mathbb{N}" /> は <InlineMath math="\mathcal{B} \times \mathbb{N} \times \mathbb{N}" />、さらに <InlineMath math="\mathcal{B} \times \mathbb{N}" /> と対等であり、<InlineMath math="A" /> と対等である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">準備が整いました。有限の場合は交換補題で、無限の場合は濃度の計算で、2 つの超越基底の大きさが一致することを示します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (超越基底の濃度の不変性)">
                <p><InlineMath math="S, T" /> がともに <InlineMath math="K/F" /> の超越基底ならば、<InlineMath math="S" /> と <InlineMath math="T" /> の濃度は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="K/F(a_1, \ldots, a_m)" /> が代数拡大で <InlineMath math="b_1, \ldots, b_n" /> が独立なら <InlineMath math="n \leq m" /> であることを示す。<InlineMath math="k < n" /> として、<InlineMath math="a" /> の番号をつけ替えれば <InlineMath math="K" /> が <InlineMath math="F(b_1, \ldots, b_k, a_{k+1}, \ldots, a_m)" /> 上代数的であるとする（<InlineMath math="k = 0" /> は仮定）。<InlineMath math="b_{k+1}" /> はこの体の上で代数的だから、<InlineMath math="\lbrace a_{k+1}, \ldots, a_m \rbrace" /> の部分集合 <InlineMath math="A" /> で、<InlineMath math="b_{k+1}" /> が <InlineMath math="F(b_1, \ldots, b_k, A)" /> 上代数的となる極小なものがある。<InlineMath math="b" /> の独立性から <InlineMath math="A" /> は空でない。<InlineMath math="\alpha \in A" /> をとり、<InlineMath math="E = F(b_1, \ldots, b_k, A \setminus \lbrace \alpha \rbrace)" /> とおくと、Lemma 1.2-2 により <InlineMath math="\alpha" /> は <InlineMath math="E(b_{k+1})" /> 上代数的である。<InlineMath math="\alpha = a_{k+1}" /> と番号をつければ、Lemma 1.2-1 により <InlineMath math="K" /> は <InlineMath math="F(b_1, \ldots, b_{k+1}, a_{k+2}, \ldots, a_m)" /> 上代数的である。</p>
                <p className="mt-2">もし <InlineMath math="n > m" /> なら、<InlineMath math="K" /> は <InlineMath math="F(b_1, \ldots, b_m)" /> 上代数的となり、<InlineMath math="b_{m+1}" /> の独立性に反する。よって <InlineMath math="n \leq m" /> である。</p>
                <p className="mt-2">これより、<InlineMath math="S" /> と <InlineMath math="T" /> の一方が有限なら他方も有限で、元の個数は等しい。</p>
                <p className="mt-2">次に <InlineMath math="S, T" /> がともに無限とする。各 <InlineMath math="t \in T" /> は、ある有限集合 <InlineMath math="S_t \subset S" /> について <InlineMath math="F(S_t)" /> 上代数的である。<InlineMath math="s \in S" /> がどの <InlineMath math="S_t" /> にも属さないとすると、<InlineMath math="T" /> のすべての元、したがって <InlineMath math="K" /> のすべての元が <InlineMath math="F(S \setminus \lbrace s \rbrace)" /> 上代数的となり、<InlineMath math="s" /> も代数的になって独立性に反する。よって <InlineMath math="\displaystyle S = \bigcup_{t \in T} S_t" /> である。これは <InlineMath math="S" /> の濃度が <InlineMath math="T \times \mathbb{N}" /> の濃度以下であることを意味し、Lemma 1.2-3 により <InlineMath math="T" /> の濃度以下である。<InlineMath math="S" /> と <InlineMath math="T" /> を入れ替えた不等式とベルンシュタインの定理から、濃度は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">超越基底の取り方はさまざまでも、個数は変わりません。同じ体に対して、見た目のまったく違う基底を比べてみます。</p>

            <ContentBox type="example" title="Example 1.2-3 (2 つの超越基底)">
                <p><InlineMath math="K = F(x, y)" /> とし、<InlineMath math="u = x + y" />、<InlineMath math="v = xy" /> とおく。<InlineMath math="x, y" /> は <InlineMath math="z^2 - uz + v = 0" /> の根なので、<InlineMath math="K" /> は <InlineMath math="F(u, v)" /> 上代数的である。<InlineMath math="\lbrace u, v \rbrace" /> の中から超越基底が選べ（Theorem 1.2-1）、その個数は 2（Theorem 1.2-2）なので、<InlineMath math="\lbrace u, v \rbrace" /> 自体が超越基底である。特に基本対称式 <InlineMath math="u, v" /> は代数的独立である。</p>
            </ContentBox>

            <p className="leading-relaxed">この「個数が決まっているから、生成する側の 2 元は自動的に独立になる」という論法は便利です。独立性を直接確かめなくても、次元の数え上げで結論できます。背後にある共通の仕組みに触れておきます。</p>

            <ContentBox type="remark" title="マトロイドという共通の構造">
                <p>証明で使ったのは、推移性（Lemma 1.2-1）と交換性（Lemma 1.2-2）だけです。ベクトル空間の基底の個数が一定であることも、同じ 2 つの性質から導けます。このような「独立性」を抽象化した構造は、マトロイドとよばれます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、超越基底が存在し、その濃度が拡大だけで定まることを示しました。次の節では、この濃度を超越次数と名付けて、計算の規則を調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>独立な集合 <InlineMath math="S" /> で <InlineMath math="K/F(S)" /> が代数拡大となるものが超越基底である。</li>
                    <li>独立な集合は超越基底に拡張できる。</li>
                    <li>超越基底の濃度は、基底の取り方によらない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
