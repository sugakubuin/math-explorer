import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_1_1 } from '../figures/Figures';

export default function ImproperIntegralsInfiniteIntervals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 9 で構築した「リーマン積分」の理論は、積分区間が有限の「有界閉区間 <InlineMath math="[a, b]" />」であり、かつ積分される関数も「有界」であることを大前提としていました。
                しかし、物理学や確率論など多くの応用分野では、「はるか無限の彼方までの面積」や「無限大に発散する滑り台のような図形の面積」を計算する必要に迫られます。
            </p>
            <p>
                このような、通常のリーマン積分の枠組みをはみ出す積分を<strong>広義積分</strong>（Improper Integral）と呼びます。本節ではまず、「積分区間が無限に続く場合」の広義積分を定義し、その直感的な意味を探ります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限区間上の広義積分</h2>

            <p>
                無限区間での面積は、いきなり無限全体を測るのではなく、「有限区間 <InlineMath math="[a, R]" /> で測った面積を、<InlineMath math="R" /> を無限大に飛ばした極限」として定義されます。数列や多角形の極限と同様の、解析学らしいアプローチです。
            </p>

            <ContentBox type="definition" title="Definition 10.1-1 (無限区間上の広義積分)">
                <p>
                    関数 <InlineMath math="f(x)" /> が、任意の <InlineMath math="R > a" /> に対して閉区間 <InlineMath math="[a, R]" /> 上でリーマン可積分であるとする。<br />
                    このとき、極限
                </p>
                <BlockMath math="\lim_{R \to \infty} \int_a^R f(x) dx" />
                <p>
                    が存在して有限の値に確定するならば、<InlineMath math="f(x)" /> の区間 <InlineMath math="[a, \infty)" /> 上での<strong>広義積分は収束する</strong>といい、その極限値を
                </p>
                <BlockMath math="\int_a^\infty f(x) dx" />
                <p>
                    と表す。<br />
                    逆に、この極限が存在しない（無限大に発散する、または振動する）場合、この広義積分は<strong>発散する</strong>という。
                </p>
                <p className="mt-4">※ マイナス無限大への積分 <InlineMath math="\displaystyle \int_{-\infty}^b f(x) dx" /> や、両側への積分</p>
                <BlockMath math="\begin{aligned} \int_{-\infty}^\infty f(x) dx &= \int_{-\infty}^c f(x) dx \\ &\quad + \int_c^\infty f(x) dx \end{aligned}" />
                <p className="mt-4">（ある点 <InlineMath math="c" /> を挟んでそれぞれが独立して収束する必要がある）についても同様に定義される。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 10.1-1 (<InlineMath math="\int_1^\infty x^{-p}\,dx" /> の収束・発散)</span>}>
                <p>
                    <InlineMath math="p > 0" /> を実数の定数とする。広義積分
                </p>
                <BlockMath math="I = \int_1^\infty \frac{1}{x^p} dx" />
                <p>
                    の値を調べる。
                </p>
                <p className="mt-4">
                    まず有限区間 <InlineMath math="[1, R]" /> での積分を計算する。微積分の第2基本定理を用いて原始関数を求めると、
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        <strong><InlineMath math="p \neq 1" /> の場合:</strong>
                        <BlockMath math="\int_1^R x^{-p} dx = \left[ \frac{x^{1-p}}{1-p} \right]_1^R = \frac{R^{1-p} - 1}{1-p}" />
                    </li>
                    <li>
                        <strong><InlineMath math="p = 1" /> の場合:</strong>
                        <BlockMath math="\int_1^R \frac{1}{x} dx = \left[ \log x \right]_1^R = \log R" />
                    </li>
                </ul>
                <p className="mt-4">
                    ここで <InlineMath math="R \to \infty" /> の極限をとる。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        <InlineMath math="p > 1" /> のとき、<InlineMath math="1-p < 0" /> なので <InlineMath math="R^{1-p} = \frac{1}{R^{p-1}} \to 0" /> となる。よって積分は<strong>収束</strong>し、値は <InlineMath math="\frac{1}{p-1}" /> である。
                    </li>
                    <li>
                        <InlineMath math="p < 1" /> のとき、<InlineMath math="1-p > 0" /> なので <InlineMath math="R^{1-p} \to \infty" /> となり<strong>発散</strong>する。
                    </li>
                    <li>
                        <InlineMath math="p = 1" /> のとき、<InlineMath math="\log R \to \infty" /> なので<strong>発散</strong>する。
                    </li>
                </ul>
                <p className="mt-4">
                    <strong>結論：</strong> <InlineMath math="\displaystyle \int_1^\infty \frac{1}{x^p} dx" /> は、<InlineMath math="p > 1" /> のときのみ収束し、<InlineMath math="p \leq 1" /> では発散する。<br />
                    （グラフの尻尾の「薄くなり方」が、<InlineMath math="1/x" /> より急激であれば全体の面積は有限に収まり、緩やかであればチリも積もって無限大に発散してしまうことを示している）
                </p>
            </ContentBox>

            <Figure label="Figure 10.1-1" caption={<>無限区間の広義積分。区間が無限に延びても、面積は有限になりうる。</>}>
                <Fig10_1_1 />
            </Figure>

            <p className="leading-relaxed">ほかの値も計算します。</p>

            <ContentBox type="example" title="Example 10.1-2 (標準的な広義積分の値)">
                <BlockMath math="\int_0^{\infty}e^{-x}\,dx = \lim_{R \to \infty}\left[-e^{-x}\right]_0^R = \lim_{R \to \infty}(1 - e^{-R}) = 1" />
                <p>である。また、</p>
                <BlockMath math="\int_{-\infty}^{\infty}\frac{dx}{1 + x^2} = \lim_{R \to \infty}\int_{-R}^{R}\frac{dx}{1 + x^2} = \lim_{R \to \infty}2\arctan R = \pi" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-3 (振動による発散)">
                <p><InlineMath math="\displaystyle \int_0^R\sin x\,dx = 1 - \cos R" /> は、<InlineMath math="R \to \infty" /> で <InlineMath math="0" /> と <InlineMath math="2" /> の間を振動し、極限をもたない。したがって <InlineMath math="\displaystyle \int_0^{\infty}\sin x\,dx" /> は発散する。被積分関数は有界であるが、正負の面積が打ち消し合っても収束には至らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対収束と条件収束</h2>

            <ContentBox type="lemma" title="Lemma 10.1-1 (広義積分のコーシー条件)">
                <p><InlineMath math="f" /> が各 <InlineMath math="[a, R]" /> で可積分であるとする。広義積分 <InlineMath math="\displaystyle \int_a^{\infty}f(x)\,dx" /> が収束することは、任意の <InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="R_0" /> が存在し、<InlineMath math="R' > R \ge R_0" /> ならば</p>
                <BlockMath math="\left|\int_R^{R'}f(x)\,dx\right| < \varepsilon" />
                <p className="mt-2">となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F(R) = \int_a^Rf" /> とおくと、<InlineMath math="\displaystyle \int_R^{R'}f = F(R') - F(R)" /> である。収束するならば、<InlineMath math="F(R) \to L" /> であるから、<InlineMath math="R, R' \ge R_0" /> のとき</p>
                <BlockMath math="|F(R') - F(R)| \le |F(R') - L| + |L - F(R)| < \varepsilon" />
                <p className="mt-2">である。逆に条件が成り立つとする。<InlineMath math="R_n \to \infty" /> をみたす任意の数列に対して、<InlineMath math="\{F(R_n)\}" /> はコーシー列であるから、実数の完備性（Theorem 3.3-1）により収束する。別の数列 <InlineMath math="R_n' \to \infty" /> に対しても収束し、2つの数列を交互に並べた数列も同じ理由で収束するので、2つの極限は一致する。したがって極限 <InlineMath math="\displaystyle \lim_{R \to \infty}F(R)" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                無限級数のとき（Chapter 3）と同様に、広義積分でも「プラスマイナスの打ち消し合いのおかげでギリギリ収束している」のか、「面積の絶対量自体が有限に収まっている」のかを区別することが極めて重要になります。
            </p>

            <ContentBox type="definition" title="Definition 10.1-2 (広義積分の絶対収束と条件収束)">
                <p>
                    広義積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> について、
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4 ml-4">
                    <li>
                        関数 <InlineMath math="f(x)" /> の絶対値をとった広義積分 <InlineMath math="\displaystyle \int_a^\infty |f(x)| dx" /> が収束するとき、元の積分は<strong>絶対収束する</strong>という。
                    </li>
                    <li>
                        元の積分 <InlineMath math="\displaystyle \int_a^\infty f(x) dx" /> は収束するが、絶対値の積分 <InlineMath math="\displaystyle \int_a^\infty |f(x)| dx" /> は発散するとき、元の積分は<strong>条件収束する</strong>という。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 10.1-4 (絶対収束と条件収束の例)">
                <p>(1) <InlineMath math="\displaystyle \int_1^\infty \frac{dx}{x^2}" /> は、被積分関数が正なので <InlineMath math="|f(x)| = f(x)" /> であり、積分は収束する（値は <InlineMath math="1" />）。よって絶対収束する。</p>
                <p className="mt-2">(2) 自然数 <InlineMath math="n" /> に対し、<InlineMath math="n \le x < n + 1" /> のとき <InlineMath math="f(x) = \dfrac{(-1)^{n+1}}{n}" /> と定める（高さが交互に正負になる階段関数）。<InlineMath math="N \le R < N + 1" /> のとき</p>
                <BlockMath math="\begin{aligned} \int_1^R f(x)\,dx &= \sum_{n=1}^{N-1}\frac{(-1)^{n+1}}{n} \\ &\quad + (R - N)\frac{(-1)^{N+1}}{N} \end{aligned}" />
                <p>である。右辺の和は交代調和級数の部分和で、<InlineMath math="N \to \infty" /> で収束する（Theorem 3.5-4）。最後の項の絶対値は <InlineMath math="1/N" /> 以下なので <InlineMath math="0" /> に収束する。よって <InlineMath math="\displaystyle \int_1^\infty f(x)\,dx" /> は収束する。一方、</p>
                <BlockMath math="\int_1^R |f(x)|\,dx \ge \sum_{n=1}^{N-1}\frac{1}{n}" />
                <p>であり、右辺の調和級数の部分和は <InlineMath math="+\infty" /> に発散する（Example 3.5-2）。よって絶対値の積分は発散し、この積分は条件収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                (2) の例では、打ち消し合いのおかげで積分が収束していました。逆に、絶対値の積分が収束すれば、打ち消し合いに頼らなくても積分は収束します。この事実を、次の命題として述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 10.1-1 (絶対収束ならば収束する)">
                <p>
                    広義積分が絶対収束するならば、その積分は必ず収束する。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="|f|" /> の広義積分が収束するので、Lemma 10.1-1 により <InlineMath math="R_0" /> が存在し、<InlineMath math="R' > R \ge R_0" /> ならば <InlineMath math="\displaystyle \int_R^{R'}|f(x)|\,dx < \varepsilon" /> となる。絶対値不等式（Proposition 9.3-4）により、このとき</p>
                <BlockMath math="\left|\int_R^{R'}f(x)\,dx\right| \le \int_R^{R'}|f(x)|\,dx < \varepsilon" />
                <p className="mt-2">である。再び Lemma 10.1-1 により、<InlineMath math="\displaystyle \int_a^{\infty}f(x)\,dx" /> は収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 10.1-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 10.1-5 (絶対収束の確認)">
                <p><InlineMath math="\displaystyle \int_1^{\infty}\frac{\sin x}{x^2}\,dx" /> は、</p>
                <BlockMath math="\left|\dfrac{\sin x}{x^2}\right| \le \dfrac{1}{x^2}" />
                <p className="mt-2">であり、<InlineMath math="\displaystyle \int_1^{\infty}\frac{dx}{x^2} = 1" /> は収束するので、比較判定法（Theorem 10.3-1）により絶対収束する。Proposition 10.1-1 により、<InlineMath math="\displaystyle \int_1^{\infty}\frac{\sin x}{x^2}\,dx" /> は収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「広義積分と無限級数」について補足しておきます。
            </p>

            <ContentBox type="remark" title="広義積分と無限級数">
                <p>広義積分の収束・絶対収束・条件収束は、無限級数の場合と同じ構造をもっています。積分判定法（§10.3）により、両者は定量的にも結びつきます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節では「広義積分の定義（無限区間）」を学びました。大切な点を次に整理します。続く §10.2 では「広義積分の定義（無界関数）」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限区間への広義積分は、有限区間の積分の<InlineMath math="R \to \infty" />における極限として定義される。</li>
                    <li>無限級数と同様に、絶対収束する広義積分は必ず収束する。プラスマイナスの振動で収束するものは条件収束と呼ばれる。</li>
                    <li>基準となる関数 <InlineMath math="1/x^p" /> の無限大方向への広義積分は、<InlineMath math="p > 1" /> （減衰が速い）のときのみ有限値となる。</li>
                    <li>広義積分の収束はコーシー条件で特徴づけられ、絶対収束する広義積分は収束する (Lemma 10.1-1、Proposition 10.1-1)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
