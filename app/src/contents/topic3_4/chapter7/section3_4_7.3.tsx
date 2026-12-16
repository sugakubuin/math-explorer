import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InverseZTransformSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="z" /> 変換 <InlineMath math="X(z)" /> と収束域が与えられたとき、元の列 <InlineMath math="x_n" /> を求めるのが逆 <InlineMath math="z" /> 変換です。Theorem 7.1-1 により、<InlineMath math="x_n" /> は収束域でのローラン展開の係数そのものなので、逆変換は一意に定まります。この節では、ローラン係数を求める3つの方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分分数分解法とべき級数法</h2>

            <p className="leading-relaxed">
                有理関数の逆変換は、部分分数分解して次の基本対に帰着させます。<InlineMath math="z" /> 変換では <InlineMath math="z/(z - a)" /> の形が基本になるので、<InlineMath math="X(z)/z" /> を部分分数分解するのが便利です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (逆変換の基本対)">
                <p><InlineMath math="a \neq 0" /> とする。</p>
                <p>(1) <InlineMath math="\frac{z}{z - a}" /> の逆変換は、収束域 <InlineMath math="|z| > |a|" /> では <InlineMath math="a^nu_n" />、収束域 <InlineMath math="|z| < |a|" /> では <InlineMath math="-a^nu_{-n-1}" /> である。</p>
                <p>(2) <InlineMath math="\frac{az}{(z - a)^2}" /> の逆変換は、収束域 <InlineMath math="|z| > |a|" /> では <InlineMath math="na^nu_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Example 7.1-4 で、それぞれの列の変換が各収束域で <InlineMath math="z/(z - a)" /> になることを示した。ローラン展開の一意性（複素解析）より、各円環で変換が <InlineMath math="z/(z - a)" /> となる列はこれに限る。</p>
                <p>(2) Example 7.2-1 (3) と、同じくローラン展開の一意性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                同じ有理関数を、異なる収束域で逆変換してみます。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (因果的な逆変換)">
                <p><InlineMath math="X(z) = \frac{z^2}{(z - 1)(z - 2)}" /> とし、収束域を <InlineMath math="|z| > 2" /> とする。<InlineMath math="\frac{X(z)}{z} = \frac{z}{(z - 1)(z - 2)} = \frac{-1}{z - 1} + \frac{2}{z - 2}" /> なので</p>
                <BlockMath math="X(z) = -\frac{z}{z - 1} + \frac{2z}{z - 2}" />
                <p>である。<InlineMath math="|z| > 2" /> は両方の項の収束域 <InlineMath math="|z| > 1" />、<InlineMath math="|z| > 2" /> に含まれるので、Proposition 7.3-1 (1) より</p>
                <BlockMath math="x_n = (-1 + 2\cdot 2^n)u_n = (2^{n+1} - 1)u_n" />
                <p>である。初期値定理による <InlineMath math="x_0 = \lim X = 1" /> と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-2 (両側列になる逆変換)">
                <p>同じ <InlineMath math="X(z)" /> を、収束域 <InlineMath math="1 < |z| < 2" /> で逆変換する。第1項 <InlineMath math="-z/(z - 1)" /> は <InlineMath math="|z| > 1" /> の側なので <InlineMath math="-u_n" />、第2項 <InlineMath math="2z/(z - 2)" /> は <InlineMath math="|z| < 2" /> の側なので <InlineMath math="-2\cdot 2^nu_{-n-1}" /> になる。よって</p>
                <BlockMath math="x_n = \begin{cases} -1 & (n \ge 0) \\ -2^{n+1} & (n \le -1) \end{cases}" />
                <p>である。収束域が単位円を含まないので、この列は絶対総和可能でない（<InlineMath math="n \ge 0" /> で減衰しない）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有理関数でない変換では、既知のテイラー展開を使って直接ローラン展開を求めるのが簡単です。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (べき級数法)">
                <p><InlineMath math="X" /> が円環 <InlineMath math="r_1 < |z| < r_2" /> で正則で、そこで <InlineMath math="\displaystyle X(z) = \sum_nc_nz^{-n}" /> と展開されるならば、この円環を収束域に含む列で変換が <InlineMath math="X" /> になるものは <InlineMath math="x_n = c_n" /> に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような列 <InlineMath math="x" /> があれば、Theorem 7.1-1 より <InlineMath math="\sum x_nz^{-n}" /> は同じ円環での <InlineMath math="X" /> のローラン展開である。ローラン展開の一意性（複素解析）から <InlineMath math="x_n = c_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対数関数のように部分分数分解ができない変換に、この方法を使ってみます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (対数関数の逆変換)">
                <p><InlineMath math="X(z) = \log(1 + az^{-1})" />（主枝、収束域 <InlineMath math="|z| > |a|" />）とする。<InlineMath math="|w| < 1" /> での展開 <InlineMath math="\displaystyle \log(1 + w) = \sum_{n\ge 1}(-1)^{n+1}w^n/n" /> に <InlineMath math="w = a/z" /> を代入すると</p>
                <BlockMath math="X(z) = \sum_{n=1}^{\infty}\frac{(-1)^{n+1}a^n}{n}z^{-n}" />
                <p>なので、<InlineMath math="n \ge 1" /> で <InlineMath math="x_n = (-1)^{n+1}a^n/n" />、<InlineMath math="n \le 0" /> で <InlineMath math="x_n = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">留数定理による方法</h2>

            <p className="leading-relaxed">
                ローラン係数は、円周上の積分で表せます。これが逆 <InlineMath math="z" /> 変換の一般的な公式です。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 7.3-1 (逆 <InlineMath math="z" /> 変換の積分公式)</span>}>
                <p><InlineMath math="X" /> の収束域が円環 <InlineMath math="r_1 < |z| < r_2" /> を含むとし、<InlineMath math="r_1 < r < r_2" /> とする。円 <InlineMath math="|z| = r" /> を正の向きに1周する積分について、すべての整数 <InlineMath math="n" /> で次が成り立つ。</p>
                <BlockMath math="x_n = \frac{1}{2\pi i}\oint_{|z|=r}X(z)z^{n-1}\,dz" />
                <p>したがって <InlineMath math="x_n" /> は、円の内部にある <InlineMath math="X(z)z^{n-1}" /> の留数の和に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| = r" /> 上で <InlineMath math="|x_mz^{-m}| = |x_m|r^{-m}" /> であり、<InlineMath math="\displaystyle \sum_m|x_m|r^{-m} < \infty" /> なので、級数 <InlineMath math="\displaystyle X(z)z^{n-1} = \sum_mx_mz^{n-1-m}" /> は円上で一様収束する（ワイエルシュトラスの M 判定法）。よって項別に積分でき、</p>
                <BlockMath math="\oint_{|z|=r}z^{n-1-m}\,dz = \begin{cases} 2\pi i & (m = n) \\ 0 & (m \neq n) \end{cases}" />
                <p>から主張を得る。後半は留数定理（複素解析）による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="n" /> が負になると原点に高位の極が現れて計算が面倒になりますが、そのときは円の外側の留数を使うと簡単になります。
            </p>

            <ContentBox type="example" title="Example 7.3-4 (内側と外側の留数)">
                <p><InlineMath math="X(z) = \frac{z^2}{(z - 0.5)(z - 2)}" />、収束域 <InlineMath math="0.5 < |z| < 2" /> とし、<InlineMath math="r = 1" /> とする。被積分関数は <InlineMath math="\frac{z^{n+1}}{(z - 0.5)(z - 2)}" /> である。</p>
                <p>(1) <InlineMath math="n \ge -1" /> のとき、<InlineMath math="z^{n+1}" /> は正則なので円の内部の極は <InlineMath math="z = 0.5" /> だけであり</p>
                <BlockMath math="x_n = \frac{0.5^{n+1}}{0.5 - 2} = -\frac{1}{3}\cdot 0.5^n" />
                <p>である。</p>
                <p>(2) <InlineMath math="n \le -2" /> のとき、被積分関数は <InlineMath math="|z| \to \infty" /> で <InlineMath math="|z|^{n-1} \le |z|^{-3}" /> 程度で減衰するので、半径 <InlineMath math="R \to \infty" /> の円での積分は 0 に収束する。<InlineMath math="1 < |z| < R" /> の部分に留数定理を使うと、<InlineMath math="x_n" /> は円の外側の極 <InlineMath math="z = 2" /> での留数の符号を変えたものになり</p>
                <BlockMath math="x_n = -\frac{2^{n+1}}{2 - 0.5} = -\frac{4}{3}\cdot 2^n" />
                <p>である。</p>
                <p><InlineMath math="n = -1" /> では (1) の式も <InlineMath math="-\frac{2}{3}" />、(2) の式も <InlineMath math="-\frac{2}{3}" /> を与え、整合している。部分分数分解 <InlineMath math="X = -\frac{1}{3}\frac{z}{z - 0.5} + \frac{4}{3}\frac{z}{z - 2}" /> と Proposition 7.3-1 からも同じ結果が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3つの方法の使い分けをまとめます。
            </p>

            <ContentBox type="remark" title="3つの方法の使い分け">
                <p>有理関数の変換には、<InlineMath math="X(z)/z" /> の部分分数分解と基本対（Proposition 7.3-1）を使うのが最も実用的です。対数関数や指数関数を含む変換には、既知のテイラー展開を使うべき級数法が向いています。積分公式（Theorem 7.3-1）は、逆変換の一意性や存在を論じる一般論や、留数で一気に計算したいときに使います。どの方法でも、収束域を指定しないと答えが決まらないことに注意してください。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「逆<InlineMath math="z" />変換」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §7.4 では「差分方程式と離散システム」を扱います。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>逆変換は収束域でのローラン展開の係数であり、一意に定まる。</li>
                    <li><InlineMath math="z/(z - a)" /> は収束域 <InlineMath math="|z| > |a|" /> で <InlineMath math="a^nu_n" />、<InlineMath math="|z| < |a|" /> で <InlineMath math="-a^nu_{-n-1}" /> に戻る。有理関数は <InlineMath math="X/z" /> を部分分数分解して基本対に帰着させる。</li>
                    <li>超越関数はべき級数展開で係数を読み取る。</li>
                    <li>一般には <InlineMath math="x_n = \frac{1}{2\pi i}\oint X(z)z^{n-1}dz" /> であり、留数の和として計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
