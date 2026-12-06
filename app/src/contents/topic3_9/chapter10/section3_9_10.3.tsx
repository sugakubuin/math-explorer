import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DirectSumsAndFreeModules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ベクトル空間は基底をもち、部分空間の直和に分解できました。加群でも直和と基底を同じように定義できますが、基底をもたない加群が普通に存在する点が大きく異なります。この節では直和と自由加群を定義し、可換環上の自由加群の階数が well-defined であることを示します。<InlineMath math="R" /> は環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直和</h2>

            <p className="leading-relaxed">
                2 つの加群を並べて新しい加群を作る方法と、1 つの加群を 2 つの部分加群に分ける方法があります。
            </p>

            <ContentBox type="definition" title="Definition 10.3-1 (外部直和と内部直和)">
                <p>(1) <InlineMath math="R" />-加群 <InlineMath math="M_1, \ldots, M_n" /> の直積集合 <InlineMath math="M_1 \times \cdots \times M_n" /> に成分ごとの和とスカラー倍を入れた <InlineMath math="R" />-加群を、<b>外部直和</b>（external direct sum）といい <InlineMath math="M_1 \oplus \cdots \oplus M_n" /> と書く。</p>
                <p className="mt-2">(2) <InlineMath math="R" />-加群 <InlineMath math="M" /> の部分加群 <InlineMath math="N, L" /> が <InlineMath math="N + L = M" /> かつ</p>
                <BlockMath math="N \cap L = 0" />
                <p>を満たすとき、<InlineMath math="M" /> は <InlineMath math="N" /> と <InlineMath math="L" /> の<b>内部直和</b>（internal direct sum）であるといい、<InlineMath math="M = N \oplus L" /> と書く。<InlineMath math="L" /> を <InlineMath math="N" /> の<b>補加群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 10.3-1 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の直和分解)</span>}>
                <p><InlineMath math="M = \mathbb{Z}/6\mathbb{Z}" /> の部分加群 <InlineMath math="N = \mathbb{Z}\bar{3} = \{\bar{0}, \bar{3}\}" /> と <InlineMath math="L = \mathbb{Z}\bar{2} = \{\bar{0}, \bar{2}, \bar{4}\}" /> を考える。<InlineMath math="\bar{1} = \bar{3} - \bar{2} \in N + L" /> なので <InlineMath math="N + L = M" /> であり、<InlineMath math="N \cap L = \{\bar{0}\}" /> である。よって <InlineMath math="\mathbb{Z}/6\mathbb{Z} = \mathbb{Z}\bar{3} \oplus \mathbb{Z}\bar{2}" /> で、Proposition 10.2-3 より各成分は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> と同型である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内部直和は外部直和と同型です。したがって 2 つの直和を区別する必要はほとんどありません。
            </p>

            <ContentBox type="proposition" title="Proposition 10.3-1 (内部直和と外部直和)">
                <p><InlineMath math="M" /> の部分加群 <InlineMath math="N, L" /> が <InlineMath math="N + L = M" />、<InlineMath math="N \cap L = 0" /> を満たすならば、<InlineMath math="(n, l) \mapsto n + l" /> は同型 <InlineMath math="N \oplus L \cong M" /> を与える。特に <InlineMath math="M" /> の元は <InlineMath math="n + l" />（<InlineMath math="n \in N" />、<InlineMath math="l \in L" />）の形にただ一通りに書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(n, l) = n + l" /> が和とスカラー倍を保つことは明らかであり、<InlineMath math="N + L = M" /> より全射である。<InlineMath math="\varphi(n, l) = 0" /> なら <InlineMath math="n = -l \in N \cap L = 0" /> なので <InlineMath math="(n, l) = 0" /> であり、Proposition 10.2-1 より単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                和が全体になっても、共通部分が <InlineMath math="0" /> でなければ直和にはなりません。
            </p>

            <ContentBox type="example" title={<span>Example 10.3-2 (<InlineMath math="\mathbb{Z} = 2\mathbb{Z} + 3\mathbb{Z}" /> は直和でない)</span>}>
                <p><InlineMath math="1 = 3 - 2" /> なので <InlineMath math="2\mathbb{Z} + 3\mathbb{Z} = \mathbb{Z}" /> だが、<InlineMath math="2\mathbb{Z} \cap 3\mathbb{Z} = 6\mathbb{Z} \neq 0" /> なので直和ではない。実際 <InlineMath math="0 = 6 + (-6)" /> と <InlineMath math="0 = 0 + 0" /> は異なる書き方である。さらに、<InlineMath math="\mathbb{Z}" /> の <InlineMath math="0" /> でない部分加群 <InlineMath math="a\mathbb{Z}, b\mathbb{Z}" />（<InlineMath math="a, b \neq 0" />）は <InlineMath math="ab \neq 0" /> を共有するので、<InlineMath math="\mathbb{Z}" /> は <InlineMath math="0" /> でない 2 つの部分加群の直和に分解できない。ベクトル空間では任意の部分空間が補空間をもったが、加群ではそうとは限らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自由加群</h2>

            <p className="leading-relaxed">
                一次独立性と基底は、ベクトル空間と同じ言葉で定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.3-2 (一次独立・基底・自由加群)">
                <p><InlineMath math="M" /> を <InlineMath math="R" />-加群、<InlineMath math="(e_i)_{i \in \Lambda}" /> を <InlineMath math="M" /> の元の族とする。</p>
                <p className="mt-2">(1) 有限個の添字 <InlineMath math="i_1, \ldots, i_k" /> について <InlineMath math="r_1 e_{i_1} + \cdots + r_k e_{i_k} = 0" /> ならば常に <InlineMath math="r_1 = \cdots = r_k = 0" /> となるとき、<InlineMath math="(e_i)" /> は<b>一次独立</b>であるという。</p>
                <p className="mt-2">(2) 一次独立で <InlineMath math="M" /> を生成する族を<b>基底</b>（basis）という。</p>
                <p className="mt-2">(3) 基底をもつ加群を<b>自由加群</b>（free module）という。<InlineMath math="0" /> は空の基底をもつ自由加群とみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.3-3 (自由加群と自由でない加群)">
                <p>(1) <InlineMath math="R^n" /> の標準基底 <InlineMath math="e_1 = (1, 0, \ldots, 0), \ldots, e_n = (0, \ldots, 0, 1)" /> は基底であり、<InlineMath math="R^n" /> は自由加群である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> は自由でない。どの元 <InlineMath math="m" /> も <InlineMath math="2m = 0" />（<InlineMath math="2 \neq 0" />）を満たすので一次独立な元はなく、基底は空になるしかないが、空集合は <InlineMath math="0" /> しか生成しない。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}" />-加群 <InlineMath math="\mathbb{Q}" /> は自由でない。<InlineMath math="0" /> でない 2 元 <InlineMath math="a/b, c/d" /> について</p>
                <BlockMath math="cb \cdot \frac{a}{b} - ad \cdot \frac{c}{d} = ca - ac = 0" />
                <p>で <InlineMath math="cb, ad \neq 0" /> なので、2 個以上の元は一次独立でない。よって基底があれば 1 個の元 <InlineMath math="q \neq 0" /> からなるが、<InlineMath math="q/2 \notin \mathbb{Z}q" /> なので <InlineMath math="\mathbb{Z}q \neq \mathbb{Q}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                自由加群からの準同型は、基底の行き先を自由に指定して作れます。これが「自由」という名前の由来です。添字集合 <InlineMath math="\Lambda" /> に対し、有限個を除いて <InlineMath math="0" /> である族 <InlineMath math="(r_i)_{i \in \Lambda}" /> 全体を <InlineMath math="R^{(\Lambda)}" /> と書くと、これは <InlineMath math="e_i" />（第 <InlineMath math="i" /> 成分だけが <InlineMath math="1" />）を基底とする自由加群です。
            </p>

            <ContentBox type="proposition" title="Proposition 10.3-2 (自由加群の普遍性)">
                <p>(1) <InlineMath math="F" /> を基底 <InlineMath math="(e_i)_{i \in \Lambda}" /> をもつ自由加群とする。任意の <InlineMath math="R" />-加群 <InlineMath math="M" /> と元の族 <InlineMath math="(m_i)_{i \in \Lambda}" /> に対し、<InlineMath math="f(e_i) = m_i" /> を満たす準同型 <InlineMath math="f : F \to M" /> がただ一つ存在する。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="R" />-加群 <InlineMath math="M" /> は、ある自由加群 <InlineMath math="F" /> の商加群 <InlineMath math="F/K" /> と同型である。<InlineMath math="M" /> が <InlineMath math="n" /> 個の元で生成されるなら、<InlineMath math="F = R^n" /> にとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="F" /> の元は <InlineMath math="\displaystyle \sum_i r_i e_i" />（有限和）とただ一通りに書けるので、<InlineMath math="\displaystyle f(\sum_i r_i e_i) = \sum_i r_i m_i" /> と定めると well-defined で、準同型になる。準同型は和とスカラー倍を保つので、<InlineMath math="e_i" /> の行き先が決まれば <InlineMath math="F" /> 全体での値も決まり、一意性が従う。</p>
                <p className="mt-2">(2) <InlineMath math="M" /> の生成系 <InlineMath math="(m_i)_{i \in \Lambda}" />（たとえば <InlineMath math="M" /> の元全体）をとり、<InlineMath math="F = R^{(\Lambda)}" /> から (1) の準同型 <InlineMath math="f(e_i) = m_i" /> を作る。像は <InlineMath math="m_i" /> を含む部分加群なので <InlineMath math="M" /> であり、<InlineMath math="f" /> は全射である。準同型定理より <InlineMath math="M \cong F/\ker f" /> である。生成系が <InlineMath math="n" /> 個なら <InlineMath math="F = R^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                ベクトル空間では基底の個数（次元）が基底の取り方によりませんでした。可換環上の自由加群でも、基底の個数は一定です。証明では、極大イデアルで割ってベクトル空間に帰着させます。
            </p>

            <ContentBox type="theorem" title="Theorem 10.3-1 (階数の一意性)">
                <p><InlineMath math="R" /> を零環でない可換環とする。<InlineMath math="R^m \cong R^n" /> ならば <InlineMath math="m = n" /> である。この共通の値を自由加群の<b>階数</b>（rank）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.3-1 より <InlineMath math="R" /> は極大イデアル <InlineMath math="\mathfrak{m}" /> をもち、<InlineMath math="k = R/\mathfrak{m}" /> は体である。<InlineMath math="R" />-加群 <InlineMath math="F" /> に対し、<InlineMath math="am" />（<InlineMath math="a \in \mathfrak{m}" />、<InlineMath math="m \in F" />）で生成される部分加群を <InlineMath math="\mathfrak{m}F" /> と書く。<InlineMath math="F/\mathfrak{m}F" /> は <InlineMath math="\mathfrak{m}" /> の元が <InlineMath math="0" /> として作用するので、<InlineMath math="\bar{r} \cdot \bar{x} = \overline{rx}" /> によって <InlineMath math="k" />-ベクトル空間になる。</p>
                <p className="mt-2"><InlineMath math="F = R^m" /> のとき、<InlineMath math="(r_i) \mapsto (\bar{r}_i)" /> は全射 <InlineMath math="R^m \to k^m" /> で、核は <InlineMath math="\mathfrak{m}^{\oplus m} = \{(a_i) \mid a_i \in \mathfrak{m}\} = \mathfrak{m}R^m" /> なので、<InlineMath math="R^m/\mathfrak{m}R^m \cong k^m" /> である。</p>
                <p className="mt-2">同型 <InlineMath math="\varphi : R^m \to R^n" /> は <InlineMath math="\varphi(am) = a\varphi(m)" /> と全射性から <InlineMath math="\varphi(\mathfrak{m}R^m) = \mathfrak{m}R^n" /> を満たすので、<InlineMath math="k" />-線形な同型 <InlineMath math="R^m/\mathfrak{m}R^m \cong R^n/\mathfrak{m}R^n" /> を誘導する。よって <InlineMath math="k^m \cong k^n" /> であり、ベクトル空間の次元を比べて <InlineMath math="m = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                階数は一定でも、基底の性質はベクトル空間とかなり異なります。<InlineMath math="\mathbb{Z}^2" /> で比べてみます。
            </p>

            <ContentBox type="example" title={<span>Example 10.3-4 (<InlineMath math="\mathbb{Z}^2" /> の基底)</span>}>
                <p>(1) <InlineMath math="u = (2, 1)" />、<InlineMath math="v = (1, 1)" /> は <InlineMath math="\mathbb{Z}^2" /> の基底である。任意の <InlineMath math="(a, b)" /> について</p>
                <BlockMath math="(a - b)u + (2b - a)v = (a, b)" />
                <p>であり、<InlineMath math="su + tv = 0" /> なら <InlineMath math="2s + t = s + t = 0" /> より <InlineMath math="s = t = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\{(2, 0)\}" /> は一次独立だが、基底に延長できない。<InlineMath math="(2, 0), (p, q)" /> が基底だとすると、<InlineMath math="(0, 1) = s(2, 0) + t(p, q)" /> から <InlineMath math="tq = 1" /> で <InlineMath math="q = \pm 1" /> である。<InlineMath math="(1, 0) = s'(2, 0) + t'(p, q)" /> から <InlineMath math="t'q = 0" />、よって <InlineMath math="t' = 0" /> で <InlineMath math="2s' = 1" /> となり、整数解がない。ベクトル空間では一次独立な集合は常に基底に延長できたが、加群ではそうとは限らない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ベクトル空間との違いは、部分加群にも現れます。
            </p>

            <ContentBox type="remark" title="自由加群の部分加群">
                <p>自由加群の部分加群は自由とは限りません。<InlineMath math="R = \mathbb{Z}[x]" /> を <InlineMath math="R" />-加群とみると基底 <InlineMath math="\{1\}" /> をもつ自由加群ですが、その部分加群 <InlineMath math="I = (2, x)" /> は自由ではありません。<InlineMath math="I" /> の 2 元 <InlineMath math="f, g" /> は <InlineMath math="g \cdot f - f \cdot g = 0" /> を満たすので一次独立でなく、基底があれば 1 元からなり <InlineMath math="I" /> は単項イデアルになりますが、<InlineMath math="(2, x)" /> は単項イデアルではありません（生成元 <InlineMath math="h" /> は <InlineMath math="2" /> を割るので <InlineMath math="\pm 1, \pm 2" /> のいずれかですが、<InlineMath math="\pm 2" /> は <InlineMath math="x" /> を割らず、<InlineMath math="I" /> の元の定数項は偶数なので <InlineMath math="\pm 1 \notin I" /> です）。一方、PID 上では有限生成自由加群の部分加群は再び自由になることを、第 11 章で示します。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§10.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="N + L = M" />、<InlineMath math="N \cap L = 0" /> のとき <InlineMath math="M = N \oplus L" /> と書き、これは外部直和と同型である。</li>
                    <li>基底をもつ加群を自由加群といい、自由加群からの準同型は基底の行き先で自由に定まる。任意の加群は自由加群の商である。</li>
                    <li>零環でない可換環上では、<InlineMath math="R^m \cong R^n" /> なら <InlineMath math="m = n" /> である。</li>
                    <li>加群では、基底をもたない加群、基底に延長できない一次独立系、補加群をもたない部分加群が存在する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
