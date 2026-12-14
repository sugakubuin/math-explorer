import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InfiniteProducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多項式は、零点を使って1次式の積に分解できます。整関数は無限個の零点をもちうるので、同じことをするには無限個の積が必要です。本節では、無限積の収束を定義し、級数の収束と結びつけます。</p>

            <p className="leading-relaxed">数の場合の定義と判定法を整えてから、関数の場合へ進みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">多項式の因数分解は、零点の情報から関数を組み立て直す操作と見ることができます。同じことを整関数で行うには、無限個の因子の積に意味を与えなければなりません。和の場合の級数にあたる理論を、積について作ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">無限積の収束</h2>
            <p className="leading-relaxed">単純に部分積の極限と定めると、<InlineMath math="0" /> への収束という不都合な場合が混じります。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (無限積の収束)">
                <p>無限積 <InlineMath math="\displaystyle \prod_{n=1}^\infty (1 + a_n)" /> が<b>収束する</b>とは、<InlineMath math="0" /> となる因子が有限個で、ある <InlineMath math="N" /> 以降の部分積 <InlineMath math="\displaystyle \prod_{n=N}^{M}(1+a_n)" /> が <InlineMath math="M \to \infty" /> で <InlineMath math="0" /> でない極限をもつことをいう。値は、残りの有限個の因子との積とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (収束と発散)">
                <p><InlineMath math="n \ge 2" /> にわたる積では</p>
                <BlockMath math="\prod_{n=2}^{M}\left(1 - \frac{1}{n^2}\right) = \frac{M+1}{2M} \to \frac12" />
                <p>で収束する。<InlineMath math="\displaystyle \prod_{n=1}^M (1 + 1/n) = M+1" /> は発散する。<InlineMath math="\displaystyle \prod_{n \ge 2}(1 - 1/n) = \lim 1/M = 0" /> は、定義上は収束しないという。</p>
            </ContentBox>
            <p className="leading-relaxed">定義より、収束する積の値が <InlineMath math="0" /> になるのは、ある因子が <InlineMath math="0" /> の場合に限ります。また <InlineMath math="a_n \to 0" /> が必要です。積を和に直すには対数を使います。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (対数の級数との同値性)">
                <p>すべての <InlineMath math="n" /> で <InlineMath math="a_n \ne -1" /> とする。<InlineMath math="\displaystyle \prod(1+a_n)" /> が収束することと、主値の対数の級数</p>
                <BlockMath math="\sum_{n=1}^\infty \mathrm{Log}(1+a_n)" />
                <p>が収束することは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分和を <InlineMath math="S_M" />、部分積を <InlineMath math="P_M" /> とすると <InlineMath math="P_M = e^{S_M}" /> である。<InlineMath math="S_M \to S" /> ならば <InlineMath math="P_M \to e^S \ne 0" /> である。逆に <InlineMath math="P_M \to P \ne 0" /> とする。<InlineMath math="e^{L} = P" /> となる <InlineMath math="L" /> をとると、<InlineMath math="S_M = L + \varepsilon_M + 2\pi ik_M" />（<InlineMath math="\varepsilon_M \to 0" />、<InlineMath math="k_M" /> は整数）と書ける。<InlineMath math="S_{M+1} - S_M = \mathrm{Log}(1+a_{M+1})" /> は、<InlineMath math="a_n \to 0" /> より <InlineMath math="0" /> に近づくので、大きな <InlineMath math="M" /> で <InlineMath math="k_{M+1} = k_M" /> となる。よって <InlineMath math="S_M" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">収束の定義と、級数との関係がわかりました。級数と同じように、順序を気にせず扱える収束の概念があると便利です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対収束</h2>
            <p className="leading-relaxed">順序を入れ替えても値が変わらないための条件を考えます。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (絶対収束)">
                <p><InlineMath math="\displaystyle \sum |\mathrm{Log}(1+a_n)|" /> が（<InlineMath math="a_n = -1" /> の有限個の項を除いて）収束するとき、無限積は<b>絶対収束する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (絶対収束する積)">
                <p><InlineMath math="\displaystyle \prod(1 + (-1)^n/n^2)" /> は絶対収束する。一方 <InlineMath math="a_n = (-1)^{n+1}/\sqrt{n}" /> の積は、<InlineMath math="\displaystyle \sum a_n" /> が収束しても、<InlineMath math="\mathrm{Log}(1+a_n) = a_n - a_n^2/2 + O(n^{-3/2})" /> の第2項が <InlineMath math="\displaystyle -\sum 1/(2n)" /> となるので発散する。</p>
            </ContentBox>
            <p className="leading-relaxed">判定には、対数をとる必要はありません。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (絶対収束の判定)">
                <p>無限積が絶対収束することと、次の条件は同値である。</p>
                <BlockMath math="\sum_{n=1}^\infty |a_n| < \infty" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どちらの条件も <InlineMath math="a_n \to 0" /> を含むので、<InlineMath math="|a_n| \le 1/2" /> としてよい。このとき</p>
                <BlockMath math="\mathrm{Log}(1+a) - a = -\frac{a^2}{2} + \frac{a^3}{3} - \cdots" />
                <p>の絶対値は <InlineMath math="|a|^2/(2(1-|a|)) \le |a|/2" /> である。よって</p>
                <BlockMath math="\frac{|a_n|}{2} \le |\mathrm{Log}(1+a_n)| \le \frac{3|a_n|}{2}" />
                <p>となり、2つの級数の収束は同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">数の無限積の性質がそろったので、因子を関数に取り替えます。目標は、積で定めた関数が正則になり、その零点が各因子の零点の集まりになることです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">正則関数の無限積</h2>
            <p className="leading-relaxed">関数を因子とする積では、広義一様収束が必要です。</p>

            <ContentBox type="theorem" title="Theorem 7.1-3 (正則関数の積)">
                <p><InlineMath math="f_n \in \mathcal{O}(D)" /> で <InlineMath math="\displaystyle \sum|f_n|" /> が広義一様収束するとする。</p>
                <p>(1) <InlineMath math="\displaystyle F = \prod(1+f_n)" /> は広義一様収束し、<InlineMath math="F \in \mathcal{O}(D)" /> である。</p>
                <p>(2) <InlineMath math="F(a) = 0" /> となるのは、ある <InlineMath math="1 + f_n" /> が <InlineMath math="a" /> で <InlineMath math="0" /> のときで、零点の位数は各因子の位数の和である。</p>
                <p>(3) <InlineMath math="F" /> の零点以外で次が成り立つ。</p>
                <BlockMath math="\frac{F'}{F} = \sum_{n=1}^\infty \frac{f_n'}{1+f_n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コンパクト集合 <InlineMath math="K" /> 上で、大きな <InlineMath math="N" /> から先は <InlineMath math="|f_n| \le 1/2" /> で、Theorem 7.1-2 の評価より <InlineMath math="\displaystyle \sum_{n \ge N}\mathrm{Log}(1+f_n)" /> は一様収束する。和を <InlineMath math="S_N" /> とすると、<InlineMath math="K" /> の内部で</p>
                <BlockMath math="F = \prod_{n<N}(1+f_n)\cdot e^{S_N}" />
                <p>である。<InlineMath math="S_N" /> は正則だから (1)(2) が従う。(3) はこの表示の対数微分と、Theorem 4.3-1 による項別微分である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の例は、後で値を明示します。</p>

            <ContentBox type="example" title="Example 7.1-3 (正弦関数の候補)">
                <p><InlineMath math="f_n(z) = -z^2/n^2" /> に対し <InlineMath math="\displaystyle \sum|f_n|" /> は広義一様収束するので、<InlineMath math="\displaystyle F(z) = \prod(1 - z^2/n^2)" /> は整関数である。零点は <InlineMath math="\pm 1, \pm 2, \ldots" /> のみで、すべて1位である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="オイラー積">
                <p>素数 <InlineMath math="p" /> にわたる積 <InlineMath math="\displaystyle \prod_p (1 - p^{-s})^{-1}" /> は、実部が <InlineMath math="1" /> より大きい <InlineMath math="s" /> で絶対収束し、ゼータ関数 <InlineMath math="\displaystyle \sum n^{-s}" /> に等しくなります。素因数分解の一意性を解析的に表した式です。絶対収束する積は零にならないので、この範囲でゼータ関数は零点をもたないことがわかります。</p>
            </ContentBox>
            <p className="leading-relaxed">無限積の収束は、対数をとることで級数の収束に帰着できました。次節では、この理論を使って、指定した零点をもつ整関数を作ります。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限積の収束は、<InlineMath math="0" /> でない極限をもつことを要求する（Definition 7.1-1）。</li>
                    <li>収束は対数の級数の収束と同値である（Theorem 7.1-1）。</li>
                    <li>絶対収束は <InlineMath math="\displaystyle \sum|a_n| < \infty" /> と同値である（Theorem 7.1-2）。</li>
                    <li><InlineMath math="\displaystyle \sum|f_n|" /> の広義一様収束から、正則な積が定まる（Theorem 7.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
