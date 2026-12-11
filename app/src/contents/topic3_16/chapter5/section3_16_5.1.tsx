import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_1_1, Fig5_1_9 } from '../figures/Figures';

export default function DiagramsAndCones() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">直積、共通部分、方程式の解の集合。これらは別々の構成に見えますが、「いくつかの対象と射が与えられたとき、それらと整合する普遍的な対象を作る」という共通の形をしています。本節では、その材料となる図式と錐を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">図式</h2>
            <p className="leading-relaxed">まず「いくつかの対象と射」を、関手として表します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (図式)">
                <p>小圏 <InlineMath math="\mathcal{J}" /> から圏 <InlineMath math="\mathcal{C}" /> への関手 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> を、<InlineMath math="\mathcal{J}" /> 型の<b>図式（diagram）</b>という。<InlineMath math="\mathcal{J}" /> を<b>添字圏（index category、shape）</b>という。<InlineMath math="D(j)" /> を <InlineMath math="D_j" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (代表的な図式)">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathcal{J}" /> が2対象の離散圏：図式は対象の組 <InlineMath math="A, B" /> である。</li>
                    <li><InlineMath math="\mathcal{J}" /> が平行な2本の射 <InlineMath math="\bullet \rightrightarrows \bullet" />：図式は <InlineMath math="f, g \colon A \to B" /> である。</li>
                    <li><InlineMath math="\mathcal{J}" /> が <InlineMath math="\bullet \to \bullet \leftarrow \bullet" />：図式は <InlineMath math="A \xrightarrow{f} C \xleftarrow{g} B" /> である。</li>
                    <li><InlineMath math="\mathcal{J}" /> が順序集合 <InlineMath math="\{0 \leq 1 \leq 2 \leq \cdots\}" />：図式は列 <InlineMath math="X_0 \to X_1 \to X_2 \to \cdots" /> である。</li>
                </ul>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>図式の代表的な形。</>}>
                <Fig5_1_1 />
            </Figure>
            <p className="leading-relaxed">添字圏の恒等射と合成は、<InlineMath math="D" /> が関手であることにより自動的に対応します。そのため、図を描くときは恒等射と合成で得られる射を省きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">錐と余錐</h2>
            <p className="leading-relaxed">次に、図式全体と「整合する」対象を定めます。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (錐・余錐)">
                <p>図式 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> の上の<b>錐（cone）</b>とは、<b>頂点（apex、vertex）</b>と呼ぶ対象 <InlineMath math="N" /> と、射の族 <InlineMath math="\lambda_j \colon N \to D_j" /> の組で、<InlineMath math="\mathcal{J}" /> の任意の射 <InlineMath math="\alpha \colon j \to k" /> について次を満たすものである。</p>
                <BlockMath math="D(\alpha) \circ \lambda_j = \lambda_k" />
                <p>双対に、<b>余錐（cocone）</b>とは、対象 <InlineMath math="N" /> と射の族 <InlineMath math="\lambda_j \colon D_j \to N" /> の組で、次を満たすものである。</p>
                <BlockMath math="\lambda_k \circ D(\alpha) = \lambda_j" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (錐の具体例)">
                <p>離散な図式 <InlineMath math="A, B" /> の上の錐は、条件がないので、任意の射の組 <InlineMath math="A \leftarrow N \rightarrow B" /> である。図式 <InlineMath math="f, g \colon A \to B" /> の上の錐は、射 <InlineMath math="a \colon N \to A" /> と <InlineMath math="b \colon N \to B" /> で <InlineMath math="f a = b = g a" /> を満たすもの、つまり <InlineMath math="f a = g a" /> を満たす射 <InlineMath math="a" /> 1本で決まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (順序集合における錐)">
                <p>前順序集合 <InlineMath math="P" /> の図式は、元の族 <InlineMath math="(a_j)" /> である。錐の頂点は、すべての <InlineMath math="j" /> で <InlineMath math="x \leq a_j" /> となる元 <InlineMath math="x" />、すなわち下界である。余錐の頂点は上界である。条件の等式は、<InlineMath math="P" /> では射が高々1本なので自動的に成り立つ。</p>
            </ContentBox>

            <Figure label="Figure 5.1-2" caption={<>図式に対する錐。一般の場合を示した。</>}>
                <Fig5_1_9 />
            </Figure>
            <p className="leading-relaxed">錐の条件は、自然性の条件と同じ形をしています。実際、定値関手を使うと、錐は自然変換そのものになります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (錐は定値関手からの自然変換)">
                <p><InlineMath math="\Delta_N \colon \mathcal{J} \to \mathcal{C}" /> を <InlineMath math="N" /> の定値関手とする。次が成り立つ。</p>
                <p>(1) 頂点 <InlineMath math="N" /> の錐は、自然変換 <InlineMath math="\Delta_N \Rightarrow D" /> にほかならない。</p>
                <p>(2) 頂点 <InlineMath math="N" /> の余錐は、自然変換 <InlineMath math="D \Rightarrow \Delta_N" /> にほかならない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 自然変換 <InlineMath math="\lambda \colon \Delta_N \Rightarrow D" /> の自然性は、<InlineMath math="D(\alpha) \lambda_j = \lambda_k\, \Delta_N(\alpha)" /> である。<InlineMath math="\Delta_N(\alpha) = \mathrm{id}_N" /> なので、これは錐の条件である。</p>
                <p>(2) 同様に、自然性 <InlineMath math="\Delta_N(\alpha) \lambda_j = \lambda_k D(\alpha)" /> は余錐の条件である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">頂点を動かすと、錐の全体は反変関手になります。<InlineMath math="\mathrm{Cone}(N, D)" /> を、頂点 <InlineMath math="N" /> の <InlineMath math="D" /> の上の錐の全体とします。射 <InlineMath math="u \colon M \to N" /> と錐 <InlineMath math="\lambda" /> に対し、<InlineMath math="\lambda u = (\lambda_j u)_j" /> は頂点 <InlineMath math="M" /> の錐です。実際、<InlineMath math="D(\alpha) \lambda_j u = \lambda_k u" /> が成り立ちます。この対応により <InlineMath math="\mathrm{Cone}(-, D) \colon \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}" /> が定まります。</p>

            <ContentBox type="example" title="Example 5.1-4 (1点集合からの錐)">
                <p><InlineMath math="\mathbf{Set}" /> の図式 <InlineMath math="D" /> について、頂点が1点集合の錐は、元の族 <InlineMath math="x_j \in D_j" /> で、すべての <InlineMath math="\alpha \colon j \to k" /> について <InlineMath math="D(\alpha)(x_j) = x_k" /> を満たすものと同じである。このような族を<b>整合的な族（compatible family）</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">次節で見るように、この整合的な族の全体が <InlineMath math="\mathbf{Set}" /> の極限になります。</p>

            <ContentBox type="remark" title="図式という言葉">
                <p>日常の意味の「図式」は絵ですが、ここでの図式は関手です。添字圏が「絵の形」を指定し、関手がその形の各頂点と矢印に中身を入れます。形と中身を分けることで、すべての構成を一つの定義にまとめられます。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、錐の中で最も普遍的なものとして、極限を定義します。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>図式は、小さな添字圏からの関手である。</li>
                    <li>錐は、頂点から図式の各対象への整合的な射の族である。</li>
                    <li>錐は定値関手からの自然変換と同じである。</li>
                    <li><InlineMath math="\mathrm{Cone}(-, D)" /> は反変関手である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
