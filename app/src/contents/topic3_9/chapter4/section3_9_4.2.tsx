import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_1 } from '../figures/Figures';

export default function UniversalityOfPolynomialRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                多項式の変数 <InlineMath math="x" /> には、どんな値でも代入できます。この「自由に代入できる」という性質を、環準同型の言葉で正確に述べたものが多項式環の普遍性です。この節では普遍性を証明し、その応用として因数定理と、整域上の多項式の根の個数の評価を導きます。以下、環は可換とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代入準同型と普遍性</h2>

            <p className="leading-relaxed">
                係数を準同型 <InlineMath math="\varphi" /> で送り、<InlineMath math="x" /> に元 <InlineMath math="s" /> を代入する操作は、環準同型になります。しかも、そのような準同型は他にありません。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (多項式環の普遍性)">
                <p>可換環の準同型 <InlineMath math="\varphi : R \to S" /> と <InlineMath math="s \in S" /> について、<InlineMath math="\Phi|_R = \varphi" /> かつ <InlineMath math="\Phi(x) = s" /> を満たす環準同型 <InlineMath math="\Phi : R[x] \to S" /> がただ 1 つ存在する。それは</p>
                <BlockMath math="\Phi\Bigl(\sum_i a_i x^i\Bigr) = \sum_i \varphi(a_i)\, s^i" />
                <p>で与えられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>一意性。</b>条件を満たす準同型 <InlineMath math="\Phi" /> は和と積を保つので、<InlineMath math="\Phi(\sum a_i x^i) = \sum \Phi(a_i)\Phi(x)^i = \sum \varphi(a_i)s^i" /> でなければならない。</p>
                <p className="mt-2"><b>存在。</b>上の式で <InlineMath math="\Phi" /> を定める。和を保つことと <InlineMath math="\Phi(1) = \varphi(1) = 1" /> は明らかである。<InlineMath math="f = \sum a_i x^i" />、<InlineMath math="g = \sum b_j x^j" /> とすると、<InlineMath math="S" /> が可換なので</p>
                <BlockMath math="\begin{aligned} \Phi(f)\Phi(g) &= \sum_{i, j} \varphi(a_i)\varphi(b_j) s^{i+j} \\ &= \sum_k \varphi\Bigl(\sum_{i+j=k} a_i b_j\Bigr) s^k \\ &= \Phi(fg) \end{aligned}" />
                <p>である。よって <InlineMath math="\Phi" /> は環準同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                特に <InlineMath math="\varphi" /> が包含写像の場合が、通常の「値の代入」です。
            </p>

            <ContentBox type="definition" title="Definition 4.2-1 (代入準同型と根)">
                <p><InlineMath math="R" /> が <InlineMath math="S" /> の部分環で <InlineMath math="\varphi" /> が包含写像のとき、Theorem 4.2-1 の <InlineMath math="\Phi" /> を <InlineMath math="s" /> における<b>代入準同型</b>（評価写像、evaluation map）といい、<InlineMath math="\Phi(f)" /> を <InlineMath math="f(s)" /> と書く。<InlineMath math="f(s) = 0" /> となる <InlineMath math="s \in S" /> を <InlineMath math="f" /> の <InlineMath math="S" /> における<b>根</b>（root）または零点という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (法 5 での代入)">
                <p><InlineMath math="\varphi : \mathbb{Z} \to \mathbb{Z}/5\mathbb{Z}" /> を自然な射影とし、<InlineMath math="s = \bar{2}" /> とすると、普遍性から準同型 <InlineMath math="\Phi : \mathbb{Z}[x] \to \mathbb{Z}/5\mathbb{Z}" />、<InlineMath math="f \mapsto \bar{f}(\bar{2})" /> が得られる。<InlineMath math="f = x^2 + 1" /> なら <InlineMath math="\Phi(f) = \bar{4} + \bar{1} = \bar{0}" /> である。すなわち <InlineMath math="\bar{2}" /> は <InlineMath math="x^2 + 1" /> の <InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> における根である。同様に <InlineMath math="\bar{3}^2 + \bar{1} = \overline{10} = \bar{0}" /> なので <InlineMath math="\bar{3}" /> も根である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">因数定理と根の個数</h2>

            <p className="leading-relaxed">
                <InlineMath math="x - a" /> はモニックなので、どんな可換環上でも <InlineMath math="x - a" /> による割り算ができます（Theorem 4.1-2）。これから因数定理が従います。
            </p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (因数定理)">
                <p>可換環 <InlineMath math="R" /> 上の多項式 <InlineMath math="f" /> と <InlineMath math="a \in R" /> について、<InlineMath math="f" /> を <InlineMath math="x - a" /> で割った余りは <InlineMath math="f(a)" /> である。特に、<InlineMath math="f(a) = 0" /> であることと、<InlineMath math="f = (x - a)q" /> となる <InlineMath math="q \in R[x]" /> が存在することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>除法の原理より <InlineMath math="f = (x - a)q + r" />、<InlineMath math="\deg r < 1" /> と書けるので、<InlineMath math="r" /> は定数である。<InlineMath math="a" /> における代入準同型を両辺に適用すると、<InlineMath math="f(a) = (a - a)q(a) + r = r" /> である。よって <InlineMath math="f(a) = 0" /> は <InlineMath math="r = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                根を 1 つ見つけると、多項式の次数を下げることができます。
            </p>

            <ContentBox type="example" title="Example 4.2-2 (根による因数分解)">
                <p><InlineMath math="f = x^3 - 6x^2 + 11x - 6" /> は <InlineMath math="f(1) = 1 - 6 + 11 - 6 = 0" /> なので、<InlineMath math="x - 1" /> で割り切れる。実際に割ると</p>
                <BlockMath math="\begin{aligned} f &= (x - 1)(x^2 - 5x + 6) \\ &= (x - 1)(x - 2)(x - 3) \end{aligned}" />
                <p>である。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<><InlineMath math="f=x^3-6x^2+11x-6=(x-1)(x-2)(x-3)" /> のグラフ。根 <InlineMath math="1,2,3" /> で <InlineMath math="x" /> 軸と交わる。</>}>
                <Fig4_2_1 />
            </Figure>

            <p className="leading-relaxed">
                整域上では、因数定理を繰り返し使うことで、根の個数を次数で抑えることができます。
            </p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (根の個数)">
                <p><InlineMath math="D" /> を整域とする。<InlineMath math="0" /> でない <InlineMath math="f \in D[x]" /> の <InlineMath math="D" /> における相異なる根は、高々 <InlineMath math="\deg f" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = \deg f" /> についての帰納法で示す。<InlineMath math="n = 0" /> なら <InlineMath math="f" /> は <InlineMath math="0" /> でない定数で根をもたない。<InlineMath math="n \geq 1" /> とし、<InlineMath math="f" /> が根 <InlineMath math="a" /> をもつとする（もたなければ主張は明らか）。因数定理より <InlineMath math="f = (x - a)q" /> で、Theorem 4.1-1 より <InlineMath math="\deg q = n - 1" /> である。<InlineMath math="b \neq a" /> が <InlineMath math="f" /> の根なら、<InlineMath math="0 = f(b) = (b - a)q(b)" /> で <InlineMath math="b - a \neq 0" />、<InlineMath math="D" /> は整域なので <InlineMath math="q(b) = 0" /> である。帰納法の仮定より <InlineMath math="q" /> の根は高々 <InlineMath math="n - 1" /> 個なので、<InlineMath math="f" /> の根は高々 <InlineMath math="n" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整域の仮定は本質的です。零因子があると、根が次数より多くなりえます。
            </p>

            <ContentBox type="example" title={<span>Example 4.2-3 (<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> 上の <InlineMath math="x^2 - 1" />)</span>}>
                <p><InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> で <InlineMath math="1^2 = 1" />、<InlineMath math="3^2 = 9 = 1" />、<InlineMath math="5^2 = 25 = 1" />、<InlineMath math="7^2 = 49 = 1" /> なので、2 次式 <InlineMath math="x^2 - 1" /> は 4 個の根 <InlineMath math="\bar{1}, \bar{3}, \bar{5}, \bar{7}" /> をもつ。証明が破綻する箇所は、<InlineMath math="(3 - 1)q(3) = 0" /> から <InlineMath math="q(3) = 0" /> を導く部分である。実際 <InlineMath math="q = x + 1" /> で <InlineMath math="q(3) = 4 \neq 0" /> だが、<InlineMath math="2 \cdot 4 = 0" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.2-4 (<InlineMath math="x^p - x" /> の根)</span>}>
                <p>素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}" /> の <InlineMath math="0" /> でない元は位数 <InlineMath math="p - 1" /> の群 <InlineMath math="\mathbb{F}_p^\times" /> の元なので、ラグランジュの定理より <InlineMath math="a^{p-1} = 1" />、したがって <InlineMath math="a^p = a" /> である（フェルマーの小定理）。<InlineMath math="a = 0" /> でも成り立つので、<InlineMath math="x^p - x" /> は <InlineMath math="p" /> 個の根をもち、Corollary 4.2-1 の上限に達している。因数定理を繰り返し使うと</p>
                <BlockMath math="x^p - x = \prod_{a \in \mathbb{F}_p} (x - a)" />
                <p>を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後の例は、多項式と関数の違いについて注意を促します。
            </p>

            <ContentBox type="remark" title="多項式と多項式関数">
                <p><InlineMath math="\mathbb{F}_p" /> 上で <InlineMath math="x^p" /> と <InlineMath math="x" /> は異なる多項式（係数列が異なる）ですが、Example 4.2-4 より <InlineMath math="\mathbb{F}_p" /> の各点で同じ値をとります。したがって、有限体上では多項式を関数とみなすと情報が失われます。一方、無限整域 <InlineMath math="D" /> 上では、すべての点で同じ値をとる 2 つの多項式の差は無限個の根をもつので、Corollary 4.2-1 より <InlineMath math="0" /> です。このため <InlineMath math="\mathbb{R}" /> や <InlineMath math="\mathbb{C}" /> 上では、多項式と多項式関数を同一視できます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>普遍性：準同型 <InlineMath math="\varphi : R \to S" /> と <InlineMath math="s \in S" /> から、<InlineMath math="x \mapsto s" /> となる準同型 <InlineMath math="R[x] \to S" /> がただ 1 つ定まる。</li>
                    <li>因数定理：<InlineMath math="f(a) = 0" /> と <InlineMath math="(x - a) \mid f" /> は同値である。</li>
                    <li>整域上の <InlineMath math="0" /> でない多項式の根は高々 <InlineMath math="\deg f" /> 個である。零因子があると成り立たない。</li>
                    <li><InlineMath math="\mathbb{F}_p" /> 上で <InlineMath math="\displaystyle x^p - x = \prod_{a} (x - a)" /> であり、多項式と多項式関数は区別が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
