import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DoubleSeries() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">添字が2つある数 <InlineMath math="a_{mn}" /> をすべて足し合わせたいことがあります。足す順序はいくつも考えられますが、いつでも同じ値になるわけではありません。本節では、二重級数の和の順序を交換できる条件を調べます。添字 <InlineMath math="m, n" /> は <InlineMath math="1" /> 以上の整数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二重数列と反復和</h2>
            <p className="leading-relaxed">先に <InlineMath math="n" /> について足すか、<InlineMath math="m" /> について足すかで、結果が違う例から始めます。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (反復級数と二重級数の和)">
                <p>二重数列 <InlineMath math="(a_{mn})" /> に対し、次の2つを<b>反復級数（iterated series）</b>という。</p>
                <BlockMath math="\sum_{m=1}^{\infty} \sum_{n=1}^{\infty} a_{mn}, \qquad \sum_{n=1}^{\infty} \sum_{m=1}^{\infty} a_{mn}" />
                <p>また <InlineMath math="\displaystyle S_{MN} = \sum_{m \leq M} \sum_{n \leq N} a_{mn}" /> とおく。任意の <InlineMath math="\varepsilon > 0" /> に対してある <InlineMath math="K" /> があり、<InlineMath math="M, N \geq K" /> ならば <InlineMath math="|S_{MN} - S| < \varepsilon" /> となるとき、<b>二重級数（double series）</b>は <InlineMath math="S" /> に収束するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (順序を変えると値が変わる)">
                <p><InlineMath math="a_{nn} = 1" />、<InlineMath math="a_{n, n+1} = -1" />、他は <InlineMath math="0" /> とする。各行の和は <InlineMath math="1 - 1 = 0" /> なので <InlineMath math="\displaystyle \sum_m \sum_n a_{mn} = 0" /> である。一方、第1列の和は <InlineMath math="1" />、第2列以降の和は <InlineMath math="-1 + 1 = 0" /> なので <InlineMath math="\displaystyle \sum_n \sum_m a_{mn} = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">行の和と列の和がどちらも収束していても、一致するとは限らないのです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非負項の二重級数</h2>
            <p className="leading-relaxed">すべての項が <InlineMath math="0" /> 以上なら、事情はずっと簡単になります。部分和は項を増やすと減らないからです。有限個の添字の集合 <InlineMath math="F" /> についての和の上限を <InlineMath math="\displaystyle s = \sup_F \sum_{F} a_{mn}" />（<InlineMath math="\infty" /> でもよい）とおきます。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (非負項では順序を交換できる)">
                <p><InlineMath math="a_{mn} \geq 0" /> ならば、2つの反復級数と二重級数の和は、すべて <InlineMath math="s" /> に等しい。値が <InlineMath math="\infty" /> の場合も含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の有限集合 <InlineMath math="F" /> は、十分大きい長方形 <InlineMath math="\{ m \leq M, n \leq N \}" /> に含まれる。よって <InlineMath math="\displaystyle s = \sup_{M, N} S_{MN}" /> であり、<InlineMath math="S_{MN}" /> は <InlineMath math="M, N" /> について単調増加なので、二重級数の和は <InlineMath math="s" /> である。</p>
                <p>次に反復級数を考える。有限の <InlineMath math="M, N" /> について <InlineMath math="\displaystyle S_{MN} \leq \sum_{m \leq M} \sum_{n=1}^{\infty} a_{mn} \leq \sum_m \sum_n a_{mn}" /> なので <InlineMath math="\displaystyle s \leq \sum_m \sum_n a_{mn}" /> である。逆に、<InlineMath math="M" /> を固定すると <InlineMath math="\displaystyle \sum_{m \leq M} \sum_{n=1}^{\infty} a_{mn} = \lim_{N \to \infty} S_{MN} \leq s" /> である。<InlineMath math="M \to \infty" /> として逆の不等式を得る。もう一方の順序も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、非負項の和は、どんな順序で足してもよいことがわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対収束する二重級数</h2>
            <p className="leading-relaxed">符号が混じる場合は、絶対値の和が有限であることを要求します。</p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (絶対収束と順序交換)">
                <p><InlineMath math="\displaystyle \sum_m \sum_n |a_{mn}| < \infty" /> ならば、2つの反復級数は絶対収束し、二重級数の和とともに同じ値をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p_{mn} = \max(a_{mn}, 0)" />、<InlineMath math="q_{mn} = \max(-a_{mn}, 0)" /> とおくと、<InlineMath math="a_{mn} = p_{mn} - q_{mn}" />、<InlineMath math="0 \leq p_{mn}, q_{mn} \leq |a_{mn}|" /> である。仮定と Theorem 3.6-1 より、<InlineMath math="p" /> と <InlineMath math="q" /> の和は有限で、どの足し方でも同じ値をもつ。収束する級数は項ごとに引けるので、<InlineMath math="a = p - q" /> の和もどの足し方でも <InlineMath math="\displaystyle \sum p - \sum q" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、級数の積や、べき級数の組み替えを正当化する基本の道具です。</p>

            <ContentBox type="example" title="Example 3.6-2 (ゼータ関数の和)">
                <p><InlineMath math="a_{mn} = 1/m^n" />（<InlineMath math="m, n \geq 2" />）とする。非負項なので順序を交換できる。<InlineMath math="n" /> について先に足すと <InlineMath math="\displaystyle \sum_{n \geq 2} m^{-n} = 1/(m(m-1))" /> である。<InlineMath math="m \geq 2" /> で足すと <InlineMath math="1" /> になる。一方、<InlineMath math="m" /> について先に足すと <InlineMath math="\zeta(n) - 1" /> となる。ここで <InlineMath math="\displaystyle \zeta(n) = \sum_{m \geq 1} m^{-n}" /> である。よって次を得る。</p>
                <BlockMath math="\sum_{n=2}^{\infty} \bigl( \zeta(n) - 1 \bigr) = 1" />
            </ContentBox>
            <p className="leading-relaxed">左辺を直接計算するのは難しいのに、順序を交換するだけで値が求まりました。</p>

            <ContentBox type="remark" title="ルベーグ積分との関係">
                <p>二重級数の順序交換は、自然数の上の数え上げ測度についてのフビニの定理にほかなりません。非負の場合がトネリの定理、絶対収束の場合がフビニの定理に対応します。一般の形は 3-3 測度論 で学びます。そこでも、絶対値の積分が有限という条件が鍵になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2つの反復級数の値は、一般には一致しない。</li>
                    <li>非負項の二重級数は、足す順序によらず同じ値をもつ。</li>
                    <li>絶対値の和が有限ならば、和の順序を交換できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
