import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BrauerGroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                中心的単純環 <InlineMath math="A \cong M_n(D)" /> の本質的な部分は斜体 <InlineMath math="D" /> です。この節では、<InlineMath math="D" /> が同じ中心的単純環を同一視し、その同値類全体がテンソル積によって群をなすこと（ブラウアー群）を示します。さらに、代数閉体と有限体ではブラウアー群が自明であり、<InlineMath math="\mathbb{R}" /> のブラウアー群が位数 2 の群であることを確かめます。<InlineMath math="k" /> は体とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同値関係と群構造</h2>

            <p className="leading-relaxed">
                2 つの多元環から、基底の積を基底とする多元環を作ります。
            </p>

            <ContentBox type="definition" title="Definition 12.4-1 (多元環のテンソル積)">
                <p><InlineMath math="A, B" /> を有限次元の <InlineMath math="k" />-多元環とし、<InlineMath math="(a_p)" />、<InlineMath math="(b_q)" /> をそれぞれの基底とする。記号 <InlineMath math="a_p \otimes b_q" /> を基底とする <InlineMath math="k" />-ベクトル空間を <InlineMath math="A \otimes_k B" /> とし、<InlineMath math="\displaystyle a = \sum_p \alpha_p a_p" />、<InlineMath math="\displaystyle b = \sum_q \beta_q b_q" /> に対して <InlineMath math="\displaystyle a \otimes b = \sum_{p, q} \alpha_p \beta_q \, a_p \otimes b_q" /> とおく。積を</p>
                <BlockMath math="(a \otimes b)(a' \otimes b') = aa' \otimes bb'" />
                <p>を満たすように双線形に定めたものを、<InlineMath math="A" /> と <InlineMath math="B" /> の<b>テンソル積</b>（tensor product）という。<InlineMath math="\dim_k (A \otimes_k B) = \dim_k A \cdot \dim_k B" /> であり、この多元環は基底の取り方によらず同型を除いて定まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-1 (テンソル積の計算)">
                <p>(1) <InlineMath math="M_m(k) \otimes_k M_n(k) \cong M_{mn}(k)" /> である。行列単位について <InlineMath math="E_{ij} \otimes E_{kl}" /> を、行の添字 <InlineMath math="(i, k)" />、列の添字 <InlineMath math="(j, l)" /> の行列単位 <InlineMath math="E_{(i,k),(j,l)}" /> に送ると、基底が基底に写り、</p>
                <BlockMath math="\begin{aligned} &(E_{ij} \otimes E_{kl})(E_{j'm} \otimes E_{l'r}) \\ &= \delta_{jj'}\delta_{ll'} \, E_{im} \otimes E_{kr} \end{aligned}" />
                <p>が <InlineMath math="E_{(i,k),(j,l)} E_{(j',l'),(m,r)} = \delta_{(j,l),(j',l')} E_{(i,k),(m,r)}" /> に対応するので、多元環の同型である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}" /> である。<InlineMath math="z \otimes (\alpha + \beta i) \mapsto z(\alpha + \beta x)" /> は、基底 <InlineMath math="1 \otimes 1, i \otimes 1, 1 \otimes i, i \otimes i" /> を <InlineMath math="\mathbb{C}[x]/(x^2 + 1)" /> の <InlineMath math="\mathbb{R}" />-基底 <InlineMath math="1, i, x, ix" /> に送り、<InlineMath math="i^2 = x^2 = -1" /> から積を保つ。中国剰余定理より</p>
                <BlockMath math="\mathbb{C}[x]/(x^2 + 1) \cong \mathbb{C}[x]/(x - i) \times \mathbb{C}[x]/(x + i) \cong \mathbb{C} \times \mathbb{C}" />
                <p>である。体どうしのテンソル積が体にならない例である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="A \otimes_k M_n(k)" /> は、<InlineMath math="A" /> の元を成分とする行列環 <InlineMath math="M_n(A)" /> と同型です（<InlineMath math="a \otimes E_{ij}" /> を <InlineMath math="(i, j)" /> 成分が <InlineMath math="a" /> の行列に送ります）。行列環をとる違いを無視する同値関係を定めます。
            </p>

            <ContentBox type="definition" title="Definition 12.4-2 (ブラウアー同値とブラウアー群)">
                <p><InlineMath math="k" /> 上の中心的単純環 <InlineMath math="A, B" /> について、正の整数 <InlineMath math="m, n" /> で <InlineMath math="M_m(A) \cong M_n(B)" /> となるものがあるとき、<InlineMath math="A" /> と <InlineMath math="B" /> は<b>ブラウアー同値</b>であるといい <InlineMath math="A \sim B" /> と書く。この同値類 <InlineMath math="[A]" /> 全体の集合を <InlineMath math="\mathrm{Br}(k)" /> と書き、<InlineMath math="k" /> の<b>ブラウアー群</b>（Brauer group）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 12.4-2 (ブラウアー同値の例)">
                <p>(1) <InlineMath math="M_1(M_n(k)) = M_n(k) = M_n(k)" /> なので <InlineMath math="M_n(k) \sim k" /> である。すなわち行列環はすべて <InlineMath math="k" /> と同じクラスに属する。</p>
                <p className="mt-2">(2) <InlineMath math="M_1(M_2(\mathbb{H})) = M_2(\mathbb{H})" /> なので <InlineMath math="M_2(\mathbb{H}) \sim \mathbb{H}" /> である。一方、<InlineMath math="M_m(\mathbb{H})" /> と <InlineMath math="M_n(\mathbb{R})" /> は、アルティン＝ウェダーバーン分解の斜体の一意性（§12.2 の備考）より同型にならないので、<InlineMath math="\mathbb{H} \not\sim \mathbb{R}" /> である。一般に、Proposition 12.3-2 の表示 <InlineMath math="A \cong M_n(D)" /> について <InlineMath math="A \sim D" /> であり、ブラウアー同値類は中心的斜体 <InlineMath math="D" /> の同型類と 1 対 1 に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                テンソル積によって、<InlineMath math="\mathrm{Br}(k)" /> に群構造が入ります。逆元を与えるのは反転環です。
            </p>

            <ContentBox type="theorem" title="Theorem 12.4-1 (ブラウアー群の群構造)">
                <p><InlineMath math="[A][B] = [A \otimes_k B]" /> によって <InlineMath math="\mathrm{Br}(k)" /> はアーベル群になる。単位元は <InlineMath math="[k]" /> であり、<InlineMath math="[A]" /> の逆元は <InlineMath math="[A^{\mathrm{op}}]" /> である。逆元については、<InlineMath math="d = \dim_k A" /> として</p>
                <BlockMath math="A \otimes_k A^{\mathrm{op}} \cong \mathrm{End}_k(A) \cong M_d(k)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（前半は概略）中心的単純環どうしのテンソル積が再び中心的単純環であることは、中心と両側イデアルを基底の展開で調べることで示される。テンソル積は同型を除いて結合的・可換で、<InlineMath math="k \otimes_k A \cong A" /> であり、Example 12.4-1 (1) と合わせて</p>
                <BlockMath math="M_m(A) \otimes_k M_n(B) \cong M_{mn}(A \otimes_k B)" />
                <p>となるので、積は同値類の代表のとり方によらない。以上で <InlineMath math="\mathrm{Br}(k)" /> は単位元 <InlineMath math="[k]" /> をもつ可換なモノイドになる。</p>
                <p className="mt-2">逆元（詳細）：<InlineMath math="A^{\mathrm{op}}" /> は <InlineMath math="A" /> と同じ両側イデアルと中心をもつので中心的単純環である。<InlineMath math="\varphi : A \otimes_k A^{\mathrm{op}} \to \mathrm{End}_k(A)" /> を <InlineMath math="\varphi(a \otimes b)(x) = axb" /> で定める。<InlineMath math="A^{\mathrm{op}}" /> での積 <InlineMath math="b * b' = b'b" /> に注意すると</p>
                <BlockMath math="\begin{aligned} \varphi((a \otimes b)(a' \otimes b'))(x) &= aa' \, x \, b'b \\ &= \varphi(a \otimes b)(\varphi(a' \otimes b')(x)) \end{aligned}" />
                <p>なので <InlineMath math="\varphi" /> は多元環の準同型である。前半より <InlineMath math="A \otimes_k A^{\mathrm{op}}" /> は単純環で、<InlineMath math="\ker\varphi" /> は両側イデアル、<InlineMath math="\varphi(1 \otimes 1) = \mathrm{id} \neq 0" /> なので <InlineMath math="\ker\varphi = 0" /> である。両辺の次元はともに <InlineMath math="d^2" /> なので <InlineMath math="\varphi" /> は同型であり、<InlineMath math="\mathrm{End}_k(A) \cong M_d(k)" /> と合わせて <InlineMath math="[A][A^{\mathrm{op}}] = [k]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">計算例</h2>

            <p className="leading-relaxed">
                まず代数閉体の場合です。中心的斜体がそもそも <InlineMath math="k" /> しかないことを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 12.4-1 (代数閉体のブラウアー群)">
                <p><InlineMath math="k" /> が代数閉体ならば、<InlineMath math="k" /> 上の有限次元の斜体 <InlineMath math="D" />（<InlineMath math="k \subset Z(D)" />）は <InlineMath math="k" /> に限る。したがって <InlineMath math="\mathrm{Br}(k) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d \in D" /> とする。<InlineMath math="k" /> は中心に含まれるので、<InlineMath math="d" /> の多項式全体 <InlineMath math="k[d]" /> は <InlineMath math="D" /> の可換な部分環で、有限次元の整域である。<InlineMath math="0" /> でない <InlineMath math="y \in k[d]" /> について <InlineMath math="z \mapsto yz" /> は <InlineMath math="k[d]" /> の単射線形写像なので全射でもあり、<InlineMath math="y" /> は <InlineMath math="k[d]" /> に逆元をもつ。よって <InlineMath math="k[d]" /> は <InlineMath math="k" /> の有限次拡大体である。<InlineMath math="1, d, d^2, \ldots" /> は一次従属なので <InlineMath math="d" /> はある <InlineMath math="0" /> でない多項式の根であり、<InlineMath math="k" /> は代数閉体なのでその多項式は 1 次式の積に分解し、体 <InlineMath math="k[d]" /> の中で <InlineMath math="d" /> はある 1 次因子 <InlineMath math="d - \lambda" />（<InlineMath math="\lambda \in k" />）の根となる。すなわち <InlineMath math="d = \lambda \in k" /> である。よって <InlineMath math="D = k" /> であり、Example 12.4-2 より <InlineMath math="\mathrm{Br}(k)" /> は <InlineMath math="[k]" /> だけからなる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限体についても、ブラウアー群は自明です。これは、有限の斜体が自動的に可換になるという驚くべき定理から従います。
            </p>

            <ContentBox type="theorem" title="Theorem 12.4-2 (ウェダーバーンの小定理)">
                <p>有限の斜体は可換であり、したがって有限体である。特に有限体 <InlineMath math="\mathbb{F}_q" /> について <InlineMath math="\mathrm{Br}(\mathbb{F}_q) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を有限の斜体、<InlineMath math="Z" /> をその中心とする。<InlineMath math="Z" /> は可換な斜体、すなわち体で、<InlineMath math="|Z| = q \geq 2" /> とする。<InlineMath math="D" /> は <InlineMath math="Z" />-ベクトル空間なので <InlineMath math="|D| = q^n" />（<InlineMath math="n = \dim_Z D" />）である。<InlineMath math="n = 1" /> を示せばよい。</p>
                <p className="mt-2"><InlineMath math="x \in D" /> について <InlineMath math="C(x) = \{y \in D \mid xy = yx\}" /> は <InlineMath math="Z" /> を含む斜体で、<InlineMath math="|C(x)| = q^{m}" /> とする。<InlineMath math="D" /> は <InlineMath math="C(x)" /> 上の（左）ベクトル空間なので、その次元を <InlineMath math="t" /> とすると <InlineMath math="q^n = q^{mt}" />、すなわち <InlineMath math="m \mid n" /> である。<InlineMath math="x \notin Z" /> なら <InlineMath math="m < n" /> である。乗法群 <InlineMath math="D^\times" /> の類等式（2-8 群論I）は、中心に属さない共役類の代表元 <InlineMath math="x_1, \ldots, x_s" /> によって</p>
                <BlockMath math="q^n - 1 = (q - 1) + \sum_{r=1}^{s} \frac{q^n - 1}{q^{m_r} - 1}" />
                <p>となる。ここで <InlineMath math="|C(x_r)^\times| = q^{m_r} - 1" />、<InlineMath math="m_r \mid n" />、<InlineMath math="m_r < n" /> である。</p>
                <p className="mt-2">1 の原始 <InlineMath math="e" /> 乗根全体を <InlineMath math="\zeta" /> とする多項式 <InlineMath math="\Phi_e(x) = \prod (x - \zeta)" /> を<b>円分多項式</b>という。<InlineMath math="\displaystyle x^n - 1 = \prod_{e \mid n} \Phi_e(x)" /> であり、<InlineMath math="e" /> についての帰納法とモニックな多項式での割り算から <InlineMath math="\Phi_e \in \mathbb{Z}[x]" /> である。<InlineMath math="m \mid n" />、<InlineMath math="m < n" /> なら <InlineMath math="\displaystyle x^m - 1 = \prod_{e \mid m} \Phi_e" /> は <InlineMath math="\Phi_n" /> を含まないので、<InlineMath math="(x^n - 1)/(x^m - 1)" /> は <InlineMath math="\Phi_n" /> で割り切れる <InlineMath math="\mathbb{Z}[x]" /> の元である。<InlineMath math="x = q" /> を代入すると、整数 <InlineMath math="\Phi_n(q)" /> は <InlineMath math="q^n - 1" /> と各 <InlineMath math="(q^n - 1)/(q^{m_r} - 1)" /> を割り切るので、類等式より <InlineMath math="\Phi_n(q) \mid q - 1" /> である。</p>
                <p className="mt-2">一方 <InlineMath math="n > 1" /> なら、原始 <InlineMath math="n" /> 乗根 <InlineMath math="\zeta \neq 1" /> は単位円周上にあるので <InlineMath math="|q - \zeta| > q - 1" /> であり、</p>
                <BlockMath math="|\Phi_n(q)| = \prod_{\zeta} |q - \zeta| > q - 1 \geq 1" />
                <p>となって <InlineMath math="\Phi_n(q) \mid q - 1" /> に反する。よって <InlineMath math="n = 1" />、<InlineMath math="D = Z" /> は可換である。後半は、<InlineMath math="\mathbb{F}_q" /> 上の中心的斜体が有限であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、自明でないブラウアー群の例として <InlineMath math="\mathbb{R}" /> を扱います。
            </p>

            <ContentBox type="example" title={<span>Example 12.4-3 (<InlineMath math="\mathrm{Br}(\mathbb{R}) \cong \mathbb{Z}/2\mathbb{Z}" />)</span>}>
                <p>フロベニウスの定理（§12.3 の備考）より、<InlineMath math="\mathbb{R}" /> 上の中心的斜体は <InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{H}" /> だけなので、<InlineMath math="\mathrm{Br}(\mathbb{R}) = \{[\mathbb{R}], [\mathbb{H}]\}" /> である。共役 <InlineMath math="q \mapsto \bar{q}" /> は <InlineMath math="\overline{qq'} = \bar{q'}\bar{q}" /> を満たすので同型 <InlineMath math="\mathbb{H} \cong \mathbb{H}^{\mathrm{op}}" /> を与え、Theorem 12.4-1 より</p>
                <BlockMath math="\mathbb{H} \otimes_{\mathbb{R}} \mathbb{H} \cong \mathbb{H} \otimes_{\mathbb{R}} \mathbb{H}^{\mathrm{op}} \cong M_4(\mathbb{R})" />
                <p>である。次元は左辺が <InlineMath math="4 \cdot 4 = 16" />、右辺が <InlineMath math="4^2 = 16" /> で一致する。よって <InlineMath math="[\mathbb{H}]^2 = [\mathbb{R}]" /> であり、<InlineMath math="\mathrm{Br}(\mathbb{R}) \cong \mathbb{Z}/2\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ブラウアー群は、数論において深い意味をもちます。
            </p>

            <ContentBox type="remark" title="局所体のブラウアー群と類体論">
                <p><InlineMath math="p" /> 進数体 <InlineMath math="\mathbb{Q}_p" /> のブラウアー群は <InlineMath math="\mathbb{Q}/\mathbb{Z}" /> と同型であることが知られています。有理数体については、各素数 <InlineMath math="p" /> と実数体での局所的なブラウアー群をつなぐ完全系列</p>
                <BlockMath math="0 \to \mathrm{Br}(\mathbb{Q}) \to \bigoplus_{v} \mathrm{Br}(\mathbb{Q}_v) \to \mathbb{Q}/\mathbb{Z} \to 0" />
                <p>が成り立ち、これは類体論の中心的な結果の一つです（<InlineMath math="v" /> は素数と実数体を表す添字）。特に、<InlineMath math="\mathbb{Q}" /> 上の中心的単純環は、局所的な情報だけで同型類が決まります。ブラウアー群はガロアコホモロジー <InlineMath math="H^2" /> としても記述され、代数幾何や数論で広く用いられます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§12.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多元環のテンソル積 <InlineMath math="A \otimes_k B" /> は基底の積を基底とする多元環で、<InlineMath math="M_m(k) \otimes M_n(k) \cong M_{mn}(k)" /> である。</li>
                    <li>行列環をとる違いを無視した中心的単純環の同値類全体 <InlineMath math="\mathrm{Br}(k)" /> は、テンソル積で群になり、<InlineMath math="[A]^{-1} = [A^{\mathrm{op}}]" /> である。</li>
                    <li>代数閉体では <InlineMath math="\mathrm{Br}(k) = 0" /> であり、ウェダーバーンの小定理より有限体でも <InlineMath math="\mathrm{Br}(\mathbb{F}_q) = 0" /> である。</li>
                    <li><InlineMath math="\mathrm{Br}(\mathbb{R}) = \{[\mathbb{R}], [\mathbb{H}]\} \cong \mathbb{Z}/2\mathbb{Z}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
