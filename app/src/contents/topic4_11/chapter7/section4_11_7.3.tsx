import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">微分積分学では、多くの関数の原始関数を公式で求めました。しかし <InlineMath math="e^{-x^2}" /> の原始関数は、どう工夫しても初等関数で表せないといわれます。</p>

            <p className="leading-relaxed">「表せない」ことを証明するには、「初等関数」が何かを正確に定める必要があります。この節では体の拡大の言葉でこれを定義し、事実を証明します。この節の体はすべて標数 <InlineMath math="0" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分体</h2>

            <ContentBox type="definition" title="Definition 7.3-1 (微分体と初等拡大)">
                <p>体 <InlineMath math="F" /> と、<InlineMath math="D(a + b) = Da + Db" />、<InlineMath math="D(ab) = a Db + b Da" /> を満たす写像 <InlineMath math="D : F \to F" /> の組を<b>微分体（differential field）</b>という。<InlineMath math="Da = 0" /> となる元の全体を定数体という。</p>
                <p className="mt-2">微分体の拡大で、<InlineMath math="F(\theta)" /> が次のいずれかの形のとき単純初等拡大という。<InlineMath math="\theta" /> が <InlineMath math="F" /> 上代数的、<InlineMath math="D\theta = Du/u" />（<InlineMath math="u \in F^\times" />、<InlineMath math="\theta" /> は対数）、<InlineMath math="D\theta = \theta \, Du" />（<InlineMath math="u \in F" />、<InlineMath math="\theta" /> は指数）。単純初等拡大を有限回繰り返したものを<b>初等拡大</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (有理関数体と初等関数)">
                <p><InlineMath math="\mathbb{C}(x)" /> は通常の微分で微分体で、定数体は <InlineMath math="\mathbb{C}" /> である。<InlineMath math="\log x" /> は <InlineMath math="D\theta = 1/x" /> を満たす対数、<InlineMath math="e^{-x^2}" /> は <InlineMath math="D\theta = -2 x \theta" /> を満たす指数で、<InlineMath math="\mathbb{C}(x, \log x, e^{-x^2})" /> は初等拡大である。</p>
            </ContentBox>

            <p className="leading-relaxed">微分をもつ体を拡大するとき、超越的な元の微分は自由に選べます。一方、代数的な元の微分は、最小多項式を微分することで自動的に決まります。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (代数拡大への微分の延長)">
                <p><InlineMath math="E/F" /> を有限次拡大とすると、<InlineMath math="F" /> の微分は <InlineMath math="E" /> の微分にただ 1 通りに延長できる。<InlineMath math="E/F" /> が正規なら、延長した微分は <InlineMath math="F" /> 上の自己同型と可換である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単拡大 <InlineMath math="E = F(\alpha)" /> の場合を示せば十分である。最小多項式を <InlineMath math="p" />、その係数を微分した多項式を <InlineMath math="p^D" /> とする。<InlineMath math="p(\alpha) = 0" /> を微分すると、次が必要である。</p>
                <BlockMath math="D\alpha = - \frac{p^D(\alpha)}{p'(\alpha)}" />
                <p className="mt-2">逆にこの値 <InlineMath math="\beta" /> を使い、<InlineMath math="g(\alpha) \mapsto g^D(\alpha) + g'(\alpha) \beta" /> とする。<InlineMath math="g" /> が <InlineMath math="p" /> の倍数なら右辺は <InlineMath math="0" /> になるので定義でき、微分の規則を満たす。可換性は、<InlineMath math="\sigma D \sigma^{-1}" /> も <InlineMath math="F" /> の微分の延長なので、一意性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リウヴィルの定理</h2>

            <p className="leading-relaxed">初等拡大は、代数的な元、対数、指数を順に添加して作る拡大です。積分がその中で実行できるなら、その形は非常に限られます。新しい指数関数は現れず、対数が 1 次の形で現れるだけです。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (リウヴィルの定理)">
                <p><InlineMath math="F" /> を微分体、<InlineMath math="\alpha \in F" /> とする。定数体が変わらない初等拡大 <InlineMath math="E" /> に <InlineMath math="Dy = \alpha" /> となる <InlineMath math="y" /> があれば、定数 <InlineMath math="c_i" /> と <InlineMath math="u_i, v \in F" /> により次が成り立つ。</p>
                <BlockMath math="\alpha = \sum_{i} c_i \frac{D u_i}{u_i} + D v" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>段数 <InlineMath math="0" /> なら <InlineMath math="v = y" /> でよい。<InlineMath math="E" /> の最初の段を <InlineMath math="F(\theta)" /> とすると、帰納法により <InlineMath math="u_i, v \in F(\theta)" /> で上の形が成り立つ。これを <InlineMath math="F" /> の元に落とす。</p>
                <p className="mt-2">代数の場合：<InlineMath math="M" /> を <InlineMath math="F(\theta)/F" /> の正規閉包とし、<InlineMath math="n" /> 個の埋め込みを両辺に施して加える。Lemma 7.3-1 により微分と可換なので、<InlineMath math="\displaystyle n \alpha = \sum c_i D(N u_i)/N u_i + D(\mathrm{Tr} \, v)" /> となる（<InlineMath math="N" />、<InlineMath math="\mathrm{Tr}" /> は <InlineMath math="F(\theta)/F" /> のノルムとトレース）。</p>
                <p className="mt-2">超越の場合：<InlineMath math="u_i" /> を素因数分解し、<InlineMath math="\displaystyle \alpha = \sum c_i Da_i/a_i + \sum_p d_p Dp/p + Dv" />（<InlineMath math="a_i \in F" />、<InlineMath math="p" /> はモニック既約多項式、<InlineMath math="d_p" /> は定数）と書き直す。指数の場合の <InlineMath math="p = \theta" /> を除くと、<InlineMath math="p" /> は <InlineMath math="Dp" /> を割らない。対数の場合は <InlineMath math="\deg Dp < \deg p" /> で、<InlineMath math="Dp = 0" /> なら <InlineMath math="p" /> が定数になるからである。指数の場合は、割れば <InlineMath math="D(p_0 \theta^{-m}) = 0" />（<InlineMath math="p_0 \neq 0" /> は定数項、<InlineMath math="m = \deg p" />）となり <InlineMath math="\theta" /> が代数的になる。よって <InlineMath math="v" /> が <InlineMath math="p" /> に <InlineMath math="k" /> 位の極をもてば <InlineMath math="Dv" /> は <InlineMath math="k+1" /> 位の極をもち、打ち消せない。したがって <InlineMath math="v" /> は <InlineMath math="p" /> に極をもたず、<InlineMath math="d_p = 0" /> である。</p>
                <p className="mt-2">対数の場合：<InlineMath math="v \in F[\theta]" /> で <InlineMath math="Dv \in F" /> となる。最高次を比べると <InlineMath math="v = c \theta + w" />（<InlineMath math="c" /> は定数、<InlineMath math="w \in F" />）で、<InlineMath math="c D\theta = c Du/u" /> なので求める形になる。</p>
                <p className="mt-2">指数の場合：<InlineMath math="\displaystyle v = \sum v_k \theta^k" />（負の <InlineMath math="k" /> も許す）で、<InlineMath math="d_\theta D\theta/\theta = D(d_\theta u)" /> である。<InlineMath math="Dv \in F" /> から <InlineMath math="k \neq 0" /> の項は <InlineMath math="D(v_k \theta^k) = 0" /> となり、<InlineMath math="v_k = 0" /> である。よって <InlineMath math="v \in F" /> で、求める形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指数関数は微分しても消えません。この事実を使うと、定理は指数型の積分についての簡単な判定条件になります。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (指数型の積分の判定)">
                <p><InlineMath math="f, g \in \mathbb{C}(x)" />、<InlineMath math="g" /> は定数でないとする。<InlineMath math="f e^g" /> が定数体を <InlineMath math="\mathbb{C}" /> とする初等拡大で原始関数をもてば、<InlineMath math="f = a' + a g'" /> となる <InlineMath math="a \in \mathbb{C}(x)" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\theta = e^g" /> が <InlineMath math="\mathbb{C}(x)" /> 上代数的なら、最小多項式 <InlineMath math="\theta^n + \cdots + a_0" /> を微分して比べると <InlineMath math="a_0'/a_0 = n g'" /> となる。左辺は単純極の和で、<InlineMath math="g'" /> は単純極の項をもたないので、<InlineMath math="g' = 0" /> となり矛盾する。</p>
                <p className="mt-2"><InlineMath math="F = \mathbb{C}(x, \theta)" /> と <InlineMath math="\alpha = f \theta" /> に Theorem 7.3-1 を使う。その証明の指数の場合の極の議論は、<InlineMath math="\alpha" /> が <InlineMath math="\theta" /> の多項式でも成り立つので、<InlineMath math="\mathbb{C}(x)" /> 上で適用すると、<InlineMath math="\displaystyle f \theta = \sum c_i Da_i/a_i + D v" />（<InlineMath math="a_i \in \mathbb{C}(x)" />、<InlineMath math="v \in \mathbb{C}(x)[\theta, \theta^{-1}]" />）の形になる。<InlineMath math="\theta" /> の 1 次の係数を比べると <InlineMath math="f = v_1' + v_1 g'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、冒頭の事実が証明できます。判定条件は、ある有理関数の微分方程式に解がないことを調べる問題になります。</p>

            <ContentBox type="example" title="Example 7.3-2 (ガウス関数の積分)">
                <p><InlineMath math="f = 1" />、<InlineMath math="g = -x^2" /> とする。<InlineMath math="a' - 2 x a = 1" /> となる <InlineMath math="a \in \mathbb{C}(x)" /> はない。<InlineMath math="a" /> が極をもてば、<InlineMath math="a'" /> の極の位数が 1 大きくなって打ち消せないので、<InlineMath math="a" /> は多項式である。<InlineMath math="a \neq 0" /> なら左辺の次数は <InlineMath math="\deg a + 1 \geq 1" /> で、矛盾する。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ方法で、ほかの積分も調べられます。より一般の理論の名前を紹介しておきます。</p>

            <ContentBox type="remark" title="微分ガロア理論">
                <p>線形微分方程式の解が、積分や指数関数を使って表せるかを調べる理論を、微分ガロア理論といいます。そこではガロア群として行列の代数群が現れ、解の公式の有無が群の可解性で判定されます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、微分体の言葉で、初等関数で表せない積分があることを示しました。次の節では、関数体の付値を調べます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>初等拡大は、代数的な元、対数、指数を順に添加した微分体の拡大である。</li>
                    <li>リウヴィルの定理により、初等的な原始関数をもつ元は <InlineMath math="\displaystyle \sum c_i Du_i/u_i + Dv" /> の形になる。</li>
                    <li><InlineMath math="e^{-x^2}" /> の原始関数は初等関数でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
