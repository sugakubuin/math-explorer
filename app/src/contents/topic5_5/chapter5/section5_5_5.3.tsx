import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ParacontrolledDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">粗路は、時間 1 次元の経路に対する理論でした。偏微分方程式では、解が時間と空間の関数（分布）で、積の問題は、空間の各点で起こります。グビネッリ、イムケラー、ペルカウスキーは、この積の問題を、フーリエ解析の道具（ボニーのパラ積）で扱う方法を作りました。解を、ノイズ <InlineMath math="Z" /> に「制御された」形に書いて、正則性が足りない積を、既知の量に帰着させます。</p>

            <p className="leading-relaxed">この節では、まず、積をパラ積と共鳴項に分解し、それぞれの評価を示します。次に、パラコントロールド分布を定義して、定義できなかった積が、追加のデータのもとで定義できることを導きます。後半の主張には、証明の概略だけを書くものがあります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボニーの分解</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (パラ積と共鳴項)">
                <p><InlineMath math="\Delta_j" /> を Definition 5.1-2 のブロックとし、<InlineMath math="\displaystyle S_jf = \displaystyle\sum_{i < j}\Delta_if" /> とおく。分布 <InlineMath math="f" />、<InlineMath math="g" /> について、次の 3 つを定める。</p>
                <BlockMath math="\begin{aligned} &f \prec g = \sum_{j \ge -1}S_{j-1}f\,\Delta_jg, \\ &f \circ g = \sum_{|i - j| \le 1}\Delta_if\,\Delta_jg, \\ &f \succ g = g \prec f \end{aligned}" />
                <p>これらを、それぞれ<b>パラ積</b>（paraproduct）、<b>共鳴項</b>（resonant term）という。形式的に <InlineMath math="fg = f \prec g + f \circ g + f \succ g" /> で、<b>ボニーの分解</b>（Bony decomposition）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (三角関数の積)">
                <p><InlineMath math="f = \cos x" />（周波数 <InlineMath math="1" />）、<InlineMath math="g = \cos 4x" />（周波数 <InlineMath math="4" />）とする。ブロックの周波数は、<InlineMath math="f" /> が <InlineMath math="j = 0" />、<InlineMath math="g" /> が <InlineMath math="j = 2" /> に属する。<InlineMath math="S_{j-1}f\,\Delta_jg" /> は、<InlineMath math="f" /> の周波数が <InlineMath math="g" /> より低い <InlineMath math="j = 2" /> の項だけが、<InlineMath math="\cos x\cos 4x" /> を与え、<InlineMath math="f \prec g = \cos x\cos 4x = \dfrac{1}{2}(\cos 3x + \cos 5x)" /> である。ブロックの番号が離れているので、<InlineMath math="f \circ g = 0" />、<InlineMath math="f \succ g = 0" /> で、<InlineMath math="fg = f \prec g" /> が成り立つ。<InlineMath math="f = g = \cos 4x" />（同じ周波数）では、<InlineMath math="f \circ g = \cos^24x = \dfrac{1}{2} + \dfrac{1}{2}\cos 8x" /> となり、積のすべてが共鳴項に入る。</p>
            </ContentBox>

            <p className="leading-relaxed">3 つの項の正則性は、次のようになります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (パラ積と共鳴項の評価)">
                <p>次が成り立つ。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\beta \in \mathbb{R}" /> とし、<InlineMath math="f \in L^\infty" />、<InlineMath math="g \in C^\beta" /> ならば、<InlineMath math="\|f \prec g\|_{C^\beta} \le C\|f\|_{L^\infty}\|g\|_{C^\beta}" /> である。<InlineMath math="\alpha < 0" /> で <InlineMath math="f \in C^\alpha" /> ならば、<InlineMath math="\|f \prec g\|_{C^{\alpha + \beta}} \le C\|f\|_{C^\alpha}\|g\|_{C^\beta}" /> である。</li>
                    <li><InlineMath math="\alpha + \beta > 0" /> ならば、<InlineMath math="\|f \circ g\|_{C^{\alpha + \beta}} \le C\|f\|_{C^\alpha}\|g\|_{C^\beta}" /> である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 1 の主張を示す。<InlineMath math="S_{j-1}f\,\Delta_jg" /> のフーリエ変換の台は、周波数が <InlineMath math="|\xi| \sim 2^j" /> の環状領域に入る（<InlineMath math="S_{j-1}f" /> の周波数は <InlineMath math="2^{j-1}" /> 以下）。したがって、<InlineMath math="\Delta_k(f \prec g)" /> には、<InlineMath math="|k - j| \le N" /> の <InlineMath math="j" /> だけが寄与する。<InlineMath math="\alpha < 0" /> のとき、<InlineMath math="\displaystyle \|S_{j-1}f\|_{L^\infty} \le \displaystyle\sum_{i < j}2^{-i\alpha}\|f\|_{C^\alpha} \le C2^{-j\alpha}\|f\|_{C^\alpha}" />（<InlineMath math="-\alpha > 0" /> なので、等比級数の最大項）である。ゆえに、<InlineMath math="\|\Delta_k(f \prec g)\|_{L^\infty} \le C2^{-k\alpha}2^{-k\beta}\|f\|\|g\|" /> で、<InlineMath math="f \prec g \in C^{\alpha + \beta}" /> である。<InlineMath math="f \in L^\infty" /> の場合は、<InlineMath math="\|S_{j-1}f\| \le C\|f\|_{L^\infty}" /> から、<InlineMath math="C^\beta" /> が従う。</p>
                <p>第 2 の主張を示す。<InlineMath math="\Delta_if\,\Delta_jg" />（<InlineMath math="|i - j| \le 1" />）の台は、半径 <InlineMath math="\sim 2^j" /> の球に入るので、<InlineMath math="\Delta_k(f \circ g)" /> には、<InlineMath math="j \ge k - N" /> だけが寄与し、<InlineMath math="\displaystyle \|\Delta_k(f \circ g)\|_{L^\infty} \le C\displaystyle\sum_{j \ge k - N}2^{-j(\alpha + \beta)}\|f\|_{C^\alpha}\|g\|_{C^\beta}" /> となる。<InlineMath math="\alpha + \beta > 0" /> のとき、この和は等比級数で、<InlineMath math="2^{-k(\alpha + \beta)}" /> の定数倍に収束する。<InlineMath math="\alpha + \beta \le 0" /> では、和が発散する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.3-1 は一般的な主張なので、具体例で感触をつかみます。「正則性の勘定」を見ます。</p>

            <ContentBox type="example" title="Example 5.3-2 (正則性の勘定)">
                <p><InlineMath math="f \in C^{-0.6}" />、<InlineMath math="g \in C^{0.4}" /> とする。<InlineMath math="\alpha + \beta = -0.2 < 0" /> なので、共鳴項 <InlineMath math="f \circ g" /> は定義できない。<InlineMath math="g \in C^{0.8}" /> とすれば、<InlineMath math="\alpha + \beta = 0.2 > 0" /> で、<InlineMath math="f \circ g \in C^{0.2}" /> となる。パラ積 <InlineMath math="f \prec g" /> は、<InlineMath math="C^{\alpha + \beta} = C^{0.2}" /> に属する。このように、積が定義できるかどうかは、共鳴項の条件 <InlineMath math="\alpha + \beta > 0" /> だけで決まる。</p>
            </ContentBox>

            <p className="leading-relaxed">例で確かめた事実は、一般にも成り立ちます。Corollary 5.3-1（積の連続性）として述べます。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (積の連続性)">
                <p><InlineMath math="\alpha < 0 < \beta" /> で <InlineMath math="\alpha + \beta > 0" /> ならば、積 <InlineMath math="(f, g) \mapsto fg" /> は、<InlineMath math="C^\alpha \times C^\beta \to C^\alpha" /> の連続な双線形写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.3-1 から、<InlineMath math="f \prec g \in C^{\alpha + \beta} \subset C^\alpha" />、<InlineMath math="f \circ g \in C^{\alpha + \beta} \subset C^\alpha" /> である。<InlineMath math="g \in C^\beta \subset L^\infty" /> なので、<InlineMath math="f \succ g = g \prec f \in C^\alpha" /> である。3 つを足して、<InlineMath math="fg \in C^\alpha" /> で、各項の評価から連続性が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラコントロールド分布</h2>

            <p className="leading-relaxed">積の条件 <InlineMath math="\alpha + \beta > 0" /> が満たされない場合でも、片方が、もう片方の「ノイズ」と同じ形の構造をもつならば、共鳴項を、追加のデータで定義できます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (パラコントロールド分布)">
                <p><InlineMath math="\alpha \in (1/3, 1/2)" /> とし、<InlineMath math="Z \in C^\alpha" /> とする。<InlineMath math="f \in C^\alpha" /> が <InlineMath math="Z" /> に<b>パラコントロールド</b>（paracontrolled）であるとは、<InlineMath math="f' \in C^\alpha" /> が存在して、剰余項 <InlineMath math="f^\sharp = f - f' \prec Z" /> が <InlineMath math="C^{2\alpha}" /> に属することをいう。<InlineMath math="(f, f')" /> を、パラコントロールド分布という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (パラコントロールド分布の例)">
                <p><InlineMath math="G" /> が <InlineMath math="C^2" /> 級の関数で、<InlineMath math="f = G(Z)" /> のとき、<InlineMath math="f' = G'(Z)" /> ととれば、<InlineMath math="f - G'(Z) \prec Z" /> は、テイラー展開から <InlineMath math="C^{2\alpha}" /> に属する。たとえば <InlineMath math="G(z) = z^2" /> では、<InlineMath math="Z^2 = 2Z \prec Z + Z \circ Z" /> と分解でき、<InlineMath math="Z \circ Z" /> が <InlineMath math="C^{2\alpha}" /> に入る（<InlineMath math="2\alpha > 0" /> のとき共鳴項が定義できる）。<InlineMath math="\alpha = 0.4" /> のとき、<InlineMath math="f^\sharp \in C^{0.8}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">共鳴項を、パラ積と共鳴項の交換子で書き直します。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (交換子の評価)">
                <p><InlineMath math="\alpha \in (0, 1)" />、<InlineMath math="\beta, \gamma \in \mathbb{R}" /> で、<InlineMath math="\alpha + \beta + \gamma > 0" />、<InlineMath math="\beta + \gamma < 0" /> とする。このとき、<InlineMath math="C(f, g, h) = (f \prec g) \circ h - f(g \circ h)" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|C(f, g, h)\|_{C^{\alpha + \beta + \gamma}} \\ &\le C\|f\|_{C^\alpha}\|g\|_{C^\beta}\|h\|_{C^\gamma} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="f" /> が定数のときは、<InlineMath math="C(f, g, h) = 0" /> である。一般の <InlineMath math="f" /> は、<InlineMath math="f \prec g" /> を、<InlineMath math="S_{j-1}f\,\Delta_jg" /> の和に分け、<InlineMath math="S_{j-1}f(x)" /> を、点の近傍で <InlineMath math="f" /> の値で置き換えたときの誤差が、<InlineMath math="f \in C^\alpha" /> により <InlineMath math="2^{-j\alpha}" /> の因子を与える。これを、共鳴項の評価（Theorem 5.3-1 の第 2 の主張の証明）と組み合わせると、<InlineMath math="\alpha + \beta + \gamma" /> の指数が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 5.3-1 の結論を足がかりにして、次に Theorem 5.3-2（パラコントロールド分布とノイズの共鳴項）を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (パラコントロールド分布とノイズの共鳴項)">
                <p><InlineMath math="\alpha \in (1/3, 1/2)" /> とし、<InlineMath math="Z \in C^\alpha" />、<InlineMath math="\xi \in C^{\alpha - 1}" /> とする。さらに、データ <InlineMath math="Z \circ \xi \in C^{2\alpha - 1}" /> が与えられているとする。このとき、<InlineMath math="Z" /> にパラコントロールドな <InlineMath math="(f, f')" /> に対して、共鳴項 <InlineMath math="f \circ \xi" /> は、次の式で <InlineMath math="C^{2\alpha - 1}" /> の元として定義され、<InlineMath math="(f, f', Z \circ \xi)" /> について連続である。</p>
                <BlockMath math="f \circ \xi = f'\,(Z \circ \xi) + C(f', Z, \xi) + f^\sharp \circ \xi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = f' \prec Z + f^\sharp" /> を、共鳴項に代入すると、<InlineMath math="f \circ \xi = (f' \prec Z) \circ \xi + f^\sharp \circ \xi" /> である。第 1 項は、交換子の定義から、<InlineMath math="(f' \prec Z) \circ \xi = f'(Z \circ \xi) + C(f', Z, \xi)" /> と書ける。ここで、<InlineMath math="f'(Z \circ \xi)" /> は、<InlineMath math="C^\alpha" /> の関数と <InlineMath math="C^{2\alpha - 1}" /> の分布の積で、<InlineMath math="\alpha + (2\alpha - 1) = 3\alpha - 1 > 0" /> により、Corollary 5.3-1 が使える。交換子は、Lemma 5.3-1（<InlineMath math="\alpha + \alpha + (\alpha - 1) = 3\alpha - 1 > 0" /> と、<InlineMath math="\beta + \gamma = 2\alpha - 1 < 0" />）により、<InlineMath math="C^{3\alpha - 1}" /> に入る。最後の項は、<InlineMath math="f^\sharp \in C^{2\alpha}" />、<InlineMath math="\xi \in C^{\alpha - 1}" /> で、<InlineMath math="2\alpha + (\alpha - 1) = 3\alpha - 1 > 0" /> により、Theorem 5.3-1 で定義できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.3-2 は一般的な主張なので、具体例で感触をつかみます。「条件 <InlineMath math="\alpha > 1/3" /> の意味」を見ます。</p>

            <ContentBox type="example" title={<span>Example 5.3-4 (条件 <InlineMath math="\alpha > 1/3" /> の意味)</span>}>
                <p><InlineMath math="\alpha = 0.4" /> のとき、<InlineMath math="f^\sharp \in C^{0.8}" />、<InlineMath math="\xi \in C^{-0.6}" /> で、和は <InlineMath math="0.2 > 0" /> なので、<InlineMath math="f^\sharp \circ \xi \in C^{0.2}" /> である。交換子も、<InlineMath math="3\alpha - 1 = 0.2" /> の正則性をもつ。<InlineMath math="\alpha = 1/3" /> では、これらの和が <InlineMath math="0" /> となり、共鳴項が定義できない。したがって、パラコントロールドの枠組みが使える範囲は、<InlineMath math="\alpha > 1/3" />（粗路解析の条件と同じ）である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容に関して、「パラコントロールド分布の使い方」という観点から補足しておきます。</p>

            <ContentBox type="remark" title="パラコントロールド分布の使い方">
                <p>Theorem 5.3-2 の考え方は、定義できない積を、2 つの部分に分けることです。「<InlineMath math="Z" /> の共鳴項 <InlineMath math="Z \circ \xi" />」は、確率論的な計算（繰り込みを含む）で、別に構成します。残りの部分は、決定論的な解析（ヘルダー＝ベゾフ空間の評価）で、すべて定義できます。確率の部分と解析の部分を、分離することが、この理論の特徴です。</p>
                <p>次の節では、同じ目的を達成する、別の枠組みである、ハイラーの正則構造を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">「パラコントロールド分布の使い方」までの内容を、次のまとめで整理します。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パラ積 <InlineMath math="f \prec g" />、共鳴項 <InlineMath math="f \circ g" />、<InlineMath math="f \succ g" /> により、ボニーの分解 <InlineMath math="fg = f \prec g + f \circ g + f \succ g" /> が成り立つ。</li>
                    <li>パラ積は、<InlineMath math="C^\alpha" /> と <InlineMath math="C^\beta" /> から <InlineMath math="C^{\alpha + \beta}" /> に（<InlineMath math="\alpha < 0" /> のとき）入り、共鳴項は、<InlineMath math="\alpha + \beta > 0" /> のときだけ定義できる。</li>
                    <li>積が定義できなかった場合は、片方を、<InlineMath math="Z" /> にパラコントロールド（<InlineMath math="f = f' \prec Z + f^\sharp" />、<InlineMath math="f^\sharp \in C^{2\alpha}" />）として書き、共鳴項 <InlineMath math="Z \circ \xi" /> を追加のデータとして与えれば、<InlineMath math="f \circ \xi" /> が定義できる。<InlineMath math="\alpha > 1/3" /> が必要である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
