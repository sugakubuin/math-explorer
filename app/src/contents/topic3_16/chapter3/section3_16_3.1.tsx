import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function NaturalTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの関手 <InlineMath math="F, G" /> が同じ圏の間にあるとき、<InlineMath math="F" /> の結果を <InlineMath math="G" /> の結果へ移す方法を考えます。大切なのは、対象ごとにばらばらに射を選ぶのではなく、すべての対象にわたって整合的に選ぶことです。この整合性を表すのが自然変換です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然変換の定義</h2>
            <p className="leading-relaxed">整合性とは、「先に移してから変換する」ことと「変換してから移す」ことが一致する、という条件です。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (自然変換)">
                <p>関手 <InlineMath math="F, G \colon \mathcal{C} \to \mathcal{D}" /> の間の<b>自然変換（natural transformation）</b> <InlineMath math="\theta \colon F \Rightarrow G" /> とは、<InlineMath math="\mathcal{C}" /> の各対象 <InlineMath math="A" /> に射 <InlineMath math="\theta_A \colon FA \to GA" /> を対応させ、任意の射 <InlineMath math="f \colon A \to B" /> について次を満たすものである。</p>
                <BlockMath math="G f \circ \theta_A = \theta_B \circ F f" />
                <p><InlineMath math="\theta_A" /> を <InlineMath math="\theta" /> の <InlineMath math="A" /> における<b>成分（component）</b>といい、上の条件を<b>自然性（naturality）</b>という。自然性は、次の四角形が可換であることを意味する。</p>
                <BlockMath math="\begin{CD} FA @>{Ff}>> FB \\ @V{\theta_A}VV @VV{\theta_B}V \\ GA @>>{Gf}> GB \end{CD}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (順序集合の場合)">
                <p>単調写像 <InlineMath math="\varphi, \psi \colon P \to Q" /> を関手とみなす。成分 <InlineMath math="\theta_a \colon \varphi(a) \to \psi(a)" /> があるとは <InlineMath math="\varphi(a) \leq \psi(a)" /> が成り立つことである。<InlineMath math="Q" /> の射は高々1本なので、自然性は自動的に成り立つ。よって自然変換 <InlineMath math="\varphi \Rightarrow \psi" /> は高々1つで、存在するのは、すべての <InlineMath math="a" /> で <InlineMath math="\varphi(a) \leq \psi(a)" /> のときである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (群準同型の場合)">
                <p>群の準同型 <InlineMath math="\varphi, \psi \colon G \to H" /> を関手 <InlineMath math="\mathbf{B}G \to \mathbf{B}H" /> とみなす。自然変換の成分は <InlineMath math="H" /> の元 <InlineMath math="c" /> 1つであり、自然性は任意の <InlineMath math="x \in G" /> で <InlineMath math="\psi(x) c = c \varphi(x)" />、すなわち <InlineMath math="\psi(x) = c \varphi(x) c^{-1}" /> となることである。自然変換は、2つの準同型を共役で結ぶ元にほかならない。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>自然変換の自然性の四角形。一般の場合を示した。</>}>
                <Fig3_1_1 />
            </Figure>
            <p className="leading-relaxed">自然変換は、順に施すことができます。<InlineMath math="\theta \colon F \Rightarrow G" /> と <InlineMath math="\tau \colon G \Rightarrow H" /> に対し、成分ごとの合成 <InlineMath math="(\tau \theta)_A = \tau_A \theta_A" /> を考えます。次の計算により、これは自然変換です。</p>
            <BlockMath math="\begin{aligned} H f\, \tau_A\, \theta_A &= \tau_B\, G f\, \theta_A \\ &= \tau_B\, \theta_B\, F f \end{aligned}" />
            <p className="leading-relaxed">この合成を<b>垂直合成（vertical composition）</b>といいます。恒等射を成分とする <InlineMath math="\mathrm{id}_F" /> が単位になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自然同型</h2>
            <p className="leading-relaxed">成分がすべて同型射であれば、2つの関手は区別できないと考えられます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (自然同型)">
                <p>自然変換 <InlineMath math="\theta \colon F \Rightarrow G" /> のすべての成分が同型射であるとき、<InlineMath math="\theta" /> を<b>自然同型（natural isomorphism）</b>という。自然同型が存在するとき、<InlineMath math="F \cong G" /> と書き、<InlineMath math="F" /> と <InlineMath math="G" /> は<b>同型な関手</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (直積の入れ替え)">
                <p><InlineMath math="\mathbf{Set} \times \mathbf{Set} \to \mathbf{Set}" /> の2つの関手 <InlineMath math="(X, Y) \mapsto X \times Y" /> と <InlineMath math="(X, Y) \mapsto Y \times X" /> を考える。成分を <InlineMath math="(x, y) \mapsto (y, x)" /> とすると、写像 <InlineMath math="f, g" /> について、<InlineMath math="(f(x), g(y))" /> を入れ替えたものと、<InlineMath math="(y, x)" /> に <InlineMath math="g \times f" /> を施したものはともに <InlineMath math="(g(y), f(x))" /> である。成分は全単射なので、これは自然同型である。</p>
            </ContentBox>
            <p className="leading-relaxed">成分が同型射なら、逆射をまとめたものも自動的に整合的になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (自然同型の逆)">
                <p>自然変換 <InlineMath math="\theta \colon F \Rightarrow G" /> が自然同型であるための必要十分条件は、<InlineMath math="\tau \theta = \mathrm{id}_F" /> かつ <InlineMath math="\theta \tau = \mathrm{id}_G" /> となる自然変換 <InlineMath math="\tau \colon G \Rightarrow F" /> が存在することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="\tau" /> があれば、各成分 <InlineMath math="\tau_A" /> が <InlineMath math="\theta_A" /> の逆射である。逆に各 <InlineMath math="\theta_A" /> が同型射とし、<InlineMath math="\tau_A = \theta_A^{-1}" /> とおく。自然性 <InlineMath math="G f\, \theta_A = \theta_B\, F f" /> の左から <InlineMath math="\theta_B^{-1}" /> を、右から <InlineMath math="\theta_A^{-1}" /> を合成すると次を得る。</p>
                <BlockMath math="\tau_B\, G f = F f\, \tau_A" />
                <p>これは <InlineMath math="\tau \colon G \Rightarrow F" /> の自然性である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">自然性は、対象ごとの同型だけでは保証されません。すべての <InlineMath math="A" /> で <InlineMath math="FA \cong GA" /> であっても、<InlineMath math="F \cong G" /> とは限らないのです。</p>

            <ContentBox type="example" title="Example 3.1-4 (対象ごとには同型だが自然同型でない関手)">
                <p>2元からなる群 <InlineMath math="G = \{1, s\}" /> について、<InlineMath math="\mathbf{B}G \to \mathbf{Set}" /> の関手は、<InlineMath math="G" /> が作用する集合である。2元集合に、<InlineMath math="s" /> が恒等的に作用する <InlineMath math="F" /> と、2元を入れ替える <InlineMath math="F'" /> を考える。対象の行き先はどちらも2元集合である。しかし自然同型 <InlineMath math="\theta" /> があれば <InlineMath math="F'(s) = \theta F(s) \theta^{-1} = \mathrm{id}" /> となり、矛盾する。</p>
            </ContentBox>
            <p className="leading-relaxed">自然性という条件がどのような背景から生まれたかにも触れておきます。</p>

            <ContentBox type="remark" title="自然という言葉の由来">
                <p>圏と関手と自然変換は、アイレンベルクとマックレーンが1945年に導入しました。彼らの目的は「自然な同型」という、数学者が感覚的に使っていた言葉に厳密な意味を与えることでした。自然変換を定義するために関手が必要になり、関手を定義するために圏が必要になった、という順序です。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、自然変換の代表的な例と、自然でない対応の例を調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自然変換は、成分の射の族で、すべての射と可換なものである。</li>
                    <li>順序では各点の大小、群では共役が自然変換にあたる。</li>
                    <li>成分がすべて同型射の自然変換が自然同型である。</li>
                    <li>対象ごとに同型でも、関手として同型とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
