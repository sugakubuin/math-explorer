import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CantorFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.5 で導入したカントール関数 <InlineMath math="c" />（Definition 1.5-1）は、<InlineMath math="c(0) = 0" /> から <InlineMath math="c(1) = 1" /> まで連続に増加する関数でした（Proposition 1.5-1）。この節では、<InlineMath math="c" /> が a.e. で導関数 <InlineMath math="0" /> をもつことを示し、連続で単調な関数でも微分積分学の基本定理が成り立たない例として調べます。さらに、単調関数を絶対連続な部分と特異な部分に分解します。以下、<InlineMath math="C" /> をカントール集合、<InlineMath math="C_n" /> をその構成の第 <InlineMath math="n" /> 段階の集合（長さ <InlineMath math="3^{-n}" /> の <InlineMath math="2^n" /> 個の閉区間の和、Example 1.4-7）とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カントール関数の微分</h2>

            <p className="leading-relaxed">
                カントール関数は、取り除かれた開区間の上では一定でした。カントール集合は零集合なので、ほとんどすべての点は取り除かれた区間に属します。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (カントール関数の導関数)">
                <p>カントール関数 <InlineMath math="c" /> は <InlineMath math="(0, 1) \setminus C" /> の各点で微分可能で <InlineMath math="c' = 0" /> である。したがって a.e. で <InlineMath math="c' = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(0, 1) \setminus C" /> は、構成の各段階で取り除いた開区間の和集合である。<InlineMath math="x" /> がそのような開区間 <InlineMath math="(\alpha, \beta)" /> に属するとき、Definition 1.5-1 より <InlineMath math="c" /> は <InlineMath math="(\alpha, \beta)" /> 上で一定なので、<InlineMath math="c" /> は <InlineMath math="x" /> で微分可能で <InlineMath math="c'(x) = 0" /> である。<InlineMath math="\lambda(C) = 0" />（Example 1.4-7）なので、例外集合 <InlineMath math="C" />（<InlineMath math="0, 1" /> を含む）は零集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質から、基本定理の等式が破れることがすぐにわかります。
            </p>

            <ContentBox type="example" title="Example 6.5-1 (基本定理が成り立たない例)">
                <p>Proposition 6.5-1 より</p>
                <BlockMath math="\int_0^1 c' \, d\lambda = 0 < 1 = c(1) - c(0)" />
                <p>である。<InlineMath math="c" /> は単調増加なので、ルベーグの定理（Theorem 6.3-3）の不等式 <InlineMath math="\displaystyle \int_0^1 c' \le c(1) - c(0)" /> は成り立っているが、等号にはならない。Example 6.3-6 では跳びが原因であったが、<InlineMath math="c" /> は連続なので、増加はすべて零集合 <InlineMath math="C" /> の上で起きていることになる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                第2基本定理（Theorem 6.4-2）によれば、絶対連続関数では等号が成り立つはずです。したがってカントール関数は絶対連続ではありません。このことを直接にも確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-2 (カントール関数は絶対連続でない)">
                <p>カントール関数 <InlineMath math="c" /> は連続な単調増加関数であり、したがって有界変動であるが、絶対連続ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連続性と単調性は Proposition 1.5-1 であり、単調関数は有界変動である（Example 6.1-1）。<InlineMath math="c" /> が絶対連続ならば、Theorem 6.4-2 と Proposition 6.5-1 より <InlineMath math="\displaystyle c(1) - c(0) = \int_0^1 c' = 0" /> となり、<InlineMath math="c(1) - c(0) = 1" /> に矛盾する。</p>
                <p>直接に示すこともできる。<InlineMath math="C_n" /> を構成する閉区間を <InlineMath math="[\alpha_j, \beta_j]" />（<InlineMath math="j = 1, \dots, 2^n" />）とすると、それらの長さの和は <InlineMath math="(2/3)^n" /> である。<InlineMath math="[0, 1]" /> からこれらを除いた部分は、それまでに取り除いた開区間の和であり、その上で <InlineMath math="c" /> は一定である。よって <InlineMath math="c" /> の増加はすべて <InlineMath math="C_n" /> の区間で起こり</p>
                <BlockMath math="\sum_{j=1}^{2^n} (c(\beta_j) - c(\alpha_j)) = c(1) - c(0) = 1" />
                <p>である。<InlineMath math="\delta > 0" /> に対して <InlineMath math="(2/3)^n < \delta" /> となる <InlineMath math="n" /> をとると、開区間 <InlineMath math="(\alpha_j, \beta_j)" /> は互いに素で長さの和が <InlineMath math="\delta" /> 未満であるのに、変化の和は <InlineMath math="1" /> である。よって <InlineMath math="\varepsilon = 1" /> に対して Definition 6.2-1 の <InlineMath math="\delta" /> は存在しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明の後半を、最初の2段階で具体的に計算します。
            </p>

            <ContentBox type="example" title="Example 6.5-2 (絶対連続性の破れの計算)">
                <p><InlineMath math="n = 1" /> では <InlineMath math="C_1 = [0, 1/3] \cup [2/3, 1]" /> であり、<InlineMath math="c(1/3) = c(2/3) = 1/2" /> なので、増分は <InlineMath math="1/2 + 1/2 = 1" />、区間の長さの和は <InlineMath math="2/3" /> である。</p>
                <p><InlineMath math="n = 2" /> では区間は <InlineMath math="[0, 1/9]" />、<InlineMath math="[2/9, 1/3]" />、<InlineMath math="[2/3, 7/9]" />、<InlineMath math="[8/9, 1]" /> であり、</p>
                <BlockMath math="\begin{aligned} c(1/9) &= c(2/9) = 1/4, \\ c(7/9) &= c(8/9) = 3/4 \end{aligned}" />
                <p>なので、各区間の増分はどれも <InlineMath math="1/4" /> で、和は <InlineMath math="1" /> である。区間の長さの和は <InlineMath math="4/9" /> である。一般に第 <InlineMath math="n" /> 段階では、各区間の増分が <InlineMath math="2^{-n}" />、長さが <InlineMath math="3^{-n}" /> であり、長さの和 <InlineMath math="(2/3)^n \to 0" /> に対して増分の和は常に <InlineMath math="1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特異関数とルベーグ分解への展望</h2>

            <p className="leading-relaxed">
                カントール関数のように、連続に増加するのに導関数がほとんど至るところ <InlineMath math="0" /> になる関数に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 6.5-1 (特異関数)">
                <p>区間上の関数 <InlineMath math="f" /> が<b>特異関数（singular function）</b>であるとは、<InlineMath math="f" /> が定数でない連続な単調関数で、a.e. で <InlineMath math="f' = 0" /> となることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (特異関数の例と非例)">
                <p>(1) カントール関数 <InlineMath math="c" /> は、定数でない連続な単調増加関数で、Proposition 6.5-1 より a.e. で <InlineMath math="c' = 0" /> なので、特異関数である。</p>
                <p>(2) <InlineMath math="f(x) = x + c(x)" /> は連続な単調増加関数であるが、<InlineMath math="c" /> が微分可能で <InlineMath math="c' = 0" /> となる点では <InlineMath math="f' = 1" /> なので、a.e. で <InlineMath math="f' = 1" /> である。よって <InlineMath math="f" /> は特異関数ではない。一方、<InlineMath math="\displaystyle \int_0^1 f' = 1 < 2 = f(1) - f(0)" /> なので、<InlineMath math="f" /> も絶対連続ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.5-3 (2) の関数は、絶対連続な部分 <InlineMath math="x" /> と特異な部分 <InlineMath math="c(x)" /> の和でした。一般の連続な単調関数も、同じように分解できます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.5-3 (単調関数の分解)">
                <p><InlineMath math="f" /> を <InlineMath math="[a, b]" /> 上の単調増加な連続関数とし</p>
                <BlockMath math="f_{ac}(x) = f(a) + \int_a^x f' \, d\lambda, \quad f_s = f - f_{ac}" />
                <p>とおく。このとき <InlineMath math="f_{ac}" /> は絶対連続な単調増加関数であり、<InlineMath math="f_s" /> は単調増加な連続関数で a.e. で <InlineMath math="f_s' = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ルベーグの定理（Theorem 6.3-3）より <InlineMath math="f'" /> は a.e. で存在し、非負かつ可積分なので <InlineMath math="f_{ac}" /> が定まる。Theorem 6.4-1 より <InlineMath math="f_{ac}" /> は絶対連続で、a.e. で <InlineMath math="f_{ac}' = f'" /> である。<InlineMath math="f' \ge 0" /> より <InlineMath math="f_{ac}" /> は単調増加である。<InlineMath math="f_s" /> は連続関数の差なので連続であり、a.e. で <InlineMath math="f_s' = f' - f' = 0" /> である。単調性を示す。<InlineMath math="a \le x < y \le b" /> について、Theorem 6.3-3 を区間 <InlineMath math="[x, y]" /> に適用すると <InlineMath math="\displaystyle \int_x^y f' \le f(y) - f(x)" /> なので</p>
                <BlockMath math="f_s(y) - f_s(x) = f(y) - f(x) - \int_x^y f' \, d\lambda \ge 0" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 6.5-3 (2) の関数で、分解を具体的に確かめます。
            </p>

            <ContentBox type="example" title="Example 6.5-4 (分解の計算)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="f(x) = x + c(x)" /> では、<InlineMath math="f(0) = 0" /> で a.e. で <InlineMath math="f' = 1" /> なので</p>
                <BlockMath math="f_{ac}(x) = 0 + \int_0^x 1 \, d\lambda = x, \quad f_s(x) = f(x) - x = c(x)" />
                <p>である。<InlineMath math="f_s = c" /> は特異関数であり、Proposition 6.5-3 の分解は <InlineMath math="f" /> を絶対連続関数 <InlineMath math="x" /> と特異関数 <InlineMath math="c" /> の和に分けている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この関数の分解は、次章で扱う測度の分解と対応しています。
            </p>

            <ContentBox type="remark" title="関数の分解と測度の分解">
                <p>単調増加な連続関数 <InlineMath math="f" /> は、区間 <InlineMath math="(x, y]" /> に <InlineMath math="f(y) - f(x)" /> を与える測度 <InlineMath math="\mu_f" />（ルベーグ＝スティルチェス測度）を定めます。Proposition 6.5-3 の分解はこの測度の分解に対応し、<InlineMath math="f_{ac}" /> の部分は密度 <InlineMath math="f'" /> をもつ測度 <InlineMath math="f' \, d\lambda" /> を、<InlineMath math="f_s" /> の部分はルベーグ測度と互いに特異な測度（カントール関数ならば零集合 <InlineMath math="C" /> の上に集中した測度）を与えます。不連続な単調関数ではさらに跳びの部分が加わり、点に集中した測度に対応します。これらは §7.4 のルベーグ分解定理として、一般の測度について定式化されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「カントール関数」を学びました。大切な点を次に整理します。次の第7章では「測度の分解と表現定理」を学びます。
            </p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カントール関数は連続な単調増加関数で、a.e. で導関数が <InlineMath math="0" /> なので <InlineMath math="\displaystyle \int_0^1 c' = 0 < 1 = c(1) - c(0)" /> となる。</li>
                    <li>カントール関数は有界変動だが絶対連続ではなく、長さの和が <InlineMath math="(2/3)^n" /> の区間の上で全体の増加 <InlineMath math="1" /> が起こる。</li>
                    <li>定数でない連続な単調関数で導関数が a.e. で <InlineMath math="0" /> のものを特異関数といい、連続な単調増加関数は絶対連続関数と（定数または）特異関数の和に分解される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
