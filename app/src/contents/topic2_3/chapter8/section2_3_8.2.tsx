import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_2_1 } from '../figures/Figures';

export default function PowerSeriesAndRadiusOfConvergence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                関数項級数の中でも、各項が変数 <InlineMath math="x" /> のべき乗（<InlineMath math="x^n" />）の定数倍で表されるような形のものを<strong>べき級数</strong>と呼びます。
                テイラー展開（マクローリン展開）はまさにこの形をしており、「無限次の多項式」のように関数を扱うことができるため、実解析や複素解析において中心的な役割を果たします。本節では、べき級数が「どこまでなら収束するのか」という限界（収束半径）の理論について扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">べき級数の定義と収束区間</h2>

            <ContentBox type="definition" title="Definition 8.2-1 (べき級数)">
                <p>
                    実数の数列 <InlineMath math="\{a_n\}_{n=0}^\infty" /> と、中心となる実数 <InlineMath math="c" /> に対して、次のような関数項級数を、<InlineMath math="c" /> を中心とする<strong>べき級数</strong>（power series）と呼ぶ。
                </p>
                <BlockMath math="\begin{aligned} &\sum_{n=0}^{\infty} a_n (x - c)^n \\ &= a_0 + a_1(x - c) + a_2(x - c)^2 + a_3(x - c)^3 + \cdots \end{aligned}" />
                <p>
                    ※ 一般性を失わず、ここからは中心 <InlineMath math="c = 0" /> のべき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty a_n x^n" /> を軸に議論を進める。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (収束半径の例)">
                <p><InlineMath math="\sum x^n" /> は <InlineMath math="|x| \ge 1" /> で一般項が <InlineMath math="0" /> に収束せず発散し、<InlineMath math="|x| < 1" /> で収束するので、収束半径は <InlineMath math="R = 1" /> である。<InlineMath math="\sum\frac{x^n}{n!}" /> は、一般項の比が <InlineMath math="\dfrac{|x|}{n + 1} \to 0" /> であるから任意の <InlineMath math="x" /> で収束し、<InlineMath math="R = \infty" /> である。<InlineMath math="\sum n!\,x^n" /> は、<InlineMath math="x \neq 0" /> のとき一般項の比が <InlineMath math="(n + 1)|x| \to \infty" /> であるから発散し、<InlineMath math="R = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 8.2-1" caption={<><InlineMath math="\sum x^n" /> の収束半径は <InlineMath math="1" /> である。<InlineMath math="|x|<1" /> で収束し、<InlineMath math="|x|\ge 1" /> で発散する。</>}>
                <Fig8_2_1 />
            </Figure>

            <p>
                べき級数の最大の特長は、収束する領域の形が「原点を中心とする対称な区間（円）」になるという幾何学的な美しさを持っていることです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (収束半径の存在)">
                <p>
                    任意のべき級数 <InlineMath math="\displaystyle \sum_{n=0}^\infty a_n x^n" /> に対して、以下を満たす非負の実数または無限大 <InlineMath math="R \in [0, \infty] \cup \{\infty\}" /> がただ一つ存在する。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2 ml-4">
                    <li><InlineMath math="|x| < R" /> となるすべての <InlineMath math="x" /> に対して、<InlineMath math="\sum a_n x^n" /> は<strong>絶対収束</strong>する。</li>
                    <li><InlineMath math="|x| > R" /> となるすべての <InlineMath math="x" /> に対して、<InlineMath math="\sum a_n x^n" /> は<strong>発散</strong>する。</li>
                </ol>
                <p className="mt-4">
                    この <InlineMath math="R" /> をそのべき級数の<strong>収束半径</strong>（radius of convergence）と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    証明の要は「もしある点 <InlineMath math="x_0 \neq 0" /> でべき級数が収束するならば、それより原点に近い任意の点 <InlineMath math="x" /> （すなわち <InlineMath math="|x| < |x_0|" />）では絶対収束する」という事実（アーベルの補題）である。
                </p>
                <p className="mt-4">
                    <InlineMath math="\sum a_n x_0^n" /> が収束すると仮定する。級数が収束するための必要条件として、その一般項は <InlineMath math="0" /> に収束する。したがって数列 <InlineMath math="\{a_n x_0^n\}" /> は有界であり、ある実数 <InlineMath math="M > 0" /> が存在してすべての <InlineMath math="n" /> について <InlineMath math="|a_n x_0^n| \leq M" /> となる。
                </p>
                <p className="mt-4">
                    ここで <InlineMath math="|x| < |x_0|" /> であるような任意の <InlineMath math="x" /> について、一般項の絶対値を評価する。
                </p>
                <BlockMath math="|a_n x^n| = \left| a_n x_0^n \left(\frac{x}{x_0}\right)^n \right| = |a_n x_0^n| \left| \frac{x}{x_0} \right|^n \leq M \left| \frac{x}{x_0} \right|^n" />
                <p className="mt-4">
                    仮定より <InlineMath math="r = |x/x_0| < 1" /> であるため、右辺がなす級数 <InlineMath math="\sum M r^n" /> は公比が1未満の等比級数となり、収束する。<br />
                    よって比較判定法（優級数定理）により、級数 <InlineMath math="\sum |a_n x^n|" /> は収束する。すなわち <InlineMath math="\sum a_n x^n" /> は絶対収束する。
                </p>
                <p className="mt-4">全体を通して、</p>
                <BlockMath math="R = \sup \{ |x| \mid \sum a_n x^n \text{ は収束する} \}" />
                <p className="mt-4">と定義すれば、上限の性質と上記のアーベルの補題により、距離 <InlineMath math="R" /> より内周では絶対収束、外周では発散というきれいな円（区間）で分割されることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束半径の計算（コーシー＝アダマールの公式）</h2>

            <p>
                収束半径 <InlineMath math="R" /> は、係数数列 <InlineMath math="a_n" /> の振る舞いから直接計算することができます。これを実解析における「上極限（limsup）」を用いて厳密に表現したものが、コーシー＝アダマールの公式です。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (コーシー＝アダマールの公式)">
                <p>
                    べき級数 <InlineMath math="\sum a_n x^n" /> の係数数列に対して、
                </p>
                <BlockMath math="L = \limsup_{n \to \infty} \sqrt[n]{|a_n|}" />
                <p>
                    と置く。このとき、収束半径 <InlineMath math="R" /> は次のように与えられる。
                </p>
                <BlockMath math="R = \begin{cases} \infty & (L = 0 \text{ のとき}) \\ \frac{1}{L} & (0 < L < \infty \text{ のとき}) \\ 0 & (L = \infty \text{ のとき}) \end{cases}" />
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">※ より実用的で簡単な判定法として、ダランベールの比判定法に基づく公式</p>
                <BlockMath math="R = \lim_{n\to\infty} \left| \frac{a_n}{a_{n+1}} \right|" />
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">（極限が存在する場合）もよく用いられる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq 0" /> を固定すると、<InlineMath math="\limsup\sqrt[n]{|a_nx^n|} = |x|L" /> である。<InlineMath math="|x|L < 1" /> ならば、コーシーの根判定法により <InlineMath math="\sum a_nx^n" /> は絶対収束する。<InlineMath math="|x|L > 1" /> ならば、無限個の <InlineMath math="n" /> で <InlineMath math="|a_nx^n| > 1" /> となるので、一般項は <InlineMath math="0" /> に収束せず級数は発散する。したがって、収束と発散の境目は <InlineMath math="|x| = 1/L" /> であり、<InlineMath math="R = 1/L" /> である（<InlineMath math="L = 0" /> のとき <InlineMath math="R = \infty" />、<InlineMath math="L = \infty" /> のとき <InlineMath math="R = 0" /> と解釈する）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 8.2-2 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-2 (公式による計算)">
                <p><InlineMath math="\sum\frac{2^n}{n}x^n" /> は、<InlineMath math="\sqrt[n]{|a_n|} = \dfrac{2}{\sqrt[n]{n}} \to 2" /> であるから <InlineMath math="L = 2" />、<InlineMath math="R = 1/2" /> である。<InlineMath math="\sum n^nx^n" /> は、<InlineMath math="\sqrt[n]{|a_n|} = n \to \infty" /> であるから <InlineMath math="L = \infty" />、<InlineMath math="R = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、命題「比による収束半径の公式」に進みます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.2-1 (比による収束半径の公式)">
                <p><InlineMath math="a_n \neq 0" /> で、</p>
                <BlockMath math="\lim_{n \to \infty}\left|\frac{a_n}{a_{n+1}}\right|" />
                <p className="mt-2">が存在する（<InlineMath math="\infty" /> でもよい）ならば、その極限は収束半径 <InlineMath math="R" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極限を <InlineMath math="\rho" /> とおく。<InlineMath math="x \neq 0" /> に対して</p>
                <BlockMath math="\left|\dfrac{a_{n+1}x^{n+1}}{a_nx^n}\right| \to \dfrac{|x|}{\rho}" />
                <p className="mt-2">である。ダランベールの比判定法により、<InlineMath math="|x| < \rho" /> ならば絶対収束し、<InlineMath math="|x| > \rho" /> ならば発散する。したがって <InlineMath math="R = \rho" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 8.2-1 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 8.2-3 (比による計算)">
                <p><InlineMath math="\sum\frac{x^n}{n^2}" /> は、</p>
                <BlockMath math="\left|\dfrac{a_n}{a_{n+1}}\right| = \dfrac{(n + 1)^2}{n^2} \to 1" />
                <p className="mt-2">より <InlineMath math="R = 1" /> である。<InlineMath math="\sum\frac{(n + 1)x^n}{2^n}" /> は、</p>
                <BlockMath math="\left|\dfrac{a_n}{a_{n+1}}\right| = \dfrac{2(n + 1)}{n + 2} \to 2" />
                <p className="mt-2">より <InlineMath math="R = 2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束区間の端点におけるデリケートな挙動</h2>

            <p>
                Theorem 8.2-1 において、<InlineMath math="|x| < R" /> と <InlineMath math="|x| > R" /> の場合は完全に決着がつきました。しかし、<strong>境界上の点（<InlineMath math="x = R" /> または <InlineMath math="x = -R" />）</strong>においてはどうでしょうか。
                実は、境界上の点の収束・発散は、べき級数の係数 <InlineMath math="a_n" /> の形によって「両端とも収束」「片方だけ収束」「両方発散」などのあらゆるケースが起こり得ます。
            </p>

            <ContentBox type="example" title="Example 8.2-4 (境界での挙動の例)">
                <p>
                    いずれの級数もダランベールの公式より収束半径は <InlineMath math="R = 1" /> である。
                </p>
                <ul className="list-disc list-inside space-y-4 mt-4">
                    <li>
                        <strong><InlineMath math="\displaystyle \sum_{n=1}^\infty x^n" /> （幾何級数）</strong><br />
                        <InlineMath math="x = 1" /> のとき <InlineMath math="\sum 1" /> となり発散。<br />
                        <InlineMath math="x = -1" /> のとき <InlineMath math="\sum (-1)^n" /> となり発散。<br />
                        （境界はどちらも含まない。収束域：<InlineMath math="(-1, 1)" />）
                    </li>
                    <li>
                        <strong><InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{x^n}{n}" /> （対数関数のテイラー展開由来）</strong><br />
                        <InlineMath math="x = 1" /> のとき <InlineMath math="\sum \frac{1}{n}" /> （調和級数）となり無限大に発散。<br />
                        <InlineMath math="x = -1" /> のとき <InlineMath math="\sum \frac{(-1)^n}{n}" /> （交代調和級数）となり、ライプニッツの定理により収束する。<br />
                        （片側の境界のみを含む。収束域：<InlineMath math="[-1, 1)" />）
                    </li>
                    <li>
                        <strong><InlineMath math="\displaystyle \sum_{n=1}^\infty \frac{x^n}{n^2}" /></strong><br />
                        <InlineMath math="x = \pm 1" /> のとき、絶対値をとればどちらも <InlineMath math="\sum \frac{1}{n^2}" /> となり収束（絶対収束）する。<br />
                        （両側の境界をともに含む。収束域：<InlineMath math="[-1, 1]" />）
                    </li>
                </ul>
            </ContentBox>

            <p>
                したがって、べき級数を解析する際、「内側は絶対安全」という保証はありますが、境界線上を調べるときだけは一般論が通用せず、その都度個別の収束判定（ライプニッツの定理など）を行う必要があることに注意が必要です。
            </p>


            <p>
                収束区間の端点上で収束する場合には、和の値が境界に向かって連続に近づくことが知られています。
            </p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (アーベルの定理（Abel's theorem）)">
                <p>べき級数 <InlineMath math="\displaystyle f(x) = \sum_{n=0}^{\infty}a_nx^n" /> の収束半径が <InlineMath math="R" />（<InlineMath math="0 < R < \infty" />）で、<InlineMath math="x = R" /> で収束するならば、</p>
                <BlockMath math="\lim_{x \to R-}f(x) = \sum_{n=0}^{\infty}a_nR^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = Ry" />、<InlineMath math="a_nR^n" /> を新たに <InlineMath math="a_n" /> とおけば、<InlineMath math="R = 1" /> の場合に帰着される。<InlineMath math="\displaystyle s_n = \sum_{k=0}^{n}a_k" />、<InlineMath math="s = \lim s_n" /> とする。<InlineMath math="0 \le x < 1" /> のとき、アーベルの総和変形により</p>
                <BlockMath math="\sum_{n=0}^{N}a_nx^n = (1 - x)\sum_{n=0}^{N-1}s_nx^n + s_Nx^N" />
                <p className="mt-2">であり、<InlineMath math="N \to \infty" /> として <InlineMath math="\displaystyle f(x) = (1 - x)\sum_{n=0}^{\infty}s_nx^n" /> を得る。<InlineMath math="\displaystyle s = (1 - x)\sum_{n=0}^{\infty}sx^n" /> であるから、<InlineMath math="\displaystyle f(x) - s = (1 - x)\sum_{n=0}^{\infty}(s_n - s)x^n" /> である。<InlineMath math="\varepsilon > 0" /> に対して <InlineMath math="N" /> を、<InlineMath math="n > N" /> ならば <InlineMath math="|s_n - s| < \varepsilon/2" /> となるようにとると、</p>
                <BlockMath math="\begin{aligned} |f(x) - s| &\le (1 - x)\sum_{n=0}^{N}|s_n - s| \\ &\quad + \frac{\varepsilon}{2}(1 - x)\sum_{n > N}x^n \\ &\le (1 - x)\sum_{n=0}^{N}|s_n - s| + \frac{\varepsilon}{2} \end{aligned}" />
                <p className="mt-2">となる。右辺の第1項は <InlineMath math="x \to 1-" /> で <InlineMath math="0" /> に収束するので、<InlineMath math="x" /> が <InlineMath math="1" /> に十分近いとき <InlineMath math="|f(x) - s| < \varepsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 8.2-3 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 8.2-5 (アーベルの定理の適用)">
                <BlockMath math="\ln(1 + x) = \sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n" />
                <p>(<InlineMath math="|x| < 1" />) は §8.3 の項別積分で得られる。<InlineMath math="x = 1" /> で右辺は交代調和級数として収束するので、アーベルの定理により</p>
                <BlockMath math="\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n} = \lim_{x \to 1-}\ln(1 + x) = \ln 2" />
                <p className="mt-2">である。同様に、</p>
                <BlockMath math="\arctan x = \sum_{n=0}^{\infty}\frac{(-1)^n}{2n + 1}x^{2n+1}" />
                <p className="mt-2">(<InlineMath math="|x| < 1" />)（Example 8.3-2）は <InlineMath math="x = 1" /> で収束するので、</p>
                <BlockMath math="\dfrac{\pi}{4} = 1 - \dfrac{1}{3} + \dfrac{1}{5} - \cdots" />
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「収束区間の端点と複素数への拡張」について補足しておきます。
            </p>

            <ContentBox type="remark" title="収束区間の端点と複素数への拡張">
                <p>収束区間の端点上では、収束することも発散することも起こりえます。べき級数を複素数の変数に拡張すると、収束する領域は収束円板になります（複素解析）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上で「べき級数の収束と収束半径」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §8.3 では「べき級数の一様収束と項別微積分」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>べき級数には、ある半径 <InlineMath math="R" /> が存在して、原点から距離 <InlineMath math="R" /> より内側では絶対収束し、外側では発散する（アーベルの補題）。</li>
                    <li>収束半径 <InlineMath math="R" /> は、係数列からコーシー＝アダマールの公式（上極限）などで決定できる。</li>
                    <li>境界 <InlineMath math="x = \pm R" /> での収束性は自明ではなく、級数の形によって個別の詳細な検証が必要となる。</li>
                    <li>収束半径は係数から求められ (Theorem 8.2-2、Proposition 8.2-1)、端点で収束する場合は和が端点の値に連続に近づく (Theorem 8.2-3)。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
