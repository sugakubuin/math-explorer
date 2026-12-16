import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4189 } from '../figures/Figures';

export default function LevyKhintchineFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の複合ポアソン分布の特性関数の対数は、跳びの分布についての積分でした。極限をとると、小さな跳びが無限にたくさん起こる状況が現れます。その場合、積分をそのまま書くと発散するので、小さな跳びについて補正が必要です。</p>

            <p className="leading-relaxed">レヴィ＝ヒンチンの公式は、この事情を整理して、すべての無限分解可能分布を3つの部分に分けて表します。一定のずれ、正規分布の部分、そして跳びの部分です。跳びの大きさと頻度を記録する測度が、レヴィ測度です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表示の形</h2>

            <p className="leading-relaxed">小さな跳びは回数が無限でもよい代わりに、大きさの2乗の和が有限である必要があります。この条件を測度の言葉にします。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (レヴィ測度)">
                <p><InlineMath math="\mathbb{R}" /> 上の測度 <InlineMath math="\nu" /> が <InlineMath math="\nu(\{ 0 \}) = 0" /> と次の条件を満たすとき、<b>レヴィ測度</b>（Lévy measure）という。</p>
                <BlockMath math="\int_{\mathbb{R}} \min(1, x^2) \, \nu(dx) < \infty" />
                <p className="mt-2">実数 <InlineMath math="\gamma" />、<InlineMath math="\sigma^2 \geq 0" />、レヴィ測度 <InlineMath math="\nu" /> の組 <InlineMath math="(\gamma, \sigma^2, \nu)" /> を<b>レヴィの三つ組</b>（Lévy triplet）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (べき型のレヴィ測度)">
                <p><InlineMath math="\nu(dx) = |x|^{-1-\alpha} dx" />（<InlineMath math="0 < \alpha < 2" />）はレヴィ測度である。原点の近くでは <InlineMath math="\displaystyle \int x^2 |x|^{-1-\alpha} dx" /> が、遠方では <InlineMath math="\displaystyle \int |x|^{-1-\alpha} dx" /> が有限だからである。全質量は無限大である。</p>
            </ContentBox>

            <p className="leading-relaxed">三つ組に対して、次の関数を考えます。積分の中の <InlineMath math="-itx" /> は、小さな跳びの平均を差し引く補正です。</p>

            <BlockMath math="\begin{aligned} \psi(t) &= i \gamma t - \frac{\sigma^2 t^2}{2} \\ &\quad + \int \big( e^{itx} - 1 - itx 1_{\{|x| \leq 1\}} \big) \nu(dx) \end{aligned}" />

            <ContentBox type="theorem" title="Theorem 3.2-1 (レヴィ＝ヒンチンの公式（構成）)">
                <p>任意のレヴィの三つ組について、上の <InlineMath math="\psi" /> に対する <InlineMath math="e^{\psi}" /> は無限分解可能な分布の特性関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\nu" /> を <InlineMath math="|x| > \varepsilon" /> に制限した測度は有限である。対応する <InlineMath math="\psi_{\varepsilon}" /> の指数は、定数と正規分布と複合ポアソン分布の独立な和の特性関数だから、無限分解可能である。</p>
                <p className="mt-2"><InlineMath math="|x| \leq 1" /> では <InlineMath math="|e^{itx} - 1 - itx| \leq t^2 x^2 / 2" />、<InlineMath math="|x| > 1" /> では被積分関数は <InlineMath math="2" /> 以下である。優収束定理より <InlineMath math="\psi_{\varepsilon} \to \psi" /> で、<InlineMath math="\psi" /> は連続である。レヴィの連続性定理と Theorem 3.1-1 より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">表示が一通りであることを使うと、分布を見て三つ組を読み取れます。2つの代表例を確認します。</p>

            <ContentBox type="example" title="Example 3.2-2 (ガンマ型の跳び)">
                <p><InlineMath math="\nu(dx) = x^{-1} e^{-x} dx" />（<InlineMath math="x > 0" />）とする。<InlineMath math="\displaystyle \int_0^\infty (e^{itx} - 1) x^{-1} e^{-x} dx = -\log(1 - it)" /> である。補正の項を合わせて <InlineMath math="\displaystyle \gamma = \int_0^1 e^{-x} dx = 1 - e^{-1}" /> とすると、<InlineMath math="e^{\psi(t)} = (1 - it)^{-1}" /> となり、平均 <InlineMath math="1" /> の指数分布が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表示の必然性と一意性</h2>

            <p className="leading-relaxed">逆に、すべての無限分解可能分布がこの形をもち、三つ組はただ1つに決まります。<InlineMath math="n" /> 個に分けた1つ分の分布を <InlineMath math="n" /> 倍した測度の極限として、跳びの測度を取り出します。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (レヴィ＝ヒンチンの公式（表示）)">
                <p><InlineMath math="X" /> が無限分解可能ならば、レヴィの三つ組で <InlineMath math="\varphi_X = e^{\psi}" /> と表すものがただ1つある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu_n" /> を特性関数 <InlineMath math="\varphi^{1/n} = e^{\psi/n}" /> の分布とし、<InlineMath math="\rho_n(dx) = n \frac{x^2}{1 + x^2} \mu_n(dx)" /> とおく。<InlineMath math="n(\varphi^{1/n} - 1) \to \psi" /> は広義一様である。</p>
                <p className="mt-2">まず質量を抑える。<InlineMath math="t \in [0,1]" /> で実部を積分すると</p>
                <BlockMath math="n \int \Big( 1 - \frac{\sin x}{x} \Big) \mu_n(dx) \to -\int_0^1 \mathrm{Re}\, \psi(t) \, dt" />
                <p className="mt-2">となる。<InlineMath math="1 - \sin x / x" /> は <InlineMath math="x^2 / (1+x^2)" /> の正の定数倍以上だから、<InlineMath math="\rho_n(\mathbb{R})" /> は有界である。また切断不等式より <InlineMath math="n \mu_n(|x| \geq 2/u)" /> の上極限は <InlineMath math="\displaystyle 2 \sup_{|t| \leq u} |\psi(t)|" /> 以下で、<InlineMath math="u \to 0" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="\rho_n" /> は緊密で、部分列は有限な測度 <InlineMath math="\rho" /> に弱収束する。</p>
                <p className="mt-2">次に <InlineMath math="g_t(x) = (e^{itx} - 1 - \frac{itx}{1+x^2}) \frac{1+x^2}{x^2}" /> を <InlineMath math="g_t(0) = -t^2/2" /> と定めると、有界連続である。そして</p>
                <BlockMath math="n(\varphi^{1/n}(t) - 1) = \int g_t \, d\rho_n + itn \int \frac{x \, \mu_n(dx)}{1+x^2}" />
                <p className="mt-2">が成り立つ。左辺と第1項が収束するので、第2項の係数も収束する。<InlineMath math="\sigma^2 = \rho(\{ 0 \})" />、<InlineMath math="x \neq 0" /> で <InlineMath math="\nu(dx) = \frac{1+x^2}{x^2} \rho(dx)" /> とおき、補正の差を <InlineMath math="\gamma" /> にまとめれば表示を得る。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="\displaystyle \theta(t) = \psi(t) - \frac12 \int_{-1}^{1} \psi(t+s) \, ds" /> とおくと、直接の計算で</p>
                <BlockMath math="\theta(t) = \frac{\sigma^2}{6} + \int e^{itx} \Big( 1 - \frac{\sin x}{x} \Big) \nu(dx)" />
                <p className="mt-2">となる。右辺は有限な測度のフーリエ変換だから、その測度が決まり、<InlineMath math="\sigma^2" /> と <InlineMath math="\nu" /> が決まる。残る <InlineMath math="\gamma" /> も決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>表示の3つの部分。直線的なずれ、連続な揺らぎ、跳びを重ね合わせる。</>}>
                <Fig4189 />
            </Figure>

            <ContentBox type="example" title="Example 3.2-3 (ポアソン分布の三つ組)">
                <p>平均 <InlineMath math="\lambda" /> のポアソン分布は <InlineMath math="\psi(t) = \lambda(e^{it} - 1)" /> である。<InlineMath math="\nu = \lambda \delta_1" /> とすると、積分は <InlineMath math="\lambda(e^{it} - 1 - it)" /> だから、<InlineMath math="\gamma = \lambda" />、<InlineMath math="\sigma^2 = 0" /> である。一意性より、他の三つ組はない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-4 (コーシー分布の三つ組)">
                <p><InlineMath math="\nu(dx) = dx / (\pi x^2)" />、<InlineMath math="\gamma = 0" />、<InlineMath math="\sigma^2 = 0" /> とする。対称性より虚部は消え</p>
                <BlockMath math="\psi(t) = \frac{2}{\pi} \int_0^\infty \frac{\cos tx - 1}{x^2} \, dx = -|t|" />
                <p className="mt-2">となる。コーシー分布は跳びの部分だけからできている。</p>
            </ContentBox>

            <p className="leading-relaxed">公式の書き方の違いについて注意します。</p>

            <ContentBox type="remark" title="打ち切りの選び方">
                <p>積分の中の補正は、<InlineMath math="1_{\{|x| \leq 1\}}" /> の代わりに <InlineMath math="1/(1+x^2)" /> などを使ってもかまいません。取り替えると <InlineMath math="\gamma" /> の値だけが変わります。<InlineMath math="\sigma^2" /> と <InlineMath math="\nu" /> は、補正の選び方によらない量です。本によって公式の形が違って見えるのは、この選び方の違いです。</p>
            </ContentBox>

            <p className="leading-relaxed">三つ組の3つの成分は、それぞれ独立に選べます。無限分解可能分布を1つ指定することは、ずれ、正規分布の分散、跳びの測度を指定することと同じです。正規分布は跳びの測度が0の場合で、ポアソン分布は跳びの測度が1点に集中する場合にあたります。特性関数の計算だけでは見えにくい分布の構造が、この分解によって読み取れるようになります。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限分解可能分布は、三つ組 <InlineMath math="(\gamma, \sigma^2, \nu)" /> で一通りに表される。</li>
                    <li>レヴィ測度は、<InlineMath math="\min(1, x^2)" /> が可積分な測度である。</li>
                    <li>表示は、根の分布を <InlineMath math="n" /> 倍した測度の極限から得られる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">この公式を使うと、特別な対称性をもつ分布を完全に分類できます。次の節では、和が元の分布と相似になる安定分布を調べます。</p>
        </section>
    );
}
