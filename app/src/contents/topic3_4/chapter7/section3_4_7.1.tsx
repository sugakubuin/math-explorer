import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function ZTransformDefinitionSection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                デジタル信号処理やディジタル制御では、信号は時刻 <InlineMath math="n = \ldots, -1, 0, 1, 2, \ldots" /> での値の列として扱われます。ラプラス変換が連続時間の信号を複素関数に変えるように、<InlineMath math="z" /> 変換は数列を複素関数（ローラン級数）に変えます。数列の性質は、関数が正則になる領域の形と特異点の位置に反映されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="z" /> 変換の定義と基本例</h2>

            <p className="leading-relaxed">
                数列の各項を <InlineMath math="z^{-n}" /> の係数とする級数を考えます。
            </p>

            <ContentBox type="definition" title={<span>Definition 7.1-1 (<InlineMath math="z" /> 変換)</span>}>
                <p>複素数列 <InlineMath math="x = (x_n)_{n\in\mathbb{Z}}" /> に対して</p>
                <BlockMath math="X(z) = \sum_{n=-\infty}^{\infty}x_nz^{-n}" />
                <p>を <InlineMath math="x" /> の <b><InlineMath math="z" /> 変換（z-transform）</b>といい、<InlineMath math="\mathcal{Z}[x]" /> と書く。級数が収束する <InlineMath math="z \neq 0" /> で定義される。<InlineMath math="n < 0" /> で <InlineMath math="x_n = 0" /> となる列を<b>因果的（causal）</b>という。<InlineMath math="n \ge 0" /> の項だけの和 <InlineMath math="\displaystyle X_+(z) = \sum_{n=0}^{\infty}x_nz^{-n}" /> を<b>片側 <InlineMath math="z" /> 変換</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (単位インパルス)">
                <p><InlineMath math="n = 0" /> で 1、それ以外で 0 となる列 <InlineMath math="\delta_n" /> を単位インパルスという。<InlineMath math="z" /> 変換は <InlineMath math="\mathcal{Z}[\delta] = 1" /> であり、すべての <InlineMath math="z \neq 0" /> で収束する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (単位ステップ)">
                <p><InlineMath math="n \ge 0" /> で 1、<InlineMath math="n < 0" /> で 0 となる列 <InlineMath math="u_n" /> を単位ステップという。<InlineMath math="|z| > 1" /> のとき等比級数の和から</p>
                <BlockMath math="\mathcal{Z}[u](z) = \sum_{n=0}^{\infty}z^{-n} = \frac{1}{1 - z^{-1}} = \frac{z}{z - 1}" />
                <p>であり、<InlineMath math="|z| \le 1" /> では級数は収束しない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (有限列)">
                <p><InlineMath math="x_0 = 1" />、<InlineMath math="x_1 = 2" />、<InlineMath math="x_2 = 3" />、それ以外 0 の列の変換は <InlineMath math="X(z) = 1 + 2z^{-1} + 3z^{-2}" /> であり、すべての <InlineMath math="z \neq 0" /> で収束する。有限列の変換は <InlineMath math="z^{-1}" /> の多項式（両側に有限なら <InlineMath math="z" /> と <InlineMath math="z^{-1}" /> の多項式）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">収束域</h2>

            <p className="leading-relaxed">
                <InlineMath math="z" /> 変換は式だけでは列を決めず、どこで収束するかを合わせて考える必要があります（Example 7.1-4 で見ます）。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (収束域)">
                <p>級数 <InlineMath math="\displaystyle \sum_n|x_n||z|^{-n}" /> が収束する <InlineMath math="z \neq 0" /> の全体を、<InlineMath math="z" /> 変換の<b>収束域（region of convergence, ROC）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (同じ式で収束域の異なる2つの列)">
                <p><InlineMath math="a \neq 0" /> とする。</p>
                <p>(1) 因果的な列 <InlineMath math="x_n = a^nu_n" /> では、<InlineMath math="|z| > |a|" /> で</p>
                <BlockMath math="X(z) = \sum_{n=0}^{\infty}\Big(\frac{a}{z}\Big)^n = \frac{z}{z - a}" />
                <p>である。</p>
                <p>(2) 反因果的な列 <InlineMath math="x_n = -a^nu_{-n-1}" />（<InlineMath math="n \le -1" /> で <InlineMath math="-a^n" />）では、<InlineMath math="m = -n" /> とおくと <InlineMath math="|z| < |a|" /> で</p>
                <BlockMath math="X(z) = -\sum_{m=1}^{\infty}\Big(\frac{z}{a}\Big)^m = -\frac{z/a}{1 - z/a} = \frac{z}{z - a}" />
                <p>である。2つの列の変換は同じ式だが、収束域 <InlineMath math="|z| > |a|" /> と <InlineMath math="|z| < |a|" /> が異なる。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>同じ式で収束域の異なる2つの列。<InlineMath math="X(z)=z/(z-a)" /> の収束域は、因果的な列では <InlineMath math="|z|>|a|" />、反因果的な列では <InlineMath math="|z|<|a|" /> である。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">両側に広がる列の収束域を調べます。</p>

            <ContentBox type="example" title="Example 7.1-5 (両側に広がる列)">
                <p><InlineMath math="x_n = (1/2)^{|n|}" /> とする。<InlineMath math="n \ge 0" /> の部分は <InlineMath math="|z| > 1/2" /> で <InlineMath math="\frac{z}{z - 1/2}" />、<InlineMath math="n \le -1" /> の部分は <InlineMath math="\displaystyle \sum_{m\ge 1}(z/2)^m = \frac{z}{2 - z}" />（<InlineMath math="|z| < 2" />）である。よって収束域は <InlineMath math="1/2 < |z| < 2" /> であり</p>
                <BlockMath math="X(z) = \frac{z}{z - 1/2} - \frac{z}{z - 2} = \frac{-\frac{3}{2}z}{(z - 1/2)(z - 2)}" />
                <p>である。極 <InlineMath math="1/2" /> と <InlineMath math="2" /> が、収束域の内側と外側の境界を与えている。</p>
            </ContentBox>

            <p className="leading-relaxed">
                これらの例では、収束域はいずれも円環の形をしていました。一般に次が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (収束域の構造)">
                <p>数列 <InlineMath math="x" /> に対して</p>
                <BlockMath math="r_1 = \limsup_{n\to\infty}|x_n|^{1/n}, \qquad \frac{1}{r_2} = \limsup_{n\to\infty}|x_{-n}|^{1/n}" />
                <p>とおく（右辺が 0 なら <InlineMath math="r_2 = \infty" />）。<InlineMath math="r_1 < r_2" /> ならば、収束域は円環 <InlineMath math="r_1 < |z| < r_2" /> を含み、閉円環 <InlineMath math="r_1 \le |z| \le r_2" /> に含まれる。<InlineMath math="X" /> は開円環 <InlineMath math="r_1 < |z| < r_2" /> で正則であり、級数 <InlineMath math="\sum x_nz^{-n}" /> はそこでの <InlineMath math="X" /> のローラン展開である。<InlineMath math="r_1 > r_2" /> ならば収束域は空である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>級数を <InlineMath math="n \ge 0" /> の部分 <InlineMath math="\displaystyle \sum_{n\ge 0}x_nw^n" />（<InlineMath math="w = 1/z" />）と、<InlineMath math="n < 0" /> の部分 <InlineMath math="\displaystyle \sum_{m\ge 1}x_{-m}z^m" /> に分ける。コーシー＝アダマールの公式により、前者は <InlineMath math="|w| < 1/r_1" />（すなわち <InlineMath math="|z| > r_1" />）で絶対収束し、<InlineMath math="|z| < r_1" /> では項が有界でないので発散する。後者は <InlineMath math="|z| < r_2" /> で絶対収束し、<InlineMath math="|z| > r_2" /> で発散する。両方が絶対収束する範囲が収束域なので、主張の包含関係が従う。冪級数は収束円の内部で正則なので、前者は <InlineMath math="|z| > r_1" /> で、後者は <InlineMath math="|z| < r_2" /> で <InlineMath math="z" /> の正則関数であり、<InlineMath math="X" /> は円環で正則である。円環で正則な関数のローラン展開は一意なので（複素解析）、この級数は <InlineMath math="X" /> のローラン展開である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                以上の例から、収束域の形と列の性質の関係が読み取れます。
            </p>

            <ContentBox type="remark" title="収束域の読み方">
                <p>因果的な列（<InlineMath math="n < 0" /> で 0）では <InlineMath math="r_2 = \infty" /> なので、収束域はある円の外側 <InlineMath math="|z| > r_1" /> です。逆に反因果的な列の収束域は円の内側になります。有理関数の変換では、収束域の境界の円はいずれかの極を通ります。また、単位円 <InlineMath math="|z| = 1" /> が収束域に含まれることは <InlineMath math="\sum|x_n| < \infty" /> と同値であり、§7.4 で見るように、これが離散システムの安定性に対応します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「<InlineMath math="z" />変換の定義と収束域」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「<InlineMath math="z" />変換の性質」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="z" /> 変換は <InlineMath math="\displaystyle X(z) = \sum_nx_nz^{-n}" /> であり、<InlineMath math="\mathcal{Z}[\delta] = 1" />、<InlineMath math="\mathcal{Z}[u] = z/(z - 1)" />（<InlineMath math="|z| > 1" />）である。</li>
                    <li>収束域は円環 <InlineMath math="r_1 < |z| < r_2" />（と境界の一部）であり、<InlineMath math="X" /> はそこで正則で、級数はローラン展開である。</li>
                    <li>同じ式でも収束域が異なれば別の列を表す（<InlineMath math="z/(z - a)" /> は <InlineMath math="a^nu_n" /> または <InlineMath math="-a^nu_{-n-1}" />）。</li>
                    <li>因果的な列の収束域は円の外側であり、単位円を含むことは絶対総和可能性と同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
