import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function RealClosedFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実数体は、順序を保ったまま代数的にこれ以上大きくすることができません。<InlineMath math="\mathbb{C}" /> に移れば順序が失われるからです。この性質をもつ体が実閉体です。</p>

            <p className="leading-relaxed">この節では実閉体の特徴づけを与え、順序体の実閉包がただ 1 つに定まることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実閉体の特徴づけ</h2>

            <ContentBox type="definition" title="Definition 6.2-1 (実閉体)">
                <p>形式的実体 <InlineMath math="R" /> が、真の代数拡大で形式的実体であるものをもたないとき、<b>実閉体（real closed field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (実閉体の例)">
                <p><InlineMath math="\mathbb{R}" /> と、実の代数的数の体 <InlineMath math="\mathbb{R} \cap \overline{\mathbb{Q}}" /> は実閉体である（下の Theorem 6.2-1 の条件 (2) を満たす）。<InlineMath math="\mathbb{Q}" /> は、<InlineMath math="\mathbb{Q}(\sqrt{2})" /> が形式的実体なので実閉体でない。</p>
            </ContentBox>

            <p className="leading-relaxed">実閉体の定義は拡大についての条件です。これを、体の中の性質で言い換えます。どれも実数体でおなじみの性質です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (実閉体の特徴づけ)">
                <p>体 <InlineMath math="R" /> について、次の 3 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> は実閉体である。</p>
                <p className="mt-2">(2) <InlineMath math="R" /> は順序をもち、正の元は平方で、奇数次の多項式は <InlineMath math="R" /> に根をもつ。</p>
                <p className="mt-2">(3) <InlineMath math="\sqrt{-1} \notin R" /> で、<InlineMath math="R(\sqrt{-1})" /> は代数閉体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：順序がある（Theorem 6.1-1）。<InlineMath math="a > 0" /> なら <InlineMath math="R(\sqrt{a})" /> に順序が延長できる（Theorem 6.1-2）ので、<InlineMath math="\sqrt{a} \in R" /> である。奇数次の既約多項式の根を添加した体にも順序が延長できるので、次数は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(2) から (3)：平方は非負なので <InlineMath math="\sqrt{-1} \notin R" /> である。<InlineMath math="C = R(i)" /> の元 <InlineMath math="a + b i" /> は、<InlineMath math="r = \sqrt{a^2 + b^2}" /> と <InlineMath math="(r \pm a)/2" /> の平方根を使って平方根が書けるので、<InlineMath math="C" /> に 2 次拡大はない。<InlineMath math="C" /> の有限次拡大を含む <InlineMath math="R" /> の有限次ガロア拡大 <InlineMath math="N" /> をとる。<InlineMath math="\mathrm{Gal}(N/R)" /> のシロー 2 部分群の固定体は <InlineMath math="R" /> 上奇数次なので、仮定から <InlineMath math="R" /> に一致する。よって群は 2 群である。<InlineMath math="N \neq C" /> なら 2 群 <InlineMath math="\mathrm{Gal}(N/C)" /> に指数 <InlineMath math="2" /> の部分群があり、<InlineMath math="C" /> の 2 次拡大ができて矛盾する。</p>
                <p className="mt-2">(3) から (1)：<InlineMath math="a + b i = (x + y i)^2" /> なら <InlineMath math="a^2 + b^2 = (x^2 + y^2)^2" /> なので、<InlineMath math="R" /> の平方和は平方である。<InlineMath math="-1" /> は平方でないから、<InlineMath math="R" /> は形式的実体である。<InlineMath math="R" /> の真の代数拡大は <InlineMath math="R(i)" /> と同型で、形式的実体でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に、実閉体では正の元はちょうど <InlineMath math="0" /> でない平方なので、順序は体の構造だけで決まります。さらに、多項式の性質も実数の場合と同じになります。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (実閉体の多項式)">
                <p><InlineMath math="R" /> を実閉体とする。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> の順序はただ 1 つで、正の元は <InlineMath math="0" /> でない平方である。</p>
                <p className="mt-2">(2) <InlineMath math="f \in R[x]" /> が <InlineMath math="a < b" /> で <InlineMath math="f(a) f(b) < 0" /> を満たせば、<InlineMath math="a" /> と <InlineMath math="b" /> の間に根をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 正の元は平方で、平方はどの順序でも非負である。</p>
                <p className="mt-2">(2) <InlineMath math="[R(i) : R] = 2" /> なので、既約多項式は 1 次か 2 次である。モニックな 2 次の既約多項式は <InlineMath math="(x - c)^2 + d^2" />（<InlineMath math="d \neq 0" />）の形で常に正である。よって符号の変化は 1 次因子から生じ、その根は <InlineMath math="a" /> と <InlineMath math="b" /> の間にある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">実閉体では中間値の定理が成り立つので、符号が変わるところに根があります。これを組織的に使うと、根の個数を正確に数えられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スツルムの定理</h2>

            <p className="leading-relaxed">重根をもたない多項式 <InlineMath math="f" /> に対して、<InlineMath math="f_0 = f" />、<InlineMath math="f_1 = f'" /> とし、<InlineMath math="f_{k+1}" /> を <InlineMath math="f_{k-1}" /> を <InlineMath math="f_k" /> で割った余りの <InlineMath math="-1" /> 倍とします。余りが <InlineMath math="0" /> になるまで続けた列 <InlineMath math="f_0, \ldots, f_m" /> をスツルム列といいます。</p>

            <p className="leading-relaxed">点 <InlineMath math="c" /> での値の列から <InlineMath math="0" /> を除いたときの符号の変化の回数を <InlineMath math="V(c)" /> と書きます。<InlineMath math="c" /> を動かすと、この回数は <InlineMath math="f" /> の根を通るときにだけ減ります。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (スツルムの定理)">
                <p><InlineMath math="R" /> を実閉体、<InlineMath math="f \in R[x]" /> を重根をもたない多項式、<InlineMath math="a < b" /> で <InlineMath math="f(a) f(b) \neq 0" /> とする。<InlineMath math="a" /> と <InlineMath math="b" /> の間にある <InlineMath math="f" /> の根の個数は、<InlineMath math="V(a) - V(b)" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> と <InlineMath math="f'" /> は互いに素なので、<InlineMath math="f_m" /> は <InlineMath math="0" /> でない定数で、隣り合う 2 つは同時に <InlineMath math="0" /> にならない。<InlineMath math="V" /> は、どの <InlineMath math="f_k" /> も <InlineMath math="0" /> にならない区間で一定である。</p>
                <p className="mt-2"><InlineMath math="0 < k < m" /> で <InlineMath math="f_k(c) = 0" /> なら、<InlineMath math="f_{k-1}(c) = -f_{k+1}(c) \neq 0" /> である。よって <InlineMath math="c" /> の前後で <InlineMath math="f_{k-1}, f_k, f_{k+1}" /> の符号変化は常に 1 回で、<InlineMath math="V" /> は変わらない。</p>
                <p className="mt-2"><InlineMath math="f(c) = 0" /> なら、<InlineMath math="f = (x - c) g" /> と書くと <InlineMath math="f'(c) = g(c) \neq 0" /> である。<InlineMath math="c" /> の近くで <InlineMath math="f f'" /> の符号は <InlineMath math="x - c" /> の符号に等しいので、<InlineMath math="c" /> を通過すると <InlineMath math="V" /> は <InlineMath math="1" /> だけ減る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">区間の端の値だけを調べれば、中の根の個数がわかります。全実数直線の場合は、最高次の係数の符号だけで計算できます。</p>

            <ContentBox type="example" title="Example 6.2-2 (3 次多項式の実根)">
                <p><InlineMath math="f = x^3 - 3x + 1" /> のスツルム列は <InlineMath math="f, \; 3 x^2 - 3, \; 2 x - 1, \; 9/4" /> である。十分小さい点での符号は <InlineMath math="-, +, -, +" /> で <InlineMath math="V = 3" />、十分大きい点では <InlineMath math="+, +, +, +" /> で <InlineMath math="V = 0" /> である。よって根は <InlineMath math="3" /> 個ある。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="x^3 - 3x + 1" /> の 3 個の実根と、各点でのスツルム列の符号変化数 <InlineMath math="V" />。根を 1 つ越えるごとに <InlineMath math="V" /> が 1 減る。</>}>
                <Fig6_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実閉包の存在と一意性</h2>

            <ContentBox type="definition" title="Definition 6.2-2 (実閉包)">
                <p>順序体 <InlineMath math="(F, P)" /> の代数拡大 <InlineMath math="R" /> で、実閉体であり、その順序が <InlineMath math="P" /> を延長するものを <InlineMath math="(F, P)" /> の<b>実閉包（real closure）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-3 (実閉包の例)">
                <p><InlineMath math="\mathbb{Q}" /> の実閉包は実の代数的数の体である。<InlineMath math="\mathbb{Q}(\sqrt{2})" /> の 2 つの順序の実閉包は体としては同じ形だが、<InlineMath math="\mathbb{Q}(\sqrt{2})" /> 上の同型は存在しない。<InlineMath math="\sqrt{2}" /> の符号が異なるからである。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、与えられた順序体を含む実閉体を考えます。順序が延長できる代数拡大を大きくしていくと、実閉体に達します。しかもそれは本質的に 1 つです。</p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (実閉包の存在と一意性)">
                <p>順序体 <InlineMath math="(F, P)" /> は実閉包をもつ。<InlineMath math="R_1, R_2" /> がともに実閉包なら、<InlineMath math="F" /> 上の同型 <InlineMath math="R_1 \to R_2" /> がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：<InlineMath math="F" /> の代数閉包の中で、<InlineMath math="P" /> を延長する順序をもつ中間体を考え、ツォルンの補題で極大な <InlineMath math="(R, Q)" /> をとる。Theorem 6.1-2 により、正の元の平方根も奇数次の根も <InlineMath math="R" /> に入るので、Theorem 6.2-1 により実閉体である。</p>
                <p className="mt-2">一意性：重根をもたない <InlineMath math="g \in F[x]" /> の根の個数は、Theorem 6.2-2 と最高次の係数の符号により、<InlineMath math="P" /> だけで決まる。特に <InlineMath math="R_1" /> と <InlineMath math="R_2" /> で等しい。そこで <InlineMath math="R_1" /> に含まれる有限次拡大 <InlineMath math="E" /> には、<InlineMath math="E" /> の原始元を考えることで <InlineMath math="F" /> 上の埋め込み <InlineMath math="E \to R_2" /> が存在する。</p>
                <p className="mt-2">順序を保つものがあることを示す。順序を保たない各埋め込み <InlineMath math="\sigma_j" /> に対し、<InlineMath math="x_j > 0" />、<InlineMath math="\sigma_j(x_j) < 0" /> となる <InlineMath math="x_j \in E" /> をとる。<InlineMath math="E" /> にすべての <InlineMath math="\sqrt{x_j}" /> を添加した体の <InlineMath math="R_2" /> への埋め込みは、各 <InlineMath math="x_j" /> を非負の元に写すので、その <InlineMath math="E" /> への制限はどの <InlineMath math="\sigma_j" /> でもない。</p>
                <p className="mt-2">よって順序を保つ埋め込みの集合は、空でない有限集合の逆系をなす。Lemma 4.3-1 により整合的な族があり、順序を保つ埋め込み <InlineMath math="\sigma : R_1 \to R_2" /> を得る。<InlineMath math="R_2" /> は <InlineMath math="\sigma(R_1)" /> の代数拡大で形式的実体なので、<InlineMath math="\sigma(R_1) = R_2" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="F" /> 上の同型は平方を平方に写すので順序を保つ。多項式の根は小さい順に対応するので、同型はただ 1 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代数閉包の一意性では、同型の選び方はたくさんありました。実閉包では、順序を保つ同型がただ 1 つであることに注意します。</p>

            <ContentBox type="remark" title="実閉包と代数閉包">
                <p>代数閉包には多くの自己同型がありますが、実閉包の <InlineMath math="F" /> 上の自己同型は恒等写像だけです。順序があるため、根を大きさの順に区別できるからです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、実閉体を特徴づけ、実閉包の一意性を示しました。次の節では、代数閉体との意外に近い関係を述べます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>実閉体は、<InlineMath math="R(\sqrt{-1})" /> が代数閉体となる順序体である。</li>
                    <li>実閉体では多項式の中間値の定理とスツルムの定理が成り立つ。</li>
                    <li>順序体の実閉包は、ただ 1 つの同型を除いて一意である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
