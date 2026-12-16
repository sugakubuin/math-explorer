import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchauderBases() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有限次元の空間では、基底を使うとすべてのベクトルを座標で表せました。無限次元の空間で同じことをするには、有限和ではなく収束する無限級数を使うのが自然です。本節では、このような基底であるシャウダー基底を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シャウダー基底</h2>
            <p className="leading-relaxed">線形代数の基底は「有限個の1次結合」ですべての元を表すものでした。無限次元のバナッハ空間では、この意味の基底は非可算個の元を必要とし、実用的ではありません。そこで極限を許します。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (シャウダー基底)">
                <p>バナッハ空間 <InlineMath math="X" /> の点列 <InlineMath math="(e_n)_{n \ge 1}" /> が<b>シャウダー基底（Schauder basis）</b>であるとは、任意の <InlineMath math="x \in X" /> に対して、</p>
                <BlockMath math="x = \sum_{n=1}^\infty \alpha_n e_n" />
                <p>（ノルム収束）を満たすスカラー列 <InlineMath math="(\alpha_n)" /> がただ1つ存在することをいう。線形代数の意味の基底は<b>ハメル基底（Hamel basis）</b>と呼んで区別する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (数列空間の標準基底)">
                <p><InlineMath math="e_n" /> を第 <InlineMath math="n" /> 成分が <InlineMath math="1" />、他が <InlineMath math="0" /> の数列とする。<InlineMath math="1 \le p < \infty" /> のとき、<InlineMath math="x \in \ell^p" /> に対して</p>
                <BlockMath math="\Bigl\| x - \sum_{n=1}^N x_n e_n \Bigr\|_p^p = \sum_{n > N} |x_n|^p \to 0" />
                <p>である。また <InlineMath math="\displaystyle x = \sum \alpha_n e_n" /> ならば第 <InlineMath math="n" /> 成分を比べて <InlineMath math="\alpha_n = x_n" /> となる。よって <InlineMath math="(e_n)" /> は <InlineMath math="\ell^p" /> のシャウダー基底である。同じく <InlineMath math="c_0" /> の基底でもある。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\ell^\infty" /> では標準単位ベクトルは基底になりません。定数列 <InlineMath math="(1,1,\ldots)" /> との差のノルムが常に <InlineMath math="1" /> になるからです。実は <InlineMath math="\ell^\infty" /> にはどんなシャウダー基底もありません。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (基底をもつ空間は可分)">
                <p>シャウダー基底をもつバナッハ空間は可分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(e_n)" /> を基底とする。有理数（複素の場合は実部と虚部が有理数）を係数とする有限1次結合の全体 <InlineMath math="D" /> は可算である。<InlineMath math="\displaystyle x = \sum \alpha_n e_n" /> と <InlineMath math="\varepsilon > 0" /> に対し、<InlineMath math="\displaystyle \|x - \sum_{n\le N}\alpha_n e_n\| < \varepsilon/2" /> となる <InlineMath math="N" /> をとり、次に各 <InlineMath math="\alpha_n" /> を有理数 <InlineMath math="r_n" /> で近似して <InlineMath math="\displaystyle \sum_{n \le N} |\alpha_n - r_n|\,\|e_n\| < \varepsilon/2" /> とすれば、<InlineMath math="\displaystyle \|x - \sum_{n\le N} r_n e_n\| < \varepsilon" /> となる。よって <InlineMath math="D" /> は稠密である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">Example 1.3-3 で見たように <InlineMath math="\ell^\infty" /> は可分でないので、シャウダー基底をもちません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハメル基底が使いにくい理由</h2>
            <p className="leading-relaxed">無限次元バナッハ空間のハメル基底は、可算にはなりえません。ここで、位相空間論のベールのカテゴリー定理を使います。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (ハメル基底の非可算性)">
                <p>無限次元バナッハ空間のハメル基底は非可算である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算なハメル基底 <InlineMath math="\{b_1, b_2, \ldots\}" /> があると仮定し、<InlineMath math="F_n = \mathrm{span}\{b_1, \ldots, b_n\}" /> とおく。<InlineMath math="F_n" /> は有限次元なので閉であり（Corollary 1.4-1 (2)）、<InlineMath math="X" /> は無限次元なので <InlineMath math="F_n \ne X" />、したがって内点をもたない（Proposition 1.3-3 (2)）。基底の性質から <InlineMath math="\displaystyle X = \bigcup_n F_n" /> となる。これは、完備距離空間が内点をもたない閉集合の可算和では表せないというベールの定理（2-5 位相空間論 の Theorem 10.6-1）に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、あるベクトル空間がバナッハ空間になれないことの判定にも使えます。</p>

            <ContentBox type="example" title="Example 2.4-2 (完備にならない空間)">
                <p>多項式全体の空間 <InlineMath math="\mathcal{P}" /> は、可算なハメル基底 <InlineMath math="1, t, t^2, \ldots" /> をもつ。Theorem 2.4-1 より、<InlineMath math="\mathcal{P}" /> はどんなノルムを与えてもバナッハ空間にならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">座標の連続性と基底の存在問題</h2>
            <p className="leading-relaxed">シャウダー基底では、<InlineMath math="x" /> にその <InlineMath math="n" /> 番目の係数を対応させる写像が定まります。上の例の標準基底では、この対応は <InlineMath math="\|x\|" /> で評価できました。一般の基底でも評価できることが知られています。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (座標の評価（数列空間の場合）)">
                <p><InlineMath math="X = \ell^p" />（<InlineMath math="1 \le p < \infty" />）または <InlineMath math="c_0" /> の標準基底について、部分和 <InlineMath math="\displaystyle P_N x = \sum_{n \le N} x_n e_n" /> と係数は次を満たす。</p>
                <BlockMath math="\begin{aligned} \|P_N x\| &\le \|x\|, \\ |x_n| &\le \|x\| \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_N x" /> は <InlineMath math="x" /> の第 <InlineMath math="N+1" /> 成分以降を <InlineMath math="0" /> にした数列である。和または上限をとる項が減るので <InlineMath math="\|P_N x\| \le \|x\|" /> となる。また <InlineMath math="|x_n|" /> は <InlineMath math="\|x\|" /> を定める和または上限の1つの項から来るので <InlineMath math="|x_n| \le \|x\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一般のシャウダー基底でも、部分和の作用素は一様に評価できます。証明には Chapter 4 の逆作用素定理を使うので、そこで扱います（Proposition 4.5-1）。</p>

            <ContentBox type="example" title="Example 2.4-3 (単項式は基底でない)">
                <p><InlineMath math="C[0,1]" /> で多項式は稠密だが（2-3 実解析 の Theorem 8.4-1）、<InlineMath math="1, t, t^2, \ldots" /> はシャウダー基底ではない。もし基底なら、すべての <InlineMath math="f" /> が <InlineMath math="\displaystyle \sum \alpha_n t^n" /> と一様収束する級数で書けるので、<InlineMath math="f" /> は <InlineMath math="[0,1)" /> でべき級数となり無限回微分可能になる。<InlineMath math="f(t) = |t - 1/2|" /> はそうでない。稠密であることと基底であることは異なる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="基底をもたないバナッハ空間">
                <p>「可分なバナッハ空間は必ずシャウダー基底をもつか」という問いは、バナッハ以来の未解決問題でした。1973年にエンフロが、可分で反射的なバナッハ空間でありながら基底をもたないもの（さらに強く、近似性をもたないもの）を構成し、否定的に解決しました。構成は高度なので、ここでは事実のみを紹介します。なお <InlineMath math="C[0,1]" /> には、折れ線関数からなるシャウダー基底があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シャウダー基底は、すべての元を収束級数として一意に表す点列である（Definition 2.4-1）。</li>
                    <li><InlineMath math="\ell^p" />（<InlineMath math="p<\infty" />）と <InlineMath math="c_0" /> では標準単位ベクトルが基底になる。</li>
                    <li>基底をもつ空間は可分である（Proposition 2.4-1）。</li>
                    <li>無限次元バナッハ空間のハメル基底は非可算である（Theorem 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
