import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrderedFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実数体では、四則演算と大小関係が両立しています。正の数どうしの和と積は正で、どの数の 2 乗も <InlineMath math="0" /> 以上です。</p>

            <p className="leading-relaxed">この章では、こうした大小関係をもつ体を代数的に研究します。解析の極限を使わずに、実数の性質のどこまでが代数から従うかを調べます。この節では、順序がいつ存在し、いつ拡大体に延長できるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序と形式的実体</h2>

            <p className="leading-relaxed">順序は、どの 2 元が大きいかを直接指定しなくても、「正の元」の集合を指定すれば記述できます。<InlineMath math="a" /> より <InlineMath math="b" /> が大きいとは、<InlineMath math="b - a" /> が正だということです。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (順序体)">
                <p>体 <InlineMath math="F" /> の部分集合 <InlineMath math="P" /> が次の条件を満たすとき、<InlineMath math="P" /> を <InlineMath math="F" /> の<b>順序</b>の<b>正錐（positive cone）</b>という。</p>
                <BlockMath math="\begin{aligned} & P + P \subset P, \quad P \cdot P \subset P, \\ & P \cup (-P) = F, \quad P \cap (-P) = \lbrace 0 \rbrace \end{aligned}" />
                <p className="mt-2"><InlineMath math="a - b \in P" /> を <InlineMath math="a \geq b" /> と書く。順序を指定した体を<b>順序体（ordered field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (順序体の例)">
                <p>(1) <InlineMath math="\mathbb{Q}" /> と <InlineMath math="\mathbb{R}" /> は通常の大小で順序体である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}(t)" /> は、十分大きな実数 <InlineMath math="s" /> で <InlineMath math="r(s) > 0" /> となる <InlineMath math="r" /> と <InlineMath math="0" /> を正錐とすると順序体になる。この順序で <InlineMath math="t" /> はどの実数よりも大きい。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Q}(\sqrt{2})" /> は、<InlineMath math="\sqrt{2}" /> を <InlineMath math="\pm \sqrt{2}" /> に写す 2 つの埋め込みに対応して、2 つの順序をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">順序体では、<InlineMath math="0" /> でない元の 2 乗は正です。<InlineMath math="a \in P" /> でも <InlineMath math="-a \in P" /> でも <InlineMath math="a^2 \in P" /> だからです。したがって平方の和も正で、<InlineMath math="-1" /> は平方の和になりません。この性質だけを取り出します。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (形式的実体)">
                <p><InlineMath math="-1" /> が <InlineMath math="F" /> の元の平方の有限和で表せない体を<b>形式的実体（formally real field）</b>という。実体ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (実体とそうでない体)">
                <p><InlineMath math="\mathbb{R}" /> の部分体は形式的実体である。<InlineMath math="\mathbb{C}" /> では <InlineMath math="-1 = i^2" />、標数 <InlineMath math="p" /> の体では <InlineMath math="-1" /> は <InlineMath math="1" /> の <InlineMath math="p - 1" /> 個の和なので、どちらも形式的実体でない。</p>
            </ContentBox>

            <p className="leading-relaxed">必要条件として取り出したこの性質は、実は十分条件でもあります。順序を作るために、順序の「部分的な版」を使います。<InlineMath math="F" /> の部分集合 <InlineMath math="T" /> が、和と積で閉じ、すべての平方を含み、<InlineMath math="-1" /> を含まないとき、前順序とよびます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (順序の存在)">
                <p>(1) 体 <InlineMath math="F" /> の前順序 <InlineMath math="T" /> と <InlineMath math="a \notin T" /> に対して、<InlineMath math="T" /> を含み <InlineMath math="-a" /> を含む順序が存在する。</p>
                <p className="mt-2">(2) <InlineMath math="F" /> が順序をもつことと、形式的実体であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、前順序 <InlineMath math="T" /> と <InlineMath math="a \notin T" /> に対し、<InlineMath math="T' = T - a T" /> が前順序であることを示す。和と積で閉じることは <InlineMath math="a^2 \in T" /> から従う。<InlineMath math="-1 = s - a t" />（<InlineMath math="s, t \in T" />）なら、<InlineMath math="t \neq 0" /> で <InlineMath math="a = (1 + s) t (1/t)^2 \in T" /> となり矛盾する。</p>
                <p className="mt-2">(1) <InlineMath math="T'" /> を含む前順序のうち極大なもの <InlineMath math="P" /> をとる（ツォルンの補題）。<InlineMath math="b \notin P" /> なら <InlineMath math="P - b P" /> は前順序なので極大性により <InlineMath math="P" /> に等しく、<InlineMath math="-b \in P" /> である。<InlineMath math="c \neq 0" /> が <InlineMath math="P \cap (-P)" /> に入ると <InlineMath math="-1 = c (-c) c^{-2} \in P" /> となる。よって <InlineMath math="P" /> は順序である。</p>
                <p className="mt-2">(2) 順序があれば形式的実体であることは上で見た。逆に形式的実体では平方和の全体が前順序で、(1) を <InlineMath math="a = -1" /> に適用すれば順序がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明では、前順序を極大になるまで大きくしました。その帰結として、「どの順序でも正」という性質が、平方和という代数的な形で書けます。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (全順序で正の元)">
                <p><InlineMath math="F" /> を形式的実体とする。<InlineMath math="a \in F" /> がすべての順序で <InlineMath math="a \geq 0" /> であることと、<InlineMath math="a" /> が平方の有限和であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平方和はどの順序でも非負である。<InlineMath math="a" /> が平方和でなければ、平方和の全体 <InlineMath math="T" /> は前順序で <InlineMath math="a \notin T" /> なので、Theorem 6.1-1 により <InlineMath math="-a" /> を含む順序がある。<InlineMath math="a \neq 0" /> なので、この順序で <InlineMath math="a < 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">順序について調べることと、平方和について調べることが結び付きました。有理数体で具体的に見ます。</p>

            <ContentBox type="example" title="Example 6.1-3 (有理数体の平方和)">
                <p><InlineMath math="\mathbb{Q}" /> の順序は通常のものだけなので、正の有理数はすべて有理数の平方和である。実際 <InlineMath math="a/b = a b (1/b)^2" /> で、正の整数 <InlineMath math="a b" /> は <InlineMath math="1" /> の和である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序の拡大</h2>

            <p className="leading-relaxed">順序体 <InlineMath math="(F, P)" /> の順序が拡大体 <InlineMath math="K" /> に延長できるとは、<InlineMath math="P" /> を含む <InlineMath math="K" /> の順序があることです。Theorem 6.1-1 の議論から、これは <InlineMath math="-1" /> が <InlineMath math="\displaystyle \sum p_i x_i^2" />（<InlineMath math="p_i \in P" />、<InlineMath math="x_i \in K" />）と表せないことと同値です。</p>

            <p className="leading-relaxed">この条件を、拡大の型ごとに調べます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (順序が延長できる拡大)">
                <p><InlineMath math="(F, P)" /> を順序体とする。次の場合、<InlineMath math="P" /> は <InlineMath math="K" /> に延長できる。</p>
                <p className="mt-2">(1) <InlineMath math="K = F(\sqrt{a})" />、<InlineMath math="a \in P" /></p>
                <p className="mt-2">(2) <InlineMath math="[K : F]" /> が奇数</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle -1 = \sum p_i (u_i + v_i \sqrt{a})^2" /> とし、<InlineMath math="\sqrt{a} \notin F" /> とする。<InlineMath math="F" /> 成分を比べると <InlineMath math="\displaystyle -1 = \sum p_i (u_i^2 + a v_i^2) \in P" /> となり矛盾する。</p>
                <p className="mt-2">(2) 次数 <InlineMath math="n > 1" /> について帰納法を使う。<InlineMath math="K = F(\alpha)" /> とし、<InlineMath math="\alpha" /> の最小多項式を <InlineMath math="f" /> とする。延長できないなら、<InlineMath math="\deg g_i < n" /> の多項式により <InlineMath math="\displaystyle -1 = \sum p_i g_i(\alpha)^2" /> と書ける。よって</p>
                <BlockMath math="1 + \sum p_i g_i(x)^2 = f(x) h(x)" />
                <p className="mt-2">となる。左辺の次数は、最高次の係数が正で打ち消し合わないので偶数で、<InlineMath math="2 n - 2" /> 以下である。よって <InlineMath math="\deg h" /> は奇数で <InlineMath math="n - 2" /> 以下である。<InlineMath math="h" /> の奇数次の既約因子の根 <InlineMath math="\beta" /> では <InlineMath math="\displaystyle -1 = \sum p_i g_i(\beta)^2" /> となり、次数の小さい奇数次拡大 <InlineMath math="F(\beta)" /> で帰納法の仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正の元の平方根の添加と、奇数次の拡大では、順序は延長できました。この事実は、次の節で実閉体を作るときの中心になります。延長できない場合も見ておきます。</p>

            <ContentBox type="example" title="Example 6.1-4 (延長できない拡大)">
                <p><InlineMath math="a < 0" /> なら <InlineMath math="F(\sqrt{a})" /> に順序は延長できない。延長した順序で <InlineMath math="a = (\sqrt{a})^2 \geq 0" /> となるからである。<InlineMath math="\mathbb{Q}(\sqrt{2})" /> の 2 つの順序では、<InlineMath math="\sqrt{2}" /> の符号が異なるので、<InlineMath math="\mathbb{Q}(\sqrt[4]{2})" /> に延長できるのは一方だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">1 つの体に順序がいくつもあることがあります。順序の集まりは、それ自体が研究対象になります。</p>

            <ContentBox type="remark" title="順序の空間">
                <p>体は一般にたくさんの順序をもちます。順序の全体には自然な位相が入り、コンパクトで完全不連結な空間になります。実代数幾何では、この空間が点の集合を補う役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、順序の存在と延長の条件を調べました。次の節では、これ以上延長できない順序体である実閉体を扱います。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>順序は正錐 <InlineMath math="P" /> で指定する。</li>
                    <li>順序をもつことと、<InlineMath math="-1" /> が平方和でないことは同値である。</li>
                    <li>すべての順序で非負の元は、平方和である。</li>
                    <li>順序は、正の元の平方根の添加と奇数次拡大に延長できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
