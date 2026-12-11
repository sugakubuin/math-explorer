import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function Limits() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">錐は一般に無数にあります。その中で、ほかのすべての錐がそれを一意に経由するような錐が、極限です。直積や解の集合は、すべて極限の例になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の定義</h2>
            <p className="leading-relaxed">普遍性による定義の形は、§4.1 の普遍元と同じです。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (極限)">
                <p>図式 <InlineMath math="D \colon \mathcal{J} \to \mathcal{C}" /> の<b>極限（limit、射影極限、逆極限）</b>とは、次の性質をもつ錐 <InlineMath math="(L, \pi)" /> である。任意の錐 <InlineMath math="(N, \lambda)" /> に対し、すべての <InlineMath math="j" /> で次を満たす射 <InlineMath math="u \colon N \to L" /> がただ1つ存在する。</p>
                <BlockMath math="\pi_j \circ u = \lambda_j" />
                <p>このような錐を<b>極限錐（limit cone）</b>といい、頂点 <InlineMath math="L" /> を <InlineMath math="\displaystyle \lim D" /> または <InlineMath math="\displaystyle \varprojlim D" /> と書く。<InlineMath math="\pi_j" /> を<b>射影（projection）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (順序集合における極限)">
                <p>前順序集合では、錐の頂点は下界である。極限は、すべての下界以上である下界、すなわち下限である。実数の順序では <InlineMath math="\inf" /> が極限であり、べき集合の包含順序では共通部分が極限である。</p>
            </ContentBox>
            <p className="leading-relaxed">極限は <InlineMath math="\mathrm{Cone}(-, D)" /> の普遍元です。そこで、一意性はただちに従います。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (極限の一意性)">
                <p>図式 <InlineMath math="D" /> の2つの極限錐 <InlineMath math="(L, \pi)" />、<InlineMath math="(L', \pi')" /> に対し、<InlineMath math="\pi'_j u = \pi_j" /> を満たす同型射 <InlineMath math="u \colon L \to L'" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極限の定義は、<InlineMath math="(L, \pi)" /> が関手 <InlineMath math="\mathrm{Cone}(-, D)" /> の普遍元であることを述べている。反変関手なので <InlineMath math="\mathcal{C}^{\mathrm{op}}" /> で考え、Proposition 4.1-2 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な極限</h2>
            <p className="leading-relaxed">添字圏の形ごとに、名前のついた極限があります。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (終対象・直積・等化子・引き戻し)">
                <ul className="list-disc list-inside space-y-1">
                    <li>空の図式の極限を<b>終対象（terminal object）</b>という。どの対象からも射がちょうど1つある対象である。</li>
                    <li>離散な図式 <InlineMath math="(A_j)" /> の極限を<b>直積（product、積）</b>といい、<InlineMath math="\displaystyle \prod_j A_j" /> と書く。2つの場合は <InlineMath math="A \times B" /> である。</li>
                    <li>平行な射 <InlineMath math="f, g \colon A \to B" /> の極限を<b>等化子（equalizer、イコライザ）</b> <InlineMath math="\mathrm{Eq}(f, g)" /> という。射 <InlineMath math="e \colon E \to A" /> で <InlineMath math="f e = g e" /> を満たし、普遍的なものである。</li>
                    <li><InlineMath math="A \xrightarrow{f} C \xleftarrow{g} B" /> の極限を<b>引き戻し（pullback、ファイバー積 fiber product）</b> <InlineMath math="A \times_C B" /> という。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (集合の圏の場合)">
                <p><InlineMath math="\mathbf{Set}" /> の終対象は1点集合、直積は通常の直積である。等化子と引き戻しは次の集合である。</p>
                <BlockMath math="\begin{aligned} \mathrm{Eq}(f, g) &= \{a \in A \mid f(a) = g(a)\}, \\ A \times_C B &= \{(a, b) \mid f(a) = g(b)\} \end{aligned}" />
                <p>等化子の普遍性は、<InlineMath math="f u = g u" /> を満たす写像 <InlineMath math="u" /> の値が必ずこの部分集合に入ることから従う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (群と位相空間の場合)">
                <p><InlineMath math="\mathbf{Grp}" /> の直積は直積群、<InlineMath math="\mathbf{Top}" /> の直積は直積位相をもつ直積である。<InlineMath math="\mathbf{Ab}" /> で <InlineMath math="f" /> と零写像の等化子は、<InlineMath math="\ker f" /> の包含である。引き戻しで <InlineMath math="B" /> を <InlineMath math="C" /> の部分集合とし <InlineMath math="g" /> を包含とすると、<InlineMath math="A \times_C B" /> は逆像 <InlineMath math="f^{-1}(B)" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>直積・等化子・引き戻しの普遍性。一般の場合を示した。</>}>
                <Fig5_2_2 />
            </Figure>
            <p className="leading-relaxed">等化子の射は、いつもモノ射になります。</p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (等化子と引き戻しのモノ射)">
                <p>次が成り立つ。</p>
                <p>(1) 等化子 <InlineMath math="e \colon E \to A" /> はモノ射である。</p>
                <p>(2) 引き戻しの射影 <InlineMath math="p \colon A \times_C B \to A" />、<InlineMath math="q \colon A \times_C B \to B" /> について、<InlineMath math="g" /> がモノ射ならば <InlineMath math="p" /> もモノ射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="e x = e y" /> とする。射 <InlineMath math="a = e x" /> は <InlineMath math="f a = g a" /> を満たすので、<InlineMath math="e u = a" /> となる <InlineMath math="u" /> はただ1つである。<InlineMath math="x, y" /> はともにこれを満たすので <InlineMath math="x = y" /> である。</p>
                <p>(2) <InlineMath math="p x = p y" /> とする。<InlineMath math="g q x = f p x = f p y = g q y" /> で、<InlineMath math="g" /> がモノ射なので <InlineMath math="q x = q y" /> である。2つの射影で一致する射は、普遍性の一意性により等しい。よって <InlineMath math="x = y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の存在</h2>
            <p className="leading-relaxed">どの圏にもすべての極限があるとは限りません。しかし、直積と等化子があれば、ほかの極限はそこから組み立てられます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (直積と等化子による極限の構成)">
                <p>圏 <InlineMath math="\mathcal{C}" /> がすべての小さい直積と等化子をもてば、<InlineMath math="\mathcal{C}" /> はすべての小さい図式の極限をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>図式 <InlineMath math="D" /> に対し、<InlineMath math="\displaystyle P = \prod_j D_j" /> と、<InlineMath math="\mathcal{J}" /> の射 <InlineMath math="\alpha" /> 全体にわたる <InlineMath math="\displaystyle Q = \prod_{\alpha} D_{\mathrm{cod}\,\alpha}" /> をとる。ここで <InlineMath math="\mathrm{cod}\,\alpha" /> は <InlineMath math="\alpha" /> の終域である。2つの射 <InlineMath math="s, t \colon P \to Q" /> を、<InlineMath math="\alpha \colon j \to k" /> の成分で次のように定める。</p>
                <BlockMath math="\begin{aligned} p_{\alpha}\, s &= \mathrm{pr}_k, \\ p_{\alpha}\, t &= D(\alpha)\, \mathrm{pr}_j \end{aligned}" />
                <p><InlineMath math="\mathrm{pr}" />、<InlineMath math="p" /> はそれぞれ <InlineMath math="P" />、<InlineMath math="Q" /> の射影である。<InlineMath math="e \colon L \to P" /> を <InlineMath math="s, t" /> の等化子とし、<InlineMath math="\pi_j = \mathrm{pr}_j e" /> とおく。射 <InlineMath math="u \colon N \to P" /> は族 <InlineMath math="\lambda_j = \mathrm{pr}_j u" /> と対応し、<InlineMath math="s u = t u" /> は錐の条件 <InlineMath math="\lambda_k = D(\alpha) \lambda_j" /> と同値である。よって <InlineMath math="(L, \pi)" /> は錐であり、任意の錐は <InlineMath math="L" /> をただ一通りに経由する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">すべての小さい図式の極限をもつ圏を<b>完備（complete）</b>であるといいます。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (集合の圏は完備)">
                <p><InlineMath math="\mathbf{Set}" /> は完備であり、図式 <InlineMath math="D" /> の極限は整合的な族の集合である。</p>
                <BlockMath math="\begin{aligned} \lim D = \bigl\{ (x_j) \in \textstyle\prod_j D_j \bigm| \\ D(\alpha)(x_j) = x_k \bigr\} \end{aligned}" />
                <p>ここで条件は <InlineMath math="\mathcal{J}" /> のすべての射 <InlineMath math="\alpha \colon j \to k" /> について課す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbf{Set}" /> には直積と等化子があるので、Theorem 5.2-1 を適用できる。構成した <InlineMath math="L" /> は、<InlineMath math="P" /> の元のうち <InlineMath math="s" /> と <InlineMath math="t" /> の値が一致するものの集合であり、これは上の式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">群や位相空間でも、同じ集合に自然な構造を入れると極限になります。</p>

            <ContentBox type="example" title="Example 5.2-4 (p 進整数)">
                <p>素数 <InlineMath math="p" /> について、順序の反対向きの図式 <InlineMath math="\cdots \to \mathbb{Z}/p^3 \to \mathbb{Z}/p^2 \to \mathbb{Z}/p" />（射は自然な還元）を考える。<InlineMath math="\mathbf{Ring}" /> における極限は、整合的な剰余の列 <InlineMath math="(x_n)" />、<InlineMath math="x_{n+1} \equiv x_n \pmod{p^n}" /> の全体である。これが<b>p 進整数環（ring of p-adic integers）</b> <InlineMath math="\mathbb{Z}_p" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<><InlineMath math="\mathbb{Z}_p" /> と、還元写像の列。</>}>
                <Fig5_2_1 />
            </Figure>
            <p className="leading-relaxed">この例からもわかるように、極限は代数的な対象を新しく作り出す手段でもあります。</p>

            <ContentBox type="remark" title="極限という名前">
                <p>「射影極限」「逆極限」という名前は、Example 5.2-4 のような列の極限に由来します。圏論の極限は、解析の数列の極限とは別の概念です。ただし、有限の情報の整合的な積み重ねで対象を定めるという点には、近似の考え方が表れています。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、射の向きを逆にした余極限を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極限は、すべての錐がただ一通りに経由する錐であり、同型を除き一意である。</li>
                    <li>終対象、直積、等化子、引き戻しは極限の例である。</li>
                    <li>直積と等化子があれば、すべての小さい極限が作れる。</li>
                    <li><InlineMath math="\mathbf{Set}" /> の極限は整合的な族の集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
