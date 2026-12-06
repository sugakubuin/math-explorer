import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Localization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                商体では <InlineMath math="0" /> 以外のすべての元を分母に許しました。分母に許す元を一部に制限すると、より柔軟な構成である局所化が得られます。局所化は零因子をもつ環にも適用でき、可換環論や代数幾何学の基本的な道具です。この節では局所化を構成し、普遍性と、素イデアルでの局所化が局所環になることを示します。以下、環は可換とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積閉集合と局所化</h2>

            <p className="leading-relaxed">
                分母として使う元の集合は、分数の積の分母 <InlineMath math="st" /> も含んでいなければなりません。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (積閉集合)">
                <p>可換環 <InlineMath math="R" /> の部分集合 <InlineMath math="S" /> が <InlineMath math="1 \in S" /> を満たし、<InlineMath math="s, t \in S" /> ならば <InlineMath math="st \in S" /> であるとき、<InlineMath math="S" /> を<b>積閉集合</b>（multiplicative set、乗法的集合）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (積閉集合の例)">
                <p>(1) 整域 <InlineMath math="D" /> の <InlineMath math="D \setminus \{0\}" /> は、整域の定義より積閉集合である。</p>
                <p className="mt-2">(2) <InlineMath math="f \in R" /> について <InlineMath math="\{1, f, f^2, \ldots\}" /> は積閉集合である。</p>
                <p className="mt-2">(3) 素イデアル <InlineMath math="P" /> について <InlineMath math="R \setminus P" /> は積閉集合である。実際 <InlineMath math="1 \notin P" /> であり、<InlineMath math="s, t \notin P" /> なら素イデアルの定義より <InlineMath math="st \notin P" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                零因子があると、商体の同値関係 <InlineMath math="at = bs" /> は推移律を満たさなくなります。そこで、<InlineMath math="S" /> の元を掛けて等しくなれば同一視することにします。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (局所化の構成)">
                <p>可換環 <InlineMath math="R" /> の積閉集合 <InlineMath math="S" /> について、<InlineMath math="R \times S" /> 上の関係</p>
                <BlockMath math="(a, s) \sim (b, t) \iff \exists u \in S,\ u(at - bs) = 0" />
                <p>は同値関係である。<InlineMath math="(a, s)" /> の同値類を <InlineMath math="a/s" /> と書くと、商集合は</p>
                <BlockMath math="\frac{a}{s} + \frac{b}{t} = \frac{at + bs}{st}, \quad \frac{a}{s} \cdot \frac{b}{t} = \frac{ab}{st}" />
                <p>により well-defined に可換環となり、<InlineMath math="\lambda : R \to S^{-1}R" />、<InlineMath math="a \mapsto a/1" /> は環準同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律と対称律は明らかである。<InlineMath math="u(at - bs) = 0" />、<InlineMath math="v(bw - ct) = 0" />（<InlineMath math="(b, t) \sim (c, w)" />）とする。第 1 式に <InlineMath math="vw" />、第 2 式に <InlineMath math="us" /> を掛けて加えると、<InlineMath math="uvbsw" /> の項が打ち消し合い</p>
                <BlockMath math="uvt(aw - cs) = 0" />
                <p>を得る。<InlineMath math="uvt \in S" /> なので <InlineMath math="(a, s) \sim (c, w)" /> である。ここで <InlineMath math="t" /> を消去できないため、<InlineMath math="u" /> を含めた定義が必要になる。</p>
                <p className="mt-2">well-definedness も同様で、<InlineMath math="u(as' - a's) = 0" /> なら</p>
                <BlockMath math="u\bigl((at + bs)s't - (a't + bs')st\bigr) = ut^2(as' - a's) = 0" />
                <p>より和は代表元によらず、積も <InlineMath math="u(abs't - a'bst) = ubt(as' - a's) = 0" /> から代表元によらない。環の公理は分数の計算と同様に確かめられ、零元は <InlineMath math="0/1" />、単位元は <InlineMath math="1/1" /> である。<InlineMath math="\lambda" /> が準同型であることは演算の定義から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この環に名前を付け、よく使う 2 つの場合に記号を定めます。
            </p>

            <ContentBox type="definition" title="Definition 4.4-2 (局所化)">
                <p>Proposition 4.4-1 の環を <InlineMath math="R" /> の <InlineMath math="S" /> による<b>局所化</b>（localization）といい、<InlineMath math="S^{-1}R" /> と書く。</p>
                <p className="mt-2">(1) <InlineMath math="S = \{1, f, f^2, \ldots\}" /> のとき <InlineMath math="S^{-1}R" /> を <InlineMath math="R_f" /> または <InlineMath math="R[1/f]" /> と書く。</p>
                <p className="mt-2">(2) 素イデアル <InlineMath math="P" /> について <InlineMath math="S = R \setminus P" /> のとき <InlineMath math="S^{-1}R" /> を <InlineMath math="R_P" /> と書き、<InlineMath math="R" /> の <InlineMath math="P" /> における局所化という。</p>
                <p className="mt-2">整域 <InlineMath math="D" /> で <InlineMath math="0 \notin S" /> なら、<InlineMath math="u(at - bs) = 0" /> は <InlineMath math="at = bs" /> と同値なので、<InlineMath math="S^{-1}D" /> は <InlineMath math="\mathrm{Frac}(D)" /> の部分環 <InlineMath math="\{a/s \mid s \in S\}" /> と同一視できる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.4-2 (<InlineMath math="\mathbb{Z}_{(2)}" /> と <InlineMath math="\mathbb{Z}[1/2]" />)</span>}>
                <p>素イデアル <InlineMath math="(2) \subset \mathbb{Z}" /> での局所化は、分母が奇数の分数全体</p>
                <BlockMath math="\mathbb{Z}_{(2)} = \{a/b \in \mathbb{Q} \mid b \text{ は奇数}\}" />
                <p>である。<InlineMath math="f = 2" /> による局所化は、分母が 2 の冪の分数全体 <InlineMath math="\mathbb{Z}[1/2] = \{a/2^k\}" /> である。<InlineMath math="1/3 \in \mathbb{Z}_{(2)}" /> だが <InlineMath math="1/3 \notin \mathbb{Z}[1/2]" />、<InlineMath math="1/2 \in \mathbb{Z}[1/2]" /> だが <InlineMath math="1/2 \notin \mathbb{Z}_{(2)}" /> である。どちらも <InlineMath math="\mathbb{Q}" /> の部分環である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所化の性質</h2>

            <p className="leading-relaxed">
                局所化は「<InlineMath math="S" /> の元を単元にする最も効率のよい方法」です。商体の普遍性（Theorem 4.3-2）と同じ形で述べられます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (局所化の普遍性)">
                <p>可換環の準同型 <InlineMath math="f : R \to T" /> が <InlineMath math="f(S) \subset T^\times" /> を満たすとき、<InlineMath math="g \circ \lambda = f" /> となる環準同型 <InlineMath math="g : S^{-1}R \to T" /> がただ 1 つ存在する。それは <InlineMath math="g(a/s) = f(a)f(s)^{-1}" /> で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u(at - bs) = 0" /> なら <InlineMath math="f(u)(f(a)f(t) - f(b)f(s)) = 0" /> で、<InlineMath math="f(u)" /> は単元なので <InlineMath math="f(a)f(t) = f(b)f(s)" />、すなわち <InlineMath math="f(a)f(s)^{-1} = f(b)f(t)^{-1}" /> である。よって <InlineMath math="g" /> は well-defined であり、和と積を保つことは <InlineMath math="T" /> での計算で確かめられる。一意性は、<InlineMath math="g(a/s)g(s/1) = g(a/1) = f(a)" /> から <InlineMath math="g(a/s) = f(a)f(s)^{-1}" /> が強制されることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                普遍性を使って、局所化の間の写像を作ることができます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-3 (<InlineMath math="\mathbb{Z}_{(2)} \to \mathbb{Q}" />)</span>}>
                <p>包含 <InlineMath math="f : \mathbb{Z} \to \mathbb{Q}" /> は奇数を <InlineMath math="\mathbb{Q}" /> の単元に送るので、Proposition 4.4-2 より準同型 <InlineMath math="g : \mathbb{Z}_{(2)} \to \mathbb{Q}" />、<InlineMath math="a/b \mapsto ab^{-1}" /> が得られる。<InlineMath math="\mathbb{Z}" /> は整域なので、<InlineMath math="ab^{-1} = 0" /> なら <InlineMath math="a = 0" /> であり、<InlineMath math="g" /> は単射である。これは <InlineMath math="\mathbb{Z}_{(2)}" /> を <InlineMath math="\mathbb{Q}" /> の部分環とみなす同一視を正当化する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                素イデアルでの局所化は、局所環（Definition 3.3-2）になります。これが「局所化」という名前の由来の 1 つです。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 4.4-3 (<InlineMath math="R_P" /> は局所環)</span>}>
                <p>可換環 <InlineMath math="R" /> の素イデアル <InlineMath math="P" /> について、<InlineMath math="R_P" /> は局所環であり、その極大イデアルは <InlineMath math="PR_P = \{a/s \mid a \in P,\ s \notin P\}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \notin P" /> なら <InlineMath math="s/a \in R_P" /> が定義でき、<InlineMath math="(a/s)(s/a) = 1" /> なので <InlineMath math="a/s" /> は単元である。逆に <InlineMath math="a \in P" /> のとき <InlineMath math="a/s" /> が単元で <InlineMath math="(a/s)(b/t) = 1/1" /> とすると、<InlineMath math="u(ab - st) = 0" />（<InlineMath math="u \notin P" />）である。すると <InlineMath math="ust = uab \in P" /> となるが、<InlineMath math="u, s, t \notin P" /> で <InlineMath math="P" /> は素イデアルなので <InlineMath math="ust \notin P" /> であり、矛盾する。よって単元でない元全体は <InlineMath math="PR_P" /> に等しい。</p>
                <p className="mt-2"><InlineMath math="PR_P" /> は <InlineMath math="a/s + b/t = (at + bs)/(st)" />（分子は <InlineMath math="P" /> に属する）と <InlineMath math="(r/u)(a/s) = ra/(us)" /> よりイデアルである。Proposition 3.3-1 より <InlineMath math="R_P" /> は局所環で、極大イデアルは <InlineMath math="PR_P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整数環の局所化で、極大イデアルと剰余体を計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.4-4 (<InlineMath math="\mathbb{Z}_{(2)}" /> の剰余体)</span>}>
                <p>Proposition 4.4-3 より、<InlineMath math="\mathbb{Z}_{(2)}" /> の極大イデアルは分子が偶数の分数全体 <InlineMath math="2\mathbb{Z}_{(2)}" /> であり、単元は分子も分母も奇数の分数である。たとえば <InlineMath math="3/5" /> は単元、<InlineMath math="6/5" /> は単元でない。<InlineMath math="\mathbb{Z} \to \mathbb{Z}_{(2)}/2\mathbb{Z}_{(2)}" /> は、<InlineMath math="a/b \equiv ab' \pmod 2" />（<InlineMath math="bb' \equiv 1" />）より全射で、核は <InlineMath math="2\mathbb{Z}" /> なので、剰余体は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.4-5 (<InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の局所化)</span>}>
                <p><InlineMath math="R = \mathbb{Z}/6\mathbb{Z}" />、<InlineMath math="S = \{\bar{1}, \bar{2}, \bar{4}\}" />（<InlineMath math="\bar{2}" /> の冪）とする。<InlineMath math="\lambda(\bar{a}) = \bar{a}/\bar{1} = 0" /> は、ある <InlineMath math="u \in S" /> で <InlineMath math="u\bar{a} = \bar{0}" /> となること、すなわち <InlineMath math="\bar{a} \in \{\bar{0}, \bar{3}\}" /> と同値である。また <InlineMath math="\bar{2}(\bar{2} \cdot \bar{2} - \bar{1}) = \bar{6} = \bar{0}" /> より <InlineMath math="\bar{1}/\bar{2} = \bar{2}/\bar{1}" /> であり、同様に <InlineMath math="\bar{1}/\bar{4} = \bar{4}/\bar{1}" /> なので、<InlineMath math="\lambda" /> は全射である。第一同型定理より</p>
                <BlockMath math="S^{-1}R \cong (\mathbb{Z}/6\mathbb{Z})/(\bar{3}) \cong \mathbb{Z}/3\mathbb{Z}" />
                <p>である。零因子 <InlineMath math="\bar{2}" /> を単元にしたことで、<InlineMath math="\bar{2}\bar{3} = \bar{0}" /> の相手 <InlineMath math="\bar{3}" /> が <InlineMath math="0" /> になり、<InlineMath math="\lambda" /> は単射でなくなっている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                局所化という名前は、幾何学的な見方に由来します。
            </p>

            <ContentBox type="remark" title="局所化の幾何学的意味">
                <p>多項式環 <InlineMath math="\mathbb{C}[x]" /> の元を複素平面上の関数とみなすと、極大イデアル <InlineMath math="P = (x - a)" /> での局所化 <InlineMath math="\mathbb{C}[x]_P" /> は、分母が <InlineMath math="a" /> で <InlineMath math="0" /> にならない有理関数全体、すなわち点 <InlineMath math="a" /> の近くで定義された有理関数の環です。点 <InlineMath math="a" /> の近く（局所）だけを見る操作が局所化であり、Proposition 4.4-3 の極大イデアル <InlineMath math="PR_P" /> は <InlineMath math="a" /> で消える関数全体に対応します。この見方は 4-12 可換環論で展開されます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="1" /> を含み積で閉じる集合を積閉集合という。素イデアルの補集合は積閉集合である。</li>
                    <li>局所化 <InlineMath math="S^{-1}R" /> は、<InlineMath math="u(at - bs) = 0" /> で同一視した分数 <InlineMath math="a/s" /> の環である。</li>
                    <li>普遍性：<InlineMath math="S" /> の元を単元に送る準同型は <InlineMath math="S^{-1}R" /> を経由する。</li>
                    <li>素イデアル <InlineMath math="P" /> での局所化 <InlineMath math="R_P" /> は極大イデアル <InlineMath math="PR_P" /> をもつ局所環である。</li>
                    <li>零因子を分母に許すと、<InlineMath math="R \to S^{-1}R" /> は単射でなくなりうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
