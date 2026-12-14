import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function Uniqueness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数の素因数分解は一意でしたが、準素分解は一般には一意ではありません。それでも、まったく勝手に変わるわけではありません。</p>

            <p className="leading-relaxed">現れる素イデアルと、その中で極小な素イデアルに属する成分は、一意に定まります。この節ではこの 2 つを示し、加群の言葉に言い換えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 つの一意性定理</h2>

            <ContentBox type="theorem" title="Theorem 3.3-1 (第一一意性定理)">
                <p><InlineMath math="\displaystyle I = \bigcap_{i=1}^r \mathfrak{q}_i" /> を最短準素分解、<InlineMath math="\mathfrak{p}_i = \sqrt{\mathfrak{q}_i}" /> とする。このとき <InlineMath math="\{ \mathfrak{p}_1, \ldots, \mathfrak{p}_r \}" /> は、<InlineMath math="\sqrt{(I : x)}" />（<InlineMath math="x \in A" />）の形の素イデアル全体に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle (I : x) = \bigcap (\mathfrak{q}_i : x)" /> なので、Lemma 3.1-1 により <InlineMath math="\displaystyle \sqrt{(I : x)} = \bigcap_{x \notin \mathfrak{q}_i} \mathfrak{p}_i" /> である。これが素イデアル <InlineMath math="\mathfrak{p}" /> なら、<InlineMath math="\mathfrak{p}" /> は有限個の素イデアルの共通部分なので、ある <InlineMath math="\mathfrak{p}_i" /> に等しい。</p>
                <p className="mt-2">逆に各 <InlineMath math="i" /> について、最短性により <InlineMath math="\displaystyle x \in \bigcap_{j \neq i} \mathfrak{q}_j" /> で <InlineMath math="x \notin \mathfrak{q}_i" /> となる元がある。このとき <InlineMath math="\sqrt{(I : x)} = \mathfrak{p}_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第一の定理は、分解に現れる根基の組が、分解の仕方によらないことです。証明では、商イデアルの根基として、これらの素イデアルを取り出します。</p>

            <p className="leading-relaxed">この定理により、次の定義は分解によりません。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (随伴素イデアルと孤立成分)">
                <p>第一一意性定理の <InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> を <InlineMath math="I" /> の<b>随伴素イデアル</b>という。そのうち包含関係で極小なものを<b>孤立素イデアル</b>、そうでないものを<b>非孤立素イデアル（embedded prime）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (非孤立成分をもつ例)">
                <p><InlineMath math="I = (x^2, x y) \subset k[x, y]" /> は <InlineMath math="I = (x) \cap (x^2, y)" /> と分解できる。随伴素イデアルは <InlineMath math="(x)" /> と <InlineMath math="(x, y)" /> で、<InlineMath math="(x)" /> は孤立、<InlineMath math="(x, y)" /> は非孤立である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<><InlineMath math="(x^2, x y)" /> の随伴素イデアル。直線の上の原点に、非孤立な成分がある</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">素イデアルのうち、ほかを含まない極小なものを孤立素イデアルといいます。これに属する成分は、局所化の考えで元のイデアルから直接取り出せるので、分解によりません。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (第二一意性定理)">
                <p><InlineMath math="\mathfrak{p}_i" /> が <InlineMath math="I" /> の孤立素イデアルならば、対応する成分は次の形で、分解の選び方によらない。</p>
                <BlockMath math="\mathfrak{q}_i = \{ a \mid s a \in I \text{ for some } s \notin \mathfrak{p}_i \}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s a \in I \subset \mathfrak{q}_i" /> で <InlineMath math="s \notin \mathfrak{p}_i" /> なら <InlineMath math="a \in \mathfrak{q}_i" /> である。逆に <InlineMath math="a \in \mathfrak{q}_i" /> とする。<InlineMath math="j \neq i" /> では、<InlineMath math="\mathfrak{p}_i" /> が極小なので <InlineMath math="\mathfrak{p}_j \not\subset \mathfrak{p}_i" /> で、<InlineMath math="\mathfrak{q}_j \subset \mathfrak{p}_i" /> なら <InlineMath math="\mathfrak{p}_j \subset \mathfrak{p}_i" /> となる。よって <InlineMath math="s_j \in \mathfrak{q}_j \setminus \mathfrak{p}_i" /> がとれる。<InlineMath math="\displaystyle s = \prod_{j \neq i} s_j" /> は <InlineMath math="\mathfrak{p}_i" /> に入らず、<InlineMath math="s a \in I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一方、ほかの素イデアルを含む非孤立の成分は一意ではありません。幾何学では、ある成分の中に埋もれた点にあたります。実際に異なる分解を作ります。</p>

            <ContentBox type="example" title="Example 3.3-2 (非孤立成分の非一意性)">
                <p><InlineMath math="(x^2, x y) = (x) \cap (x^2, y) = (x) \cap (x^2, x y, y^2)" /> である。<InlineMath math="(x)" /> 成分は共通だが、<InlineMath math="(x, y)" /> 準素な成分は異なる。さらに <InlineMath math="(x) \cap (x^2, y + c x)" />（<InlineMath math="c \in k" />）もすべて分解を与える。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">加群の随伴素イデアル</h2>

            <p className="leading-relaxed">随伴素イデアルは、加群の言葉で考えると扱いやすくなります。元を 1 つ消すイデアルとして現れる素イデアルです。以下、<InlineMath math="A" /> をネーター環、<InlineMath math="M" /> を <InlineMath math="A" /> 加群とします。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (随伴素イデアル)">
                <p>素イデアル <InlineMath math="\mathfrak{p}" /> が、ある <InlineMath math="m \in M" /> の零化イデアル <InlineMath math="\mathrm{Ann}(m)" /> に等しいとき、<InlineMath math="\mathfrak{p}" /> を <InlineMath math="M" /> の<b>随伴素イデアル</b>といい、その全体を <InlineMath math="\mathrm{Ass}(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (随伴素イデアルの例)">
                <p>(1) <InlineMath math="\mathrm{Ass}(\mathbb{Z}/12) = \{ (2), (3) \}" /> である。<InlineMath math="6" /> と <InlineMath math="4" /> の零化イデアルがそれぞれ <InlineMath math="(2)" />、<InlineMath math="(3)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="M = k[x, y]/(x^2, x y)" /> では、<InlineMath math="\mathrm{Ann}(x) = (x, y)" />、<InlineMath math="\mathrm{Ann}(y) = (x)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この定義の利点は、零因子との関係が直接見えることです。零因子の全体はイデアルとは限りませんが、随伴素イデアルの和集合として表せます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (零因子と随伴素イデアル)">
                <p><InlineMath math="A" /> をネーター環、<InlineMath math="M" /> を <InlineMath math="A" /> 加群とする。</p>
                <p className="mt-2">(1) <InlineMath math="M \neq 0" /> なら <InlineMath math="\mathrm{Ass}(M) \neq \emptyset" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="M" /> の零因子（ある <InlineMath math="m \neq 0" /> で <InlineMath math="a m = 0" /> となる <InlineMath math="a" />）の全体は、<InlineMath math="\displaystyle \bigcup_{\mathfrak{p} \in \mathrm{Ass}(M)} \mathfrak{p}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Ann}(m)" />（<InlineMath math="m \neq 0" />）のうち極大なもの <InlineMath math="\mathfrak{p}" /> をとる。<InlineMath math="a b \in \mathfrak{p}" /> で <InlineMath math="b \notin \mathfrak{p}" /> なら、<InlineMath math="b m \neq 0" /> で <InlineMath math="\mathrm{Ann}(b m) \supset \mathfrak{p}" /> なので、極大性から等しい。<InlineMath math="a \in \mathrm{Ann}(b m)" /> より <InlineMath math="a \in \mathfrak{p}" /> である。よって (1) が従う。</p>
                <p className="mt-2">(2) 随伴素イデアルの元は零因子である。逆に <InlineMath math="a m = 0" />（<InlineMath math="m \neq 0" />）なら、<InlineMath math="\mathrm{Ann}(m)" /> を含む極大な零化イデアルは <InlineMath math="\mathrm{Ass}(M)" /> に属し、<InlineMath math="a" /> を含む。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限生成加群の随伴素イデアルは有限個です。加群を小さい部品に分けて示します。部品に分けたとき、随伴素イデアルがどう振る舞うかを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (短完全列と随伴素)">
                <p><InlineMath math="0 \to M' \to M \to M'' \to 0" /> を完全列とすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{Ass}(M) \subset \mathrm{Ass}(M') \cup \mathrm{Ass}(M'')" />
                <p className="mt-2">また、素イデアル <InlineMath math="\mathfrak{p}" /> について <InlineMath math="\mathrm{Ass}(A/\mathfrak{p}) = \{ \mathfrak{p} \}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A/\mathfrak{p}" /> の <InlineMath math="0" /> でない元の零化イデアルは <InlineMath math="\mathfrak{p}" /> である。<InlineMath math="\mathfrak{p} = \mathrm{Ann}(m)" /> とすると <InlineMath math="A m \cong A/\mathfrak{p}" /> である。<InlineMath math="A m \cap M' = 0" /> なら <InlineMath math="A m" /> は <InlineMath math="M''" /> に埋め込まれ、<InlineMath math="\mathfrak{p} \in \mathrm{Ass}(M'')" /> である。そうでなければ <InlineMath math="0 \neq n \in A m \cap M'" /> があり、<InlineMath math="\mathrm{Ann}(n) = \mathfrak{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題と昇鎖条件を組み合わせると、有限生成加群は、剰余環 <InlineMath math="A/\mathfrak{p}" /> の形の部品を積み重ねたものになることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 3.3-4 (素イデアル濾過と有限性)">
                <p><InlineMath math="A" /> をネーター環、<InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群とする。部分加群の列 <InlineMath math="0 = M_0 \subset \cdots \subset M_r = M" /> で、<InlineMath math="M_i/M_{i-1} \cong A/\mathfrak{p}_i" />（<InlineMath math="\mathfrak{p}_i" /> は素イデアル）となるものがあり、<InlineMath math="\mathrm{Ass}(M) \subset \{ \mathfrak{p}_1, \ldots, \mathfrak{p}_r \}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_{i-1} \neq M" /> なら、Theorem 3.3-3 により <InlineMath math="M/M_{i-1}" /> は <InlineMath math="A/\mathfrak{p}_i" /> と同型な部分加群をもつ。その逆像を <InlineMath math="M_i" /> とする。<InlineMath math="M" /> はネーター加群なので、列は有限で終わる。包含は Lemma 3.3-1 を順に使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで 2 つの定義がそろいました。イデアルの準素分解から定めた随伴素イデアルと、加群の言葉で定めたものは一致します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-5 (2 つの定義の一致)">
                <p><InlineMath math="A" /> をネーター環とすると、<InlineMath math="I" /> の随伴素イデアルの全体は <InlineMath math="\mathrm{Ass}(A/I)" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{p} = (I : x)" /> が素なら <InlineMath math="\sqrt{(I : x)} = \mathfrak{p}" /> なので、Theorem 3.3-1 により随伴素である。</p>
                <p className="mt-2">逆に <InlineMath math="\mathfrak{p}_i" /> に対し、<InlineMath math="\displaystyle x \in \bigcap_{j \neq i} \mathfrak{q}_j" /> で <InlineMath math="x \notin \mathfrak{q}_i" /> をとると、<InlineMath math="(I : x)" /> は <InlineMath math="\mathfrak{p}_i" /> 準素である。<InlineMath math="\mathfrak{p}_i" /> は有限生成なので <InlineMath math="\mathfrak{p}_i^n x \subset I" /> となる <InlineMath math="n" /> がある。<InlineMath math="n" /> を最小にとり、<InlineMath math="y \in \mathfrak{p}_i^{n-1} x" /> で <InlineMath math="y \notin I" /> をとると <InlineMath math="\mathfrak{p}_i \subset (I : y)" /> である。<InlineMath math="y \notin \mathfrak{q}_i" /> なので <InlineMath math="(I : y) = (\mathfrak{q}_i : y) \subset \mathfrak{p}_i" /> である。よって <InlineMath math="(I : y) = \mathfrak{p}_i" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">随伴素イデアルは、後で正則列と深さを調べるときの中心的な道具になります。零因子の判定との関係を整理します。</p>

            <ContentBox type="remark" title="零因子の判定">
                <p>有限生成加群 <InlineMath math="M" /> では、元 <InlineMath math="a" /> が零因子でないことは、<InlineMath math="a" /> が有限個の素イデアルのどれにも入らないことと同値です。素イデアル回避と組み合わせると、正則元の存在を調べられます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、分解の一意性の範囲を明らかにし、随伴素イデアルを加群の言葉で捉えました。次の節では、具体的な分解を計算します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最短準素分解の根基（随伴素イデアル）は分解によらない。</li>
                    <li>孤立素イデアルに属する成分は一意だが、非孤立成分は一意でない。</li>
                    <li>ネーター環上の有限生成加群の随伴素イデアルは有限個で、その和集合が零因子の全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
