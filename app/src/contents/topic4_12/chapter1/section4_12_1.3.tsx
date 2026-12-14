import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ArtinianModules() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">昇鎖条件の向きを逆にして、「小さくしていく鎖は必ず止まる」という条件を考えます。これを降鎖条件といいます。</p>

            <p className="leading-relaxed">見かけは対称ですが、環に課すと非常に強い条件になります。整数環は昇鎖条件を満たすのに、<InlineMath math="(2) \supset (4) \supset (8) \supset \cdots" /> が止まらないので降鎖条件は満たしません。</p>

            <p className="leading-relaxed">この節では降鎖条件の基本性質と、両方の条件をまとめて測る「長さ」を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">降鎖条件とアルティン環</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (アルティン加群とアルティン環)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> の部分加群の任意の降鎖 <InlineMath math="M_1 \supset M_2 \supset \cdots" /> がある番号から先で一定になるとき、<InlineMath math="M" /> は<b>降鎖条件（descending chain condition、DCC）</b>を満たすといい、<InlineMath math="M" /> を<b>アルティン加群（Artinian module）</b>という。<InlineMath math="A" /> が <InlineMath math="A" /> 加群としてアルティン加群であるとき、<InlineMath math="A" /> を<b>アルティン環（Artinian ring）</b>という。降鎖条件は、部分加群の空でない族が極小元をもつことと同値である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (アルティン環とアルティン加群)">
                <p>(1) 有限環、体、<InlineMath math="k[x]/(x^n)" /> はアルティン環である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}" /> は <InlineMath math="(2) \supset (4) \supset (8) \supset \cdots" /> があるのでアルティン環でない。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}" /> 加群 <InlineMath math="\mathbb{Z}[1/p]/\mathbb{Z}" />（<InlineMath math="p" /> は素数）の真の部分加群は、<InlineMath math="1/p^n" /> が生成する有限群だけである。よってアルティン加群だが、ネーター加群でない。</p>
            </ContentBox>

            <p className="leading-relaxed">降鎖条件も昇鎖条件と同じように、部分加群と商加群に分けて調べられます。そのため、大きな加群の条件を小さな部品で確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (短完全列と降鎖条件)">
                <p><InlineMath math="N" /> を <InlineMath math="A" /> 加群 <InlineMath math="M" /> の部分加群とする。<InlineMath math="M" /> がアルティン加群であることと、<InlineMath math="N" /> と <InlineMath math="M/N" /> がともにアルティン加群であることは同値である。特にアルティン環上の有限生成加群はアルティン加群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> がアルティンなら、<InlineMath math="N" /> と <InlineMath math="M/N" /> の降鎖は <InlineMath math="M" /> の降鎖とみなせるので停止する。逆に <InlineMath math="M" /> の降鎖 <InlineMath math="M_n" /> に対して、<InlineMath math="M_n \cap N" /> と <InlineMath math="(M_n + N)/N" /> はある番号から一定になる。<InlineMath math="m \geq n" /> で <InlineMath math="x \in M_n" /> なら、<InlineMath math="x = y + z" />（<InlineMath math="y \in M_m" />、<InlineMath math="z \in N" />）と書け、<InlineMath math="z = x - y \in M_n \cap N = M_m \cap N" /> なので <InlineMath math="x \in M_m" /> である。</p>
                <p className="mt-2">後半は、有限生成加群が <InlineMath math="A^r" /> の商であることと、前半を直和に繰り返し使うことから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">加群の場合は昇鎖と降鎖が独立な条件でしたが、環の場合は様子が違います。降鎖条件を満たす環の素イデアルには、著しい制限があります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (アルティン環の素イデアル)">
                <p><InlineMath math="A" /> をアルティン環とする。</p>
                <p className="mt-2">(1) <InlineMath math="A" /> が整域ならば体である。</p>
                <p className="mt-2">(2) <InlineMath math="A" /> の素イデアルはすべて極大イデアルである。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> の極大イデアルは有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a \neq 0" /> に対して <InlineMath math="(a) \supset (a^2) \supset \cdots" /> が停止するので、<InlineMath math="a^n = r a^{n+1}" /> となる。整域なので <InlineMath math="r a = 1" /> である。</p>
                <p className="mt-2">(2) 素イデアル <InlineMath math="\mathfrak{p}" /> による剰余環 <InlineMath math="A/\mathfrak{p}" /> はアルティン整域なので、(1) により体である。</p>
                <p className="mt-2">(3) 有限個の極大イデアルの共通部分の全体には、極小元 <InlineMath math="\mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_n" /> がある。任意の極大イデアル <InlineMath math="\mathfrak{m}" /> について、<InlineMath math="\mathfrak{m} \cap \mathfrak{m}_1 \cap \cdots \cap \mathfrak{m}_n" /> は極小性から元の共通部分に等しい。よって <InlineMath math="\mathfrak{m}" /> は <InlineMath math="\mathfrak{m}_1 \cdots \mathfrak{m}_n" /> を含み、ある <InlineMath math="\mathfrak{m}_i" /> を含むので、<InlineMath math="\mathfrak{m} = \mathfrak{m}_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">素イデアルがすべて極大で、有限個しかないという結論でした。整数の剰余環で確かめます。</p>

            <ContentBox type="example" title="Example 1.3-2 (剰余環の極大イデアル)">
                <p><InlineMath math="\mathbb{Z}/360" /> の素イデアルは、<InlineMath math="360 = 2^3 \cdot 3^2 \cdot 5" /> の素因数が生成する <InlineMath math="(2), (3), (5)" /> の 3 個で、すべて極大である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">組成列と長さ</h2>

            <p className="leading-relaxed">昇鎖条件と降鎖条件の両方を満たす加群は、「有限の大きさ」をもちます。ベクトル空間の次元にあたるものを、一般の加群で定めたいのです。</p>

            <p className="leading-relaxed">基底の代わりに、これ以上分けられない部品を積み重ねます。<InlineMath math="0" /> でなく、真の部分加群が <InlineMath math="0" /> だけである加群を単純加群といいます。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (組成列と長さ)">
                <p>部分加群の列 <InlineMath math="M = M_0 \supsetneq M_1 \supsetneq \cdots \supsetneq M_n = 0" /> で、各 <InlineMath math="M_i / M_{i+1}" /> が単純加群であるものを <InlineMath math="M" /> の<b>組成列（composition series）</b>という。組成列をもつ加群の、最も短い組成列の段数 <InlineMath math="n" /> を <InlineMath math="M" /> の<b>長さ（length）</b>といい、<InlineMath math="\ell(M)" /> と書く。組成列がないときは <InlineMath math="\ell(M) = \infty" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (長さの計算)">
                <p>(1) 体 <InlineMath math="k" /> 上のベクトル空間では、単純加群は <InlineMath math="1" /> 次元なので、<InlineMath math="\ell(V) = \dim_k V" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/12" /> は <InlineMath math="\mathbb{Z}/12 \supset (2) \supset (4) \supset 0" /> が組成列で、長さは <InlineMath math="3" /> である。これは <InlineMath math="12" /> の素因数の個数である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義では最短の組成列をとりましたが、実はどの組成列も同じ段数です。群の場合のジョルダン・ヘルダーの定理と同じ内容です。これで長さは、加群だけで定まる量になります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (ジョルダン・ヘルダーの定理)">
                <p><InlineMath math="\ell(M) = n < \infty" /> ならば、<InlineMath math="M" /> の組成列の段数はすべて <InlineMath math="n" /> で、部分加群の真の降鎖の段数は <InlineMath math="n" /> 以下である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N \subsetneq M" /> とする。最短の組成列 <InlineMath math="M_i" /> に対して <InlineMath math="N_i = M_i \cap N" /> とすると、<InlineMath math="N_i / N_{i+1}" /> は単純加群 <InlineMath math="M_i / M_{i+1}" /> に埋め込まれるので、<InlineMath math="0" /> か単純である。重複を除くと <InlineMath math="N" /> の組成列になり、<InlineMath math="\ell(N) \leq n" /> である。もし <InlineMath math="\ell(N) = n" /> なら、すべての <InlineMath math="i" /> で <InlineMath math="N_i / N_{i+1} \cong M_i / M_{i+1}" /> なので、下から順に <InlineMath math="N_i = M_i" /> となり <InlineMath math="N = M" /> である。よって <InlineMath math="\ell(N) < \ell(M)" /> である。</p>
                <p className="mt-2">したがって真の降鎖 <InlineMath math="M = P_0 \supsetneq \cdots \supsetneq P_k" /> は <InlineMath math="n > \ell(P_1) > \cdots > \ell(P_k) \geq 0" /> を満たし、<InlineMath math="k \leq n" /> である。組成列は真の降鎖なので段数は <InlineMath math="n" /> 以下で、<InlineMath math="n" /> の最小性から <InlineMath math="n" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、長さが有限な加群は、2 つの鎖条件を両方満たすものとして特徴づけられます。さらに長さは、ベクトル空間の次元と同じように、短完全列について加法的です。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (長さ有限の特徴づけと加法性)">
                <p>(1) <InlineMath math="\ell(M) < \infty" /> であることと、<InlineMath math="M" /> がネーターかつアルティンであることは同値である。</p>
                <p className="mt-2">(2) 部分加群 <InlineMath math="N \subset M" /> に対して、次が成り立つ。</p>
                <BlockMath math="\ell(M) = \ell(N) + \ell(M/N)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 長さが有限なら、Theorem 1.3-2 により真の鎖の段数は有限なので、両方の鎖条件が成り立つ。逆に両方を満たすとする。極大条件により <InlineMath math="M_1" /> を <InlineMath math="M" /> の極大な真部分加群にとり、同様に <InlineMath math="M_2, M_3, \ldots" /> をとる。降鎖条件により有限回で <InlineMath math="0" /> に達し、組成列になる。</p>
                <p className="mt-2">(2) 右辺が有限なら、<InlineMath math="N" /> の組成列と <InlineMath math="M/N" /> の組成列の引き戻しをつなぐと <InlineMath math="M" /> の組成列になる。左辺が有限なら、(1)、Proposition 1.3-1、3-9 環論 の Proposition 10.4-2 により、<InlineMath math="N" /> と <InlineMath math="M/N" /> も長さ有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の補題は、アルティン環の構造を調べる鍵になります。極大イデアルの積で消えてしまう加群は、剰余体の上のベクトル空間を積み重ねたものになるからです。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (極大イデアルの積で消える加群)">
                <p>有限個の極大イデアル（重複を許す）について <InlineMath math="\mathfrak{m}_1 \mathfrak{m}_2 \cdots \mathfrak{m}_n M = 0" /> であるとする。このとき、<InlineMath math="M" /> がネーター加群であることと、アルティン加群であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F_0 = M" />、<InlineMath math="F_i = \mathfrak{m}_1 \cdots \mathfrak{m}_i M" /> とおくと <InlineMath math="F_n = 0" /> である。<InlineMath math="F_{i-1}/F_i" /> は <InlineMath math="\mathfrak{m}_i" /> で消されるので、体 <InlineMath math="A/\mathfrak{m}_i" /> 上のベクトル空間である。ベクトル空間では、どちらの鎖条件も有限次元と同値である。鎖条件は部分加群と商加群に分けて調べられるので、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の仮定は特別に見えますが、次の節で、アルティン環全体に対して成り立つことがわかります。具体例で確かめておきます。</p>

            <ContentBox type="example" title="Example 1.3-4 (べき零な剰余環)">
                <p><InlineMath math="A = k[x]/(x^3)" /> の極大イデアルは <InlineMath math="\mathfrak{m} = (x)" /> だけで、<InlineMath math="\mathfrak{m}^3 = 0" /> である。<InlineMath math="A \supset (x) \supset (x^2) \supset 0" /> が組成列で、各商は <InlineMath math="k" /> に同型である。よって <InlineMath math="\ell(A) = 3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">長さは、第8章の次元論で、局所環の大きさを測る道具になります。名前の似た次元との違いを注意しておきます。</p>

            <ContentBox type="remark" title="長さと次元の違い">
                <p><InlineMath math="\mathbb{Z}/12" /> は体を含まないので「次元」は定義できませんが、長さは定義できます。長さは、ベクトル空間の次元を一般の加群に広げた量です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、降鎖条件と長さを調べました。次の節では、アルティン環の構造を完全に決定します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>降鎖条件を満たす加群がアルティン加群である。</li>
                    <li>アルティン環の素イデアルはすべて極大で、有限個である。</li>
                    <li>長さは組成列の段数で、短完全列に関して加法的である。</li>
                    <li>極大イデアルの積で消える加群では、昇鎖条件と降鎖条件は同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
