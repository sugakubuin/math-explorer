import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctorCategoriesAndEquivalence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">自然変換には合成と単位があるので、関手そのものを対象とする圏が作れます。本節では、この関手圏と、自然変換のもう一つの合成を調べます。最後に、2つの圏が本質的に同じであることを表す圏同値を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関手圏</h2>
            <p className="leading-relaxed">関手を「点」、自然変換を「矢印」とみなします。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (関手圏)">
                <p>小圏 <InlineMath math="\mathcal{J}" /> と圏 <InlineMath math="\mathcal{C}" /> に対し、関手 <InlineMath math="\mathcal{J} \to \mathcal{C}" /> を対象、自然変換を射、垂直合成を合成、<InlineMath math="\mathrm{id}_F" /> を恒等射とする圏を<b>関手圏（functor category）</b>といい、<InlineMath math="[\mathcal{J}, \mathcal{C}]" /> または <InlineMath math="\mathcal{C}^{\mathcal{J}}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (射の圏)">
                <p><InlineMath math="[\mathbf{2}, \mathcal{C}]" /> の対象は、関手 <InlineMath math="\mathbf{2} \to \mathcal{C}" />、すなわち <InlineMath math="\mathcal{C}" /> の1本の射 <InlineMath math="u \colon X_0 \to X_1" /> である。<InlineMath math="u" /> から <InlineMath math="v \colon Y_0 \to Y_1" /> への射は、<InlineMath math="v\, a = b\, u" /> を満たす射の組 <InlineMath math="(a, b)" /> である。これを <InlineMath math="\mathcal{C}" /> の<b>射の圏（arrow category）</b>という。</p>
            </ContentBox>
            <p className="leading-relaxed">これが圏になることを確認します。結合律と単位律は、成分ごとに <InlineMath math="\mathcal{C}" /> のものから従います。また、<InlineMath math="\mathcal{J}" /> が小圏なので、自然変換の全体は直積 <InlineMath math="\displaystyle \prod_{A} \mathrm{Hom}(FA, GA)" /> の部分集合であり、集合です。また、<InlineMath math="[\mathcal{J}, \mathcal{C}]" /> の同型射は、Proposition 3.1-1 により自然同型にほかなりません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">水平合成</h2>
            <p className="leading-relaxed">関手が合成できるように、自然変換も「横につなぐ」ことができます。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (水平合成)">
                <p><InlineMath math="\theta \colon F \Rightarrow G" />（<InlineMath math="F, G \colon \mathcal{C} \to \mathcal{D}" />）と <InlineMath math="\tau \colon H \Rightarrow K" />（<InlineMath math="H, K \colon \mathcal{D} \to \mathcal{E}" />）の<b>水平合成（horizontal composition）</b> <InlineMath math="\tau \ast \theta \colon HF \Rightarrow KG" /> を、次の成分で定める。</p>
                <BlockMath math="(\tau \ast \theta)_A = \tau_{GA} \circ H(\theta_A)" />
                <p>特に <InlineMath math="\tau \ast \mathrm{id}_F" /> を <InlineMath math="\tau F" />、<InlineMath math="\mathrm{id}_H \ast \theta" /> を <InlineMath math="H \theta" /> と書く。これらを<b>ウィスカリング（whiskering）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-2 (ウィスカリングの成分)">
                <p><InlineMath math="(\tau F)_A = \tau_{FA}" />、<InlineMath math="(H \theta)_A = H(\theta_A)" /> である。たとえば <InlineMath math="\mathrm{ev} \colon \mathrm{Id} \Rightarrow (-)^{\ast\ast}" /> に忘却関手 <InlineMath math="U \colon \mathbf{Vect}_k \to \mathbf{Set}" /> を後ろから合成した <InlineMath math="U\, \mathrm{ev}" /> は、各 <InlineMath math="\mathrm{ev}_V" /> をただの写像とみたものである。</p>
            </ContentBox>
            <p className="leading-relaxed">水平合成は自然変換であり、垂直合成と順序を気にせず組み合わせられます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (交換法則)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\tau_{GA} \circ H \theta_A = K \theta_A \circ \tau_{FA}" /> であり、<InlineMath math="\tau \ast \theta" /> は自然変換である。</p>
                <p>(2) 垂直合成できる <InlineMath math="\theta, \theta'" /> と <InlineMath math="\tau, \tau'" /> について次が成り立つ。</p>
                <BlockMath math="(\tau' \tau) \ast (\theta' \theta) = (\tau' \ast \theta')(\tau \ast \theta)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 等式は、射 <InlineMath math="\theta_A" /> についての <InlineMath math="\tau" /> の自然性である。<InlineMath math="\tau \ast \theta" /> は、自然変換 <InlineMath math="H \theta" /> と <InlineMath math="\tau G" /> の垂直合成なので自然変換である。実際、<InlineMath math="H \theta" /> の自然性は <InlineMath math="\theta" /> の自然性に <InlineMath math="H" /> を施したもの、<InlineMath math="\tau G" /> の自然性は射 <InlineMath math="G f" /> についての <InlineMath math="\tau" /> の自然性である。</p>
                <p>(2) <InlineMath math="\theta \colon F \Rightarrow G" />、<InlineMath math="\theta' \colon G \Rightarrow L" /> とする。左辺の成分は <InlineMath math="\tau'_{LA}\, \tau_{LA}\, H \theta'_A\, H \theta_A" /> である。(1) を <InlineMath math="\tau" /> と <InlineMath math="\theta'_A" /> に使うと <InlineMath math="\tau_{LA}\, H \theta'_A = K \theta'_A\, \tau_{GA}" /> となる。よって左辺の成分は <InlineMath math="(\tau'_{LA}\, K \theta'_A)(\tau_{GA}\, H \theta_A)" /> となり、右辺の成分に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">圏同値</h2>
            <p className="leading-relaxed">§2.3 で予告した、圏の「本質的な同じさ」を定義します。<InlineMath math="GF" /> が恒等関手に等しいことまでは求めず、自然同型であることだけを求めます。</p>

            <ContentBox type="definition" title="Definition 3.3-3 (圏同値)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が<b>圏同値（equivalence of categories）</b>であるとは、関手 <InlineMath math="G \colon \mathcal{D} \to \mathcal{C}" /> と次の2つの自然同型が存在することをいう。</p>
                <BlockMath math="\begin{aligned} \eta &\colon \mathrm{Id}_{\mathcal{C}} \Rightarrow G F, \\ \varepsilon &\colon F G \Rightarrow \mathrm{Id}_{\mathcal{D}} \end{aligned}" />
                <p>このとき <InlineMath math="G" /> を <InlineMath math="F" /> の<b>準逆（quasi-inverse）</b>といい、<InlineMath math="\mathcal{C}" /> と <InlineMath math="\mathcal{D}" /> は<b>同値（equivalent）</b>であるといって <InlineMath math="\mathcal{C} \simeq \mathcal{D}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (双対空間と反対圏)">
                <p>双対をとる反変関手は、<InlineMath math="\mathbf{FinVect}_k" /> の反対圏から <InlineMath math="\mathbf{FinVect}_k" /> への関手である。逆向きにも双対をとる関手があり、2つの合成は <InlineMath math="(-)^{\ast\ast}" /> である。Theorem 3.2-1 (2) の自然同型により、これは恒等関手と同型である。よって <InlineMath math="\mathbf{FinVect}_k^{\mathrm{op}} \simeq \mathbf{FinVect}_k" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">準逆を直接作らなくても、<InlineMath math="F" /> の性質だけで圏同値を判定できます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (圏同値の特徴づけ)">
                <p>関手 <InlineMath math="F" /> が圏同値であるための必要十分条件は、<InlineMath math="F" /> が充満忠実かつ本質的全射であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性。<InlineMath math="G, \eta, \varepsilon" /> をとる。<InlineMath math="\varepsilon_D \colon FGD \to D" /> が同型なので <InlineMath math="F" /> は本質的全射である。<InlineMath math="F f = F f'" /> ならば <InlineMath math="GFf = GFf'" /> であり、<InlineMath math="f = \eta_B^{-1}\, GFf\, \eta_A" /> から <InlineMath math="f = f'" /> を得る。同様に <InlineMath math="G" /> も忠実である。<InlineMath math="g \colon FA \to FB" /> に対し <InlineMath math="f = \eta_B^{-1}\, Gg\, \eta_A" /> とおくと、<InlineMath math="GFf = \eta_B f \eta_A^{-1} = Gg" /> である。<InlineMath math="G" /> の忠実性により <InlineMath math="Ff = g" /> となる。</p>
                <p>十分性。各 <InlineMath math="D" /> に対し、対象 <InlineMath math="GD" /> と同型射 <InlineMath math="\varepsilon_D \colon FGD \to D" /> を選ぶ（選択公理を使う）。<InlineMath math="h \colon D \to D'" /> に対し、充満忠実性により、次を満たす <InlineMath math="Gh" /> がただ1つある。</p>
                <BlockMath math="F(G h) = \varepsilon_{D'}^{-1}\, h\, \varepsilon_D" />
                <p>右辺は合成と恒等射を保つので、忠実性により <InlineMath math="G" /> は関手であり、定義式は <InlineMath math="\varepsilon" /> の自然性を表す。次に <InlineMath math="F \eta_A = \varepsilon_{FA}^{-1}" /> となる <InlineMath math="\eta_A \colon A \to GFA" /> をとる。Proposition 2.3-1 により <InlineMath math="\eta_A" /> は同型射である。<InlineMath math="F(GFf\, \eta_A)" /> と <InlineMath math="F(\eta_B f)" /> はともに <InlineMath math="\varepsilon_{FB}^{-1}\, Ff" /> に等しいので、忠実性により <InlineMath math="\eta" /> は自然である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、Chapter 2 の2つの例が圏同値であることがすぐにわかります。</p>

            <ContentBox type="example" title="Example 3.3-4 (行列の圏と有限次元空間の圏)">
                <p>Example 2.3-3 の関手 <InlineMath math="\mathbf{Mat}_k \to \mathbf{FinVect}_k" /> は充満忠実かつ本質的全射なので、圏同値である。準逆を作るには、各有限次元空間の基底を一つ選ぶ。線形代数で行列を使って計算できるのは、この圏同値のおかげである。</p>
            </ContentBox>
            <p className="leading-relaxed">同値な圏の間で、何が共通で何が違うのかを整理しておきます。</p>

            <ContentBox type="remark" title="圏同値で保たれるもの">
                <p>モノ射であること、同型であること、次章以降の極限が存在することなど、射と合成だけで述べられる性質は、圏同値で保たれます。一方、対象の個数や、2つの対象が等しいかどうかは保たれません。圏論で意味のある性質は、ふつう圏同値で不変なものです。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、<InlineMath math="\mathbf{Set}" /> への関手圏を使って、圏論の中心的な結果である米田の補題を示します。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>小圏からの関手と自然変換は関手圏をなす。</li>
                    <li>自然変換には垂直合成と水平合成があり、交換法則が成り立つ。</li>
                    <li>圏同値は、自然同型の意味で互いに逆な関手の組で定まる。</li>
                    <li>圏同値であることは、充満忠実かつ本質的全射であることと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
