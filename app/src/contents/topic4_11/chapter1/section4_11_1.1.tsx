import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlgebraicIndependence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">体論の基礎では、多項式の根になる元、つまり代数的元を中心に拡大を調べました。<InlineMath math="\sqrt{2}" /> や <InlineMath math="1" /> の冪根を添加して、有限次の拡大を作り、そこにガロア理論を適用しました。</p>

            <p className="leading-relaxed">しかし、体の拡大はそれだけではありません。有理数体に円周率を添加した体や、多項式の分数全体がつくる有理関数体は、どんな多項式の関係も満たさない元を含んでいます。</p>

            <p className="leading-relaxed">この章では、根にならない元がいくつも集まった拡大を扱います。1 つの元が超越的かどうかだけでなく、複数の元の「間」に多項式の関係があるかどうかが問題になります。以下、<InlineMath math="K/F" /> は体の拡大とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的独立性</h2>

            <p className="leading-relaxed">元 <InlineMath math="\alpha" /> が超越的であるとは、代入準同型 <InlineMath math="F[x] \to K" /> が単射であることでした。これは、<InlineMath math="\alpha" /> がどんな <InlineMath math="0" /> でない多項式の根にもならないという意味です。</p>

            <p className="leading-relaxed">複数の元の場合も、同じ考え方を多変数の代入に広げます。個々の元が超越的でも、互いの間に関係式があれば独立とはいえません。たとえば <InlineMath math="\pi" /> と <InlineMath math="\pi^2" /> は、どちらも超越的ですが <InlineMath math="y = x^2" /> という関係で結ばれています。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (代数的独立・代数的従属)">
                <p><InlineMath math="\alpha_1, \ldots, \alpha_n \in K" /> とする。次の代入準同型が単射であるとき、<InlineMath math="\alpha_1, \ldots, \alpha_n" /> は <InlineMath math="F" /> 上<b>代数的独立（algebraically independent）</b>であるという。</p>
                <BlockMath math="F[x_1, \ldots, x_n] \to K, \quad f \mapsto f(\alpha_1, \ldots, \alpha_n)" />
                <p className="mt-2">単射でないとき、すなわち <InlineMath math="0" /> でない多項式 <InlineMath math="f" /> で次を満たすものがあるとき、<b>代数的従属（algebraically dependent）</b>であるという。</p>
                <BlockMath math="f(\alpha_1, \ldots, \alpha_n) = 0" />
                <p className="mt-2">部分集合 <InlineMath math="S \subset K" /> は、その相異なる元からなるどの有限列も代数的独立であるとき、<InlineMath math="F" /> 上代数的独立であるという。空集合は代数的独立とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (独立な元と従属な元)">
                <p>(1) <InlineMath math="\pi" /> は超越数なので、1 個の元 <InlineMath math="\pi" /> は <InlineMath math="\mathbb{Q}" /> 上代数的独立である。一方 <InlineMath math="\sqrt{2}" /> は <InlineMath math="x^2 - 2" /> の根なので、代数的従属である。</p>
                <p className="mt-2">(2) <InlineMath math="\pi" /> と <InlineMath math="\pi^2" /> はどちらも超越数だが、<InlineMath math="f = x_1^2 - x_2" /> が <InlineMath math="f(\pi, \pi^2) = 0" /> を満たすので、代数的従属である。</p>
                <p className="mt-2">(3) 有理関数体 <InlineMath math="F(s, t)" /> の <InlineMath math="s, t" /> は代数的独立である。<InlineMath math="f(s, t) = 0" /> は、<InlineMath math="f" /> が零多項式であることを意味するからである。</p>
            </ContentBox>

            <p className="leading-relaxed">代数的独立な元は、どんな関係式も満たしません。そのため、有理関数体の不定元とまったく同じように計算できます。次の命題は、この直観を体の同型として述べます。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (有理関数体との同型)">
                <p><InlineMath math="\alpha_1, \ldots, \alpha_n \in K" /> が <InlineMath math="F" /> 上代数的独立ならば、<InlineMath math="x_i \mapsto \alpha_i" /> により次の同型が定まる。</p>
                <BlockMath math="F(x_1, \ldots, x_n) \cong F(\alpha_1, \ldots, \alpha_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>代数的独立性から、代入準同型 <InlineMath math="F[x_1, \ldots, x_n] \to K" /> は単射である。商体の普遍性（3-9 環論 の Theorem 4.3-2）により、これは体の準同型 <InlineMath math="F(x_1, \ldots, x_n) \to K" /> に延長される。体の準同型は単射であり、像は <InlineMath math="F" /> とすべての <InlineMath math="\alpha_i" /> を含む体で、その元はすべて <InlineMath math="\alpha_i" /> の有理式である。よって像は <InlineMath math="F(\alpha_1, \ldots, \alpha_n)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題により、独立な元を含む計算は、不定元の計算に置き換えられます。たとえば、ある式が <InlineMath math="0" /> かどうかは、多項式として <InlineMath math="0" /> かどうかを調べれば済みます。不定元の冪をとった場合を見てみます。</p>

            <ContentBox type="example" title="Example 1.1-2 (冪をとった不定元)">
                <p><InlineMath math="F(s, t)" /> の元 <InlineMath math="s^2, t^3" /> は <InlineMath math="F" /> 上代数的独立である。実際、<InlineMath math="\displaystyle f = \sum c_{ij} x_1^i x_2^j" /> に対して</p>
                <BlockMath math="f(s^2, t^3) = \sum c_{ij} s^{2i} t^{3j}" />
                <p className="mt-2">であり、<InlineMath math="(i, j)" /> が異なれば単項式 <InlineMath math="s^{2i} t^{3j}" /> も異なる。よって <InlineMath math="f(s^2, t^3) = 0" /> ならすべての <InlineMath math="c_{ij}" /> が <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数的独立性の逐次的な判定</h2>

            <p className="leading-relaxed">何個もの元の独立性を、定義どおりにすべての多項式を調べて確かめるのは大変です。そこで、元を 1 つずつ付け加えながら判定する方法を用意します。</p>

            <p className="leading-relaxed">すでに独立な元が並んでいるとき、新しい元を加えても独立なままかどうかは、その元が、今までの元の生成する体の上で超越的かどうかで決まります。</p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (1 元の追加)">
                <p><InlineMath math="S \subset K" /> を <InlineMath math="F" /> 上代数的独立な集合とし、<InlineMath math="\beta \in K \setminus S" /> とする。このとき、次の 2 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="S \cup \lbrace \beta \rbrace" /> は <InlineMath math="F" /> 上代数的独立である。</p>
                <p className="mt-2">(2) <InlineMath math="\beta" /> は <InlineMath math="F(S)" /> 上超越的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの関係式も有限個の元しか含まないので、<InlineMath math="S = \lbrace \alpha_1, \ldots, \alpha_n \rbrace" /> の場合を示せばよい。</p>
                <p className="mt-2">(1) から (2)：<InlineMath math="\beta" /> が <InlineMath math="F(S)" /> 上代数的であるとする。<InlineMath math="F(S)" /> の元を係数とする <InlineMath math="0" /> でない多項式が <InlineMath math="\beta" /> を根にもつ。各係数は <InlineMath math="\alpha_1, \ldots, \alpha_n" /> の有理式なので、分母の積を掛ければ、<InlineMath math="0" /> でない <InlineMath math="P \in F[x_1, \ldots, x_n, y]" /> で次を満たすものを得る。</p>
                <BlockMath math="P(\alpha_1, \ldots, \alpha_n, \beta) = 0" />
                <p className="mt-2">これは (1) に反する。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="0" /> でない <InlineMath math="P" /> が上の式を満たすとする。<InlineMath math="\displaystyle P = \sum_j c_j(x) y^j" /> と書くと、ある <InlineMath math="c_j" /> は零多項式でない。<InlineMath math="S" /> の独立性から <InlineMath math="c_j(\alpha) \neq 0" /> なので、<InlineMath math="\displaystyle \sum_j c_j(\alpha) y^j" /> は <InlineMath math="\beta" /> を根にもつ <InlineMath math="0" /> でない <InlineMath math="F(S)" /> 係数の多項式である。これは (2) に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を繰り返し使うと、<InlineMath math="\alpha_1, \ldots, \alpha_n" /> が代数的独立であることは、各 <InlineMath math="\alpha_i" /> が <InlineMath math="F(\alpha_1, \ldots, \alpha_{i-1})" /> 上超越的であることと同値だとわかります。多変数の問題が、1 変数の超越性を順に確かめる問題に分解されます。</p>

            <ContentBox type="example" title="Example 1.1-3 (1 次式で作った元)">
                <p><InlineMath math="F(s, t)" /> で、<InlineMath math="s" /> と <InlineMath math="s + t" /> は代数的独立である。まず <InlineMath math="s" /> は <InlineMath math="F" /> 上超越的である。次に <InlineMath math="F(s)" /> 上で <InlineMath math="s + t" /> が代数的なら、<InlineMath math="t = (s + t) - s" /> も <InlineMath math="F(s)" /> 上代数的になる。しかし <InlineMath math="t" /> は <InlineMath math="F(s)" /> 上の不定元なので超越的である。</p>
            </ContentBox>

            <p className="leading-relaxed">「1 つずつ付け加えて、今までのもので表せないことを確かめる」という手順は、ベクトルの一次独立性の判定とそっくりです。この類似は偶然ではありません。次の節で超越基底を作るときの指針になります。</p>

            <ContentBox type="remark" title="一次独立性との類似">
                <p>一次独立は「1 次式の関係がない」こと、代数的独立は「どんな次数の多項式の関係もない」ことです。「生成する（span する）」に対応するのは「残りの元がすべて代数的になる」ことです。この対応のもとで、基底や次元にあたるものが次の節の超越基底と超越次数です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、代数的独立性を定義し、有理関数体との同型と、1 つずつ確かめる判定法を得ました。次の節では、独立な元をできるだけ多く集めた超越基底を調べます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\alpha_1, \ldots, \alpha_n" /> が代数的独立とは、代入準同型 <InlineMath math="F[x_1, \ldots, x_n] \to K" /> が単射であることである。</li>
                    <li>独立な元が生成する体は有理関数体と同型である。</li>
                    <li>独立な集合への <InlineMath math="\beta" /> の追加で独立性が保たれるのは、<InlineMath math="\beta" /> が <InlineMath math="F(S)" /> 上超越的なときである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
