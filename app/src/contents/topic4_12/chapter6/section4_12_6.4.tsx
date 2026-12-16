import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FaithfulFlatness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">平坦な加群とのテンソル積は完全性を保ちますが、<InlineMath math="0" /> でない加群を <InlineMath math="0" /> にしてしまうことがあります。分数体とのテンソル積がその例です。</p>

            <p className="leading-relaxed">そこで、テンソルして <InlineMath math="0" /> になるのは <InlineMath math="0" /> だけ、という性質を加えます。この性質があると、拡大の上で調べたことから、元の環の性質を取り戻せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">忠実平坦性</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (忠実平坦)">
                <p>平坦な <InlineMath math="A" /> 加群 <InlineMath math="M" /> が、<InlineMath math="N \otimes M = 0" /> ならば <InlineMath math="N = 0" /> という条件を満たすとき、<InlineMath math="M" /> を<b>忠実平坦（faithfully flat）</b>という。環の準同型 <InlineMath math="A \to B" /> は、<InlineMath math="B" /> が忠実平坦 <InlineMath math="A" /> 加群のとき忠実平坦という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (忠実平坦な拡大)">
                <p>(1) <InlineMath math="A \to A[x]" /> は忠実平坦である。<InlineMath math="N \otimes A[x] = N[x]" /> だからである。</p>
                <p className="mt-2">(2) <InlineMath math="(f_1, \ldots, f_n) = A" /> のとき、<InlineMath math="\displaystyle A \to \prod A_{f_i}" /> は忠実平坦である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z} \to \mathbb{Q}" /> は平坦だが忠実でない。<InlineMath math="\mathbb{Z}/2 \otimes \mathbb{Q} = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">忠実平坦性は、いくつかの条件と同値です。完全性を「反映する」という形や、極大イデアルを使う形があります。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (忠実平坦性の同値条件)">
                <p>平坦な <InlineMath math="A" /> 加群 <InlineMath math="M" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="M" /> は忠実平坦である。</p>
                <p className="mt-2">(2) 列 <InlineMath math="N' \to N \to N''" /> が完全であることと、<InlineMath math="\otimes M" /> した列が完全であることは同値である。</p>
                <p className="mt-2">(3) すべての極大イデアル <InlineMath math="\mathfrak{m}" /> で <InlineMath math="\mathfrak{m} M \neq M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (3)：<InlineMath math="M/\mathfrak{m}M \cong A/\mathfrak{m} \otimes M \neq 0" /> である。</p>
                <p className="mt-2">(3) から (1)：<InlineMath math="N \neq 0" /> なら、<InlineMath math="x \neq 0" /> で <InlineMath math="A x \cong A/I" /> となり、<InlineMath math="I" /> は極大イデアル <InlineMath math="\mathfrak{m}" /> に含まれる。<InlineMath math="A/I \otimes M" /> は <InlineMath math="M/\mathfrak{m}M" /> へ全射するので <InlineMath math="0" /> でなく、平坦性により <InlineMath math="N \otimes M" /> に埋め込まれる。</p>
                <p className="mt-2">(1) から (2)：<InlineMath math="\otimes M" /> した列の完全性から、合成の像 <InlineMath math="H" /> は <InlineMath math="H \otimes M = 0" /> となり、次にホモロジーも <InlineMath math="0" /> になる（平坦性によりホモロジーは <InlineMath math="\otimes M" /> と交換する）。逆向きは平坦性である。</p>
                <p className="mt-2">(2) から (1)：列 <InlineMath math="0 \to N \to 0" /> に使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">環の拡大の場合は、素イデアルの言葉で言い換えられます。どの素イデアルの上にも素イデアルがある、という幾何学的な条件です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (素イデアルの全射性)">
                <p><InlineMath math="f : A \to B" /> が平坦な環準同型のとき、忠実平坦であることは、すべての素イデアル <InlineMath math="\mathfrak{p} \subset A" /> の上に <InlineMath math="B" /> の素イデアルがあることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>忠実平坦なら、<InlineMath math="K" /> を <InlineMath math="A/\mathfrak{p}" /> の商体とすると <InlineMath math="B \otimes_A K \neq 0" /> なので素イデアルがある。その引き戻しは <InlineMath math="\mathfrak{p}" /> を含み、<InlineMath math="A \setminus \mathfrak{p}" /> の元は <InlineMath math="K" /> で可逆なので、<InlineMath math="\mathfrak{p}" /> に等しい。逆に、素イデアルが上にあるなら <InlineMath math="\mathfrak{m} B \neq B" /> なので、Theorem 6.4-1 (3) による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけを局所化と組み合わせると、平坦な拡大で下降定理が成り立ちます。整拡大の場合とは違う仮定から、同じ結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (平坦拡大の下降定理)">
                <p><InlineMath math="B" /> を平坦 <InlineMath math="A" /> 代数、<InlineMath math="\mathfrak{p}' \subset \mathfrak{p}" /> を <InlineMath math="A" /> の素イデアル、<InlineMath math="\mathfrak{q}" /> を <InlineMath math="\mathfrak{p}" /> の上の素イデアルとする。このとき <InlineMath math="\mathfrak{p}'" /> の上の素イデアル <InlineMath math="\mathfrak{q}' \subset \mathfrak{q}" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_{\mathfrak{p}} \to B_{\mathfrak{q}}" /> は、平坦な局所準同型である。<InlineMath math="\mathfrak{p}A_{\mathfrak{p}} B_{\mathfrak{q}} \neq B_{\mathfrak{q}}" /> なので忠実平坦で、Theorem 6.4-2 により <InlineMath math="\mathfrak{p}' A_{\mathfrak{p}}" /> の上の素イデアルがある。<InlineMath math="B" /> に引き戻すと <InlineMath math="\mathfrak{q}'" /> が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">降下</h2>

            <p className="leading-relaxed">忠実平坦な拡大の上の情報から、元の加群を復元できます。大きい環に移した加群の中から、元の加群から来た部分を見分ける方法があるのです。その基本が次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-3 (アミツール複体の完全性)">
                <p><InlineMath math="A \to B" /> を忠実平坦、<InlineMath math="M" /> を <InlineMath math="A" /> 加群とすると、次の列は完全である。</p>
                <BlockMath math="0 \to M \to B \otimes M \to B \otimes B \otimes M" />
                <p className="mt-2">写像は <InlineMath math="m \mapsto 1 \otimes m" /> と <InlineMath math="b \otimes m \mapsto b \otimes 1 \otimes m - 1 \otimes b \otimes m" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>忠実平坦性により、<InlineMath math="B" /> をテンソルした列の完全性を示せばよい。<InlineMath math="s(c \otimes b \otimes m) = c b \otimes m" />、<InlineMath math="t(c \otimes b \otimes b' \otimes m) = c b \otimes b' \otimes m" /> とおく。テンソル後の写像を <InlineMath math="\eta'" />、<InlineMath math="d'" /> とすると <InlineMath math="s \eta' = \mathrm{id}" /> なので <InlineMath math="\eta'" /> は単射である。また <InlineMath math="t d' z = \eta' s z - z" /> が成り立つので、<InlineMath math="d' z = 0" /> なら <InlineMath math="z = \eta' s z" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を使うと、有限性やネーター性が降下します。大きい環で確かめられた性質が、元の環でも成り立つのです。</p>

            <ContentBox type="corollary" title="Corollary 6.4-2 (性質の降下)">
                <p><InlineMath math="A \to B" /> を忠実平坦とする。</p>
                <p className="mt-2">(1) <InlineMath math="B \otimes M" /> が有限生成 <InlineMath math="B" /> 加群なら、<InlineMath math="M" /> は有限生成である。</p>
                <p className="mt-2">(2) イデアル <InlineMath math="I" /> について、<InlineMath math="I B \cap A = I" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="B" /> がネーター環なら、<InlineMath math="A" /> はネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 生成元に現れる有限個の <InlineMath math="M" /> の元が生成する部分加群を <InlineMath math="N" /> とすると、<InlineMath math="B \otimes (M/N) = 0" /> なので <InlineMath math="M = N" /> である。</p>
                <p className="mt-2">(2) Theorem 6.4-3 で <InlineMath math="M = A/I" /> とすると <InlineMath math="A/I \to B/IB" /> は単射である。</p>
                <p className="mt-2">(3) <InlineMath math="A" /> のイデアルの昇鎖 <InlineMath math="I_n" /> に対し、<InlineMath math="I_n B" /> は止まる。(2) より <InlineMath math="I_n" /> も止まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">忠実平坦性は、幾何学の貼り合わせの一般化です。開集合で覆って調べる方法が、その特別な場合になります。</p>

            <ContentBox type="example" title="Example 6.4-2 (開被覆への降下)">
                <p><InlineMath math="(f_1, \ldots, f_n) = A" />、<InlineMath math="\displaystyle B = \prod A_{f_i}" /> とすると、定理の完全性は「各 <InlineMath math="A_{f_i}" /> の元が重なりの上で一致すれば、<InlineMath math="A" /> の元が 1 つに定まる」という貼り合わせの条件である。</p>
            </ContentBox>

            <p className="leading-relaxed">このように基底を変えて調べる考え方は、降下理論とよばれ、代数幾何の基本の手法です。</p>

            <ContentBox type="remark" title="降下理論">
                <p>加群の場合、拡大の上の加群と貼り合わせの同型の条件から、元の加群が復元できます（忠実平坦降下）。代数幾何では、体の拡大や開被覆で問題を簡単にしてから、この降下で元に戻します。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、テンソル積、平坦性、忠実平坦性を調べました。次の章では、環の上に位相を入れて、完備化を考えます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>忠実平坦性は、平坦性に「<InlineMath math="\otimes" /> して <InlineMath math="0" /> なら <InlineMath math="0" />」を加えた条件である。</li>
                    <li>環の平坦拡大が忠実平坦であることは、素イデアルの対応が全射であることと同値である。</li>
                    <li>平坦な拡大では下降定理が成り立つ。</li>
                    <li>忠実平坦な拡大の上の情報から、元の加群や性質を降下できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
