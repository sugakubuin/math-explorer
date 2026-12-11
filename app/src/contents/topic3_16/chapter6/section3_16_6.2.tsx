import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ExamplesOfAdjunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、随伴が代数、論理、位相、順序の各所に現れることを確かめます。それぞれ、どの全単射が随伴を与えているかに注目してください。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自由と忘却、そして埋め込み</h2>
            <p className="leading-relaxed">構造を忘れる関手の左随伴は、多くの場合、自由な構成です。</p>

            <ContentBox type="example" title="Example 6.2-1 (代数の随伴)">
                <p>次の左側が、右側の関手の左随伴である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>自由群 <InlineMath math="F \dashv U \colon \mathbf{Grp} \to \mathbf{Set}" /></li>
                    <li>アーベル化 <InlineMath math="\dashv" /> 包含 <InlineMath math="\mathbf{Ab} \to \mathbf{Grp}" /></li>
                    <li>多項式環 <InlineMath math="S \mapsto \mathbb{Z}[S] \dashv U \colon \mathbf{CRing} \to \mathbf{Set}" /></li>
                </ul>
                <p>いずれも、普遍射の存在と Theorem 6.1-2 による。たとえば写像 <InlineMath math="S \to U R" /> は、変数への代入として、環準同型 <InlineMath math="\mathbb{Z}[S] \to R" /> にただ一通りに拡張される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (商体)">
                <p>整域と単射な環準同型の圏をとり、体の圏からこの圏への包含関手を考える。整域 <InlineMath math="R" /> から商体への埋め込み <InlineMath math="R \to \mathrm{Frac}(R)" /> は普遍射である。体 <InlineMath math="K" /> への単射準同型は、<InlineMath math="a / b \mapsto f(a) f(b)^{-1}" /> としてただ一通りに拡張できる（環論）。よって商体をとる操作は、包含の左随伴である。単射に限らないと、この式が定義できない。</p>
            </ContentBox>
            <p className="leading-relaxed">忘却関手が、左と右の両方の随伴をもつこともあります。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (離散位相と密着位相)">
                <p><InlineMath math="U \colon \mathbf{Top} \to \mathbf{Set}" /> を忘却関手、<InlineMath math="D S" />、<InlineMath math="I S" /> を集合 <InlineMath math="S" /> に離散位相、密着位相を入れた空間とする。次が成り立つ。</p>
                <BlockMath math="D \dashv U \dashv I" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>離散空間からの写像はすべて連続なので、<InlineMath math="\mathrm{Hom}_{\mathbf{Top}}(DS, X) = \mathrm{Hom}_{\mathbf{Set}}(S, UX)" /> である。密着空間への写像もすべて連続なので、<InlineMath math="\mathrm{Hom}_{\mathbf{Set}}(UX, S) = \mathrm{Hom}_{\mathbf{Top}}(X, IS)" /> である。どちらの対応も写像を変えないので、自然である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積と冪、順序の随伴</h2>
            <p className="leading-relaxed">2変数の写像を、1変数の写像を値にもつ写像とみなす操作も随伴です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (直積と写像の集合)">
                <p>集合 <InlineMath math="A" /> を固定し、集合 <InlineMath math="Y" /> に写像の全体 <InlineMath math="Y^A = \mathrm{Hom}(A, Y)" /> を対応させる。次が成り立つ。</p>
                <BlockMath math="(- \times A) \dashv (-)^A" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \colon X \times A \to Y" /> に対し、<InlineMath math="\varphi(f)(x)(a) = f(x, a)" /> と定める。<InlineMath math="g \colon X \to Y^A" /> に <InlineMath math="(x, a) \mapsto g(x)(a)" /> を対応させる写像が逆である。<InlineMath math="u \colon X' \to X" />、<InlineMath math="v \colon Y \to Y'" /> について、<InlineMath math="\varphi(v f (u \times \mathrm{id}))(x')(a)" /> は <InlineMath math="v(f(u x', a))" /> であり、<InlineMath math="(v_{\ast}\, \varphi(f)\, u)(x')(a)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この全単射は<b>カリー化（currying）</b>と呼ばれます。直積に右随伴がある圏を<b>デカルト閉圏（cartesian closed category）</b>といい、計算機科学や論理学の基礎になります。</p>

            <ContentBox type="example" title="Example 6.2-3 (テンソル積と線形写像の空間)">
                <p>ベクトル空間 <InlineMath math="V" /> を固定する。双線形写像 <InlineMath math="X \times V \to Y" /> は、線形写像 <InlineMath math="X \otimes V \to Y" /> とも、線形写像 <InlineMath math="X \to \mathrm{Hom}_k(V, Y)" /> とも対応する。よって次の自然な同型があり、<InlineMath math="(- \otimes V) \dashv \mathrm{Hom}_k(V, -)" /> である。</p>
                <BlockMath math="\mathrm{Hom}(X \otimes V, Y) \cong \mathrm{Hom}(X, \mathrm{Hom}(V, Y))" />
            </ContentBox>
            <p className="leading-relaxed">順序集合の間の随伴は、不等式の同値として書けます。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (ガロア接続)">
                <p>順序集合の間の単調写像 <InlineMath math="f \colon P \to Q" />、<InlineMath math="g \colon Q \to P" /> が、任意の <InlineMath math="p \in P" />、<InlineMath math="q \in Q" /> で次を満たすとき、組 <InlineMath math="(f, g)" /> を<b>ガロア接続（Galois connection）</b>という。</p>
                <BlockMath math="f(p) \leq q \iff p \leq g(q)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (切り上げと切り捨て)">
                <p>包含 <InlineMath math="i \colon \mathbb{Z} \to \mathbb{R}" /> を考える。任意の実数 <InlineMath math="x" /> と整数 <InlineMath math="n" /> について、<InlineMath math="\lceil x \rceil \leq n" /> は <InlineMath math="x \leq n" /> と同値であり、<InlineMath math="n \leq x" /> は <InlineMath math="n \leq \lfloor x \rfloor" /> と同値である。よって、切り上げ <InlineMath math="\dashv i \dashv" /> 切り捨て、となる。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>切り上げ <InlineMath math="\lceil x\rceil" /> と切り捨て <InlineMath math="\lfloor x\rfloor" /> のグラフ。</>}>
                <Fig6_2_1 />
            </Figure>
            <p className="leading-relaxed">ガロア接続は、順序集合を圏とみたときの随伴そのものです。射の集合は高々1元なので、全単射の存在は2つの不等式の同値と同じであり、自然性は自動的に成り立ちます。</p>
            <p className="leading-relaxed">論理の量化子も、随伴の例です。</p>

            <ContentBox type="example" title="Example 6.2-5 (量化子は逆像の随伴)">
                <p>射影 <InlineMath math="p \colon X \times Y \to X" /> の逆像 <InlineMath math="p^{-1} \colon \mathcal{P}(X) \to \mathcal{P}(X \times Y)" /> を考える。<InlineMath math="R \subset X \times Y" /> に対し、<InlineMath math="\exists R = \{x \mid \exists y\, (x, y) \in R\}" />、<InlineMath math="\forall R = \{x \mid \forall y\, (x, y) \in R\}" /> とおく。次の同値により <InlineMath math="\exists \dashv p^{-1} \dashv \forall" /> である。</p>
                <BlockMath math="\begin{aligned} \exists R \subset S &\iff R \subset p^{-1} S, \\ S \subset \forall R &\iff p^{-1} S \subset R \end{aligned}" />
            </ContentBox>
            <p className="leading-relaxed">存在量化子と全称量化子（数理論理学）は、変数を増やす操作の左右の随伴だったのです。</p>
            <p className="leading-relaxed">極限と余極限も随伴の言葉で表せます。直積をもつ圏では、<InlineMath math="X" /> を <InlineMath math="(X, X)" /> に送る対角関手 <InlineMath math="\Delta \colon \mathcal{C} \to \mathcal{C} \times \mathcal{C}" /> について、次の全単射が普遍性そのものです。</p>
            <BlockMath math="\begin{aligned} &\mathrm{Hom}_{\mathcal{C} \times \mathcal{C}}(\Delta X, (A, B)) \\ &\quad \cong \mathrm{Hom}_{\mathcal{C}}(X, A \times B) \end{aligned}" />
            <p className="leading-relaxed">すなわち直積は <InlineMath math="\Delta" /> の右随伴であり、余積は左随伴です。</p>

            <ContentBox type="remark" title="随伴を見つけるこつ">
                <p>ある関手の左随伴を探すときは、「<InlineMath math="A" /> から <InlineMath math="G X" /> への射を最も無駄なく表す対象は何か」を考えます。それが普遍射の始まりです。左随伴は自由に作る方向、右随伴は条件を満たす最大のものを選ぶ方向になることが多いです。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、随伴の一般的な性質を示します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自由な構成、アーベル化、商体は、忘却や包含の左随伴である。</li>
                    <li>離散位相と密着位相は、忘却関手の左右の随伴である。</li>
                    <li>カリー化は直積と写像の集合の随伴である。</li>
                    <li>順序の随伴はガロア接続であり、量化子もその例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
