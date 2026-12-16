import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_6_1, Fig3_6_2 } from '../figures/Figures';

export default function MobiusComputations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">メビウス反転公式を実際に使うには、その半順序集合のメビウス関数を知っている必要があります。この節では、組合せ論で特によく現れる3つの半順序集合で、メビウス関数を計算します。</p>

            <p className="leading-relaxed">1つ目は有限集合の部分集合全体で、ここでのメビウス反転は包除原理そのものです。2つ目は正の整数の約数全体で、前の節とは別の方法、すなわち直積への分解によって整数論のメビウス関数を再び得ます。3つ目は集合の分割全体で、メビウス関数の値に階乗が現れます。その計算には、写像を「どの元が同じ値をとるか」で分類するという、§1.4 の考え方を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分集合の束と包除原理</h2>

            <p className="leading-relaxed">部分集合の半順序集合では、2つの元に対して、両方を含む最小の元（和集合）と、両方に含まれる最大の元（共通部分）がいつも存在します。この性質をもつ半順序集合には名前がついています。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (束と部分集合の束)">
                <p>半順序集合 <InlineMath math="L" /> の任意の2元 <InlineMath math="x, y" /> に、<InlineMath math="x, y" /> 以上の元のうち最小のもの <InlineMath math="x \vee y" />（<b>結び（join）</b>）と、<InlineMath math="x, y" /> 以下の元のうち最大のもの <InlineMath math="x \wedge y" />（<b>交わり（meet）</b>）が存在するとき、<InlineMath math="L" /> を <b>束（そく、lattice）</b>という。格子とも呼ばれる。</p>
                <p className="mt-2"><InlineMath math="[n]" /> の部分集合全体を包含関係で順序づけたものを <b>部分集合の束（ブール束、Boolean lattice）</b>といい、<InlineMath math="B_n" /> と書く。<InlineMath math="B_n" /> では <InlineMath math="S \vee T = S \cup T" />、<InlineMath math="S \wedge T = S \cap T" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.6-1 (<InlineMath math="B_3" />)</span>}>
                <p><InlineMath math="B_3" /> は8個の元をもち、ハッセ図は立方体の形になる。たとえば <InlineMath math="\{1\} \vee \{2\} = \{1, 2\}" />、<InlineMath math="\{1, 2\} \wedge \{2, 3\} = \{2\}" /> である。<InlineMath math="12" /> の約数の半順序集合も束で、結びは最小公倍数、交わりは最大公約数である。</p>
            </ContentBox>

            <Figure label="Figure 3.6-1" caption={<>Example 3.6-1 の部分集合の束 <InlineMath math="B_3" /> のハッセ図。下から元の個数が <InlineMath math="0, 1, 2, 3" /> の部分集合が並ぶ</>}>
                <Fig3_6_1 />
            </Figure>

            <p className="leading-relaxed">図の立方体の形は、<InlineMath math="B_3" /> が2元の鎖 <InlineMath math="\{0 < 1\}" /> の3つの直積であることを表しています。部分集合 <InlineMath math="S" /> に、各元 <InlineMath math="i" /> が入っていれば <InlineMath math="1" />、入っていなければ <InlineMath math="0" /> を並べたベクトルを対応させればよいのです。この見方で、メビウス関数がすぐに求まります。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.6-1 (<InlineMath math="B_n" /> のメビウス関数)</span>}>
                <p><InlineMath math="S \subset T \subset [n]" /> のとき、次が成り立つ。</p>
                <BlockMath math="\mu_{B_n}(S, T) = (-1)^{|T \setminus S|}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>2元の鎖 <InlineMath math="C = \{0 < 1\}" /> のメビウス関数は <InlineMath math="\mu_C(0,0) = \mu_C(1,1) = 1" />、<InlineMath math="\mu_C(0,1) = -1" /> である。<InlineMath math="S \mapsto (\mathbf{1}_S(1), \ldots, \mathbf{1}_S(n))" /> は <InlineMath math="B_n" /> から直積 <InlineMath math="C^n = C \times \cdots \times C" /> への全単射で、<InlineMath math="S \subset T" /> と各成分で <InlineMath math="\mathbf{1}_S(i) \le \mathbf{1}_T(i)" /> となることは同値である。Proposition 3.4-1 をくり返し使うと、</p>
                <BlockMath math="\mu_{B_n}(S, T) = \prod_{i=1}^{n}\mu_C\bigl(\mathbf{1}_S(i), \mathbf{1}_T(i)\bigr)" />
                <p>であり、因子が <InlineMath math="-1" /> になるのは <InlineMath math="i \in T \setminus S" /> のときだけなので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このメビウス関数を上向きのメビウス反転公式に代入すると、包除原理が出てきます。§3.1 の篩の公式が、メビウス反転の特別な場合であることを確かめます。</p>

            <ContentBox type="example" title="Example 3.6-2 (篩の公式の導き直し)">
                <p>有限集合 <InlineMath math="U" /> の部分集合 <InlineMath math="A_1, \ldots, A_n" /> を考える。<InlineMath math="T \subset [n]" /> に対して、<InlineMath math="g(T)" /> を、属する <InlineMath math="A_i" /> の添字の集合がちょうど <InlineMath math="T" /> である <InlineMath math="U" /> の元の個数とする。<InlineMath math="\displaystyle f(T) = \sum_{S \supset T}g(S)" /> は、<InlineMath math="T" /> のすべての添字の <InlineMath math="A_i" /> に属する元の個数なので、<InlineMath math="f(T) = |A_T|" />（<InlineMath math="A_\emptyset = U" />）である。Theorem 3.5-2 と Theorem 3.6-1 より、次を得る。</p>
                <BlockMath math="g(\emptyset) = \sum_{S \subset [n]}\mu(\emptyset, S)f(S) = \sum_{S \subset [n]}(-1)^{|S|}|A_S|" />
                <p>左辺は、どの <InlineMath math="A_i" /> にも属さない元の個数である。これは Theorem 3.1-2 の篩の公式にほかならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整除ポセット</h2>

            <p className="leading-relaxed">Example 3.4-3 では、<InlineMath math="12" /> の約数の半順序集合が2つの鎖の直積と同じ形であることを見ました。素因数分解を使うと、どの正の整数の約数も同じように扱えます。</p>

            <ContentBox type="proposition" title="Proposition 3.6-1 (約数の半順序集合の分解)">
                <p><InlineMath math="n = p_1^{a_1}\cdots p_r^{a_r}" />（<InlineMath math="p_i" /> は相異なる素数、<InlineMath math="a_i \ge 1" />）とする。<InlineMath math="n" /> の約数全体を整除関係で順序づけた半順序集合は、鎖 <InlineMath math="\{0 < 1 < \cdots < a_i\}" /> の直積と、次の対応で順序を保って1対1に対応する。</p>
                <BlockMath math="p_1^{b_1}\cdots p_r^{b_r} \longmapsto (b_1, \ldots, b_r)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素因数分解の一意性より、<InlineMath math="n" /> の約数はちょうど <InlineMath math="p_1^{b_1}\cdots p_r^{b_r}" />（<InlineMath math="0 \le b_i \le a_i" />）の形の数で、指数の組 <InlineMath math="(b_1, \ldots, b_r)" /> はただ1つに決まる。よって対応は全単射である。また <InlineMath math="p_1^{b_1}\cdots p_r^{b_r}" /> が <InlineMath math="p_1^{c_1}\cdots p_r^{c_r}" /> を割り切ることは、すべての <InlineMath math="i" /> で <InlineMath math="b_i \le c_i" /> であることと同値なので、順序を保つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">直積に分解できたので、メビウス関数は各素因数の鎖ごとの値の積になります。</p>

            <ContentBox type="example" title="Example 3.6-3 (積の公式による計算)">
                <p><InlineMath math="12 = 2^2 \cdot 3" /> の約数は、鎖 <InlineMath math="\{0,1,2\}" /> と鎖 <InlineMath math="\{0,1\}" /> の直積に対応する。鎖のメビウス関数（Example 3.4-1 (1)）と Proposition 3.4-1 より、次のようになる。</p>
                <BlockMath math="\begin{aligned} \mu(1, 12) &= \mu(0, 2)\,\mu(0, 1) = 0 \cdot (-1) = 0, \\ \mu(1, 6) &= \mu(0, 1)\,\mu(0, 1) = (-1)(-1) = 1 \end{aligned}" />
                <p>一般に <InlineMath math="\displaystyle \mu(1, n) = \prod_i \mu(0, a_i)" /> は、ある <InlineMath math="a_i \ge 2" /> なら <InlineMath math="0" />、すべて <InlineMath math="a_i = 1" /> なら <InlineMath math="(-1)^r" /> で、整数論のメビウス関数 <InlineMath math="\mu(n)" /> と一致する。これは Theorem 3.5-3 (1) の別証明になっている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分割ポセット</h2>

            <p className="leading-relaxed">最後に、§1.4 で数えた集合の分割を、細かさで順序づけます。ブロックをまとめていくと、分割は粗くなっていきます。</p>

            <ContentBox type="definition" title="Definition 3.6-2 (分割ポセット)">
                <p><InlineMath math="[n]" /> の分割全体の集合を <InlineMath math="\Pi_n" /> とする。分割 <InlineMath math="\pi, \sigma" /> について、<InlineMath math="\pi" /> の各ブロックが <InlineMath math="\sigma" /> のどれかのブロックに含まれるとき、<InlineMath math="\pi" /> は <InlineMath math="\sigma" /> の <b>細分（refinement）</b>であるといい、<InlineMath math="\pi \le \sigma" /> と書く。<InlineMath math="(\Pi_n, \le)" /> を <b>分割ポセット（partition lattice）</b>という。すべてのブロックが1元の分割を <InlineMath math="\hat{0}" />、ブロックが <InlineMath math="[n]" /> だけの分割を <InlineMath math="\hat{1}" /> と書く。分割 <InlineMath math="\pi" /> のブロックの個数を <InlineMath math="|\pi|" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 3.6-4 (<InlineMath math="\Pi_3" />)</span>}>
                <p>ブロックを縦線で区切って書くと、<InlineMath math="\Pi_3" /> の元は <InlineMath math="\hat{0} = 1|2|3" />、<InlineMath math="12|3" />、<InlineMath math="13|2" />、<InlineMath math="23|1" />、<InlineMath math="\hat{1} = 123" /> の5個である。真ん中の3個はどれも <InlineMath math="\hat{0}" /> を被覆し、<InlineMath math="\hat{1}" /> に被覆される。メビウス関数は次のようになる。</p>
                <BlockMath math="\mu(\hat{0}, 12|3) = -1, \qquad \mu(\hat{0}, \hat{1}) = -(1 - 3) = 2" />
            </ContentBox>

            <Figure label="Figure 3.6-2" caption={<>Example 3.6-4 の分割ポセット <InlineMath math="\Pi_3" /> のハッセ図と、各元での値 <InlineMath math="\mu(\hat{0}, \cdot)" /></>}>
                <Fig3_6_2 />
            </Figure>

            <p className="leading-relaxed">図の <InlineMath math="\mu(\hat{0}, \hat{1}) = 2 = 2!" /> は、一般に <InlineMath math="(n-1)!" /> に符号をつけたものになります。証明では、写像 <InlineMath math="h \colon [n] \to [x]" /> に、「同じ値をとる元を同じブロックに入れた分割」（<InlineMath math="h" /> の <b>核</b>と呼び、<InlineMath math="\ker h" /> と書く）を対応させます。<InlineMath math="\ker h" /> のブロックは、空でない逆像 <InlineMath math="h^{-1}(c)" /> の全体です。</p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (分割ポセットのメビウス関数)">
                <p><InlineMath math="n \ge 1" /> に対して、次が成り立つ。</p>
                <BlockMath math="\mu_{\Pi_n}(\hat{0}, \hat{1}) = (-1)^{n-1}(n-1)!" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の整数 <InlineMath math="x" /> を固定する。<InlineMath math="\pi \in \Pi_n" /> に対して、<InlineMath math="g(\pi)" /> を <InlineMath math="\ker h = \pi" /> となる写像 <InlineMath math="h \colon [n] \to [x]" /> の個数、<InlineMath math="f(\pi)" /> を <InlineMath math="\ker h \ge \pi" /> となる写像の個数とする。</p>
                <p className="mt-2"><InlineMath math="\ker h = \pi" /> となるのは、<InlineMath math="\pi" /> の各ブロックに相異なる値を割り当てたときなので、<InlineMath math="g(\pi) = (x)_{|\pi|}" /> である。<InlineMath math="\ker h \ge \pi" /> となるのは、<InlineMath math="h" /> が <InlineMath math="\pi" /> の各ブロック上で一定のときなので、<InlineMath math="f(\pi) = x^{|\pi|}" /> である。写像を核で分類すると <InlineMath math="\displaystyle f(\pi) = \sum_{\sigma \ge \pi}g(\sigma)" /> なので、Theorem 3.5-2 より次を得る。</p>
                <BlockMath math="(x)_n = g(\hat{0}) = \sum_{\sigma \in \Pi_n}\mu(\hat{0}, \sigma)\,x^{|\sigma|}" />
                <p>両辺は <InlineMath math="x" /> の多項式で、すべての正の整数 <InlineMath math="x" /> で一致するので、多項式として等しい（Theorem 1.4-4 の証明と同じ理由）。<InlineMath math="x" /> の1次の係数を比べる。右辺で <InlineMath math="|\sigma| = 1" /> となるのは <InlineMath math="\sigma = \hat{1}" /> だけなので、係数は <InlineMath math="\mu(\hat{0}, \hat{1})" /> である。左辺 <InlineMath math="x(x-1)\cdots(x-n+1)" /> の1次の係数は <InlineMath math="(-1)(-2)\cdots(-(n-1)) = (-1)^{n-1}(n-1)!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の値を、<InlineMath math="n = 4" /> の下降階乗の係数から直接確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.6-5 (<InlineMath math="n = 4" /> の場合)</span>}>
                <p>定理より <InlineMath math="\mu_{\Pi_4}(\hat{0}, \hat{1}) = (-1)^3 \cdot 3! = -6" /> である。実際、<InlineMath math="(x)_4 = x(x-1)(x-2)(x-3)" /> の1次の係数は <InlineMath math="(-1)(-2)(-3) = -6" /> である。<InlineMath math="n = 3" /> では <InlineMath math="(-1)^2 \cdot 2! = 2" /> で、Example 3.6-4 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">分割ポセットは、組合せ論の外でも重要な役割を果たします。</p>

            <ContentBox type="remark" title="分割ポセットが現れる場面">
                <p>分割ポセットのメビウス関数の絶対値 <InlineMath math="(n-1)!" /> は、さまざまな分野に顔を出します。確率論では、確率変数の「モーメント」と「キュムラント」を互いに書き換える公式が、分割ポセットでのメビウス反転です。代数学では、自由リー代数の多重線形部分の次元が <InlineMath math="(n-1)!" /> になることと結びついています。幾何学では、<InlineMath math="x_i = x_j" /> という超平面の配置の研究に、分割ポセットが交わりの構造として現れます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、部分集合の束、約数の半順序集合、分割ポセットのメビウス関数を計算しました。部分集合の束でのメビウス反転は包除原理そのものであり、メビウス反転は包除原理の自然な一般化であることが確かめられました。これで第3章を終えます。次の章では、対称性で同じとみなせるものを数える方法として、群の作用とポリアの計数定理を学びます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>部分集合の束 <InlineMath math="B_n" /> は2元の鎖の直積で、<InlineMath math="\mu(S,T) = (-1)^{|T \setminus S|}" /> である</li>
                    <li><InlineMath math="B_n" /> での上向きのメビウス反転は、篩の公式（包除原理）になる</li>
                    <li>約数の半順序集合は鎖の直積に分解され、積の公式から整数論のメビウス関数が出る</li>
                    <li>分割ポセットでは <InlineMath math="\mu(\hat{0},\hat{1}) = (-1)^{n-1}(n-1)!" /> で、写像を核で分類して示される</li>
                </ul>
            </ContentBox>
        </section>
    );
}
