import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ThirdKindIntegrals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の標準形への帰着では、分母に <InlineMath math="1 - nx^2" /> をもつ積分が残りました。これが第三種楕円積分です。本節では、その定義と基本的な値を調べ、3種類の違いを微分形式の特異点として整理します。</p>

            <p className="leading-relaxed">分類の結果は、第10章で曲線の上の微分を扱うときにも現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">第三種の積分には、母数のほかに特性と呼ばれるもう1つのパラメータが現れます。分母が <InlineMath math="0" /> に近づくかどうかで積分の大きさが変わるので、このパラメータの範囲に注意します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と特別な値</h2>

            <ContentBox type="definition" title="Definition 1.3-1 (第三種楕円積分)">
                <p><InlineMath math="0 \le k < 1" />、<InlineMath math="n < 1" /> とする。次の積分を<b>第三種楕円積分</b>という。</p>
                <BlockMath math="\Pi(\varphi, n, k) = \int_0^{\varphi}\frac{d\theta}{(1 - n\sin^2\theta)\Delta(\theta)}" />
                <p>ここで <InlineMath math="\Delta(\theta) = \sqrt{1 - k^2\sin^2\theta}" /> である。<InlineMath math="\varphi = \pi/2" /> のときの値を <InlineMath math="\Pi(n, k)" /> と書き、<InlineMath math="n" /> を<b>特性（characteristic）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.3-1 (母数が <InlineMath math="0" /> の場合)</span>}>
                <p><InlineMath math="k = 0" /> では <InlineMath math="t = \tan\theta" /> の置換により</p>
                <BlockMath math="\Pi(n, 0) = \int_0^\infty\frac{dt}{1 + (1 - n)t^2} = \frac{\pi}{2\sqrt{1 - n}}" />
                <p>となる。</p>
            </ContentBox>
            <p className="leading-relaxed">符号の取り方は文献によって異なり、分母を <InlineMath math="1 + n\sin^2\theta" /> とする流儀もあります。特別な特性では、第三種は他の2種に帰着します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (他の二種との関係)">
                <p><InlineMath math="0 < k < 1" /> のとき、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \Pi(0, k) &= K(k) \\ \Pi(k^2, k) &= \frac{E(k)}{1 - k^2} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は定義そのものである。第2式の左辺は <InlineMath math="\displaystyle \int_0^{\pi/2}d\theta/\Delta^3" /> であり、これは Proposition 1.2-2 の証明で示した値 <InlineMath math="E/k'^2" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">特性が <InlineMath math="0" /> に近いときは、級数として第一種・第二種からの補正を読み取れます。</p>

            <p className="leading-relaxed">特性と母数の関係によって、被積分関数の様子は大きく変わります。特性を小さいパラメータとみなせる場合には、項別の積分が有効な近似を与えます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (特性に関する展開)">
                <p><InlineMath math="|n| < 1" />、<InlineMath math="0 < k < 1" /> で <InlineMath math="\displaystyle \Pi(n, k) = \sum_{m=0}^\infty n^mS_m" /> と展開でき、はじめの2項は次で与えられる。</p>
                <BlockMath math="S_0 = K, \quad S_1 = \frac{K - E}{k^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle (1 - n\sin^2\theta)^{-1} = \sum n^m\sin^{2m}\theta" /> は一様収束するので項別積分でき、<InlineMath math="\displaystyle S_m = \int_0^{\pi/2}\sin^{2m}\theta/\Delta\,d\theta" /> である。<InlineMath math="S_0 = K" /> は明らかである。<InlineMath math="S_1" /> は <InlineMath math="k^2\sin^2\theta = 1 - \Delta^2" /> を使うと <InlineMath math="(K - E)/k^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一般の <InlineMath math="S_m" /> も、部分積分による漸化式で <InlineMath math="K" /> と <InlineMath math="E" /> の1次結合になります。</p>

            <ContentBox type="example" title="Example 1.3-2 (小さい特性での近似)">
                <p><InlineMath math="k^2 = 1/2" /> では <InlineMath math="K \approx 1.8541" />、<InlineMath math="E \approx 1.3506" /> なので <InlineMath math="S_1 \approx 1.0069" /> である。<InlineMath math="n = 0.1" /> のとき <InlineMath math="\Pi \approx 1.855 + 0.101 \approx 1.955" /> が1次の近似となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これまでは積分の形の違いとして3種類を区別しました。しかし置換の仕方を変えると、形は変わってしまいます。置換によらない区別の仕方を、複素解析の言葉で与えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分形式としての分類</h2>
            <p className="leading-relaxed">3種類の違いは、曲線 <InlineMath math="y^2 = (1 - x^2)(1 - k^2x^2)" /> の上の微分形式の特異点を見ると明確になります。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (アーベル微分の種類)">
                <p>コンパクトリーマン面の有理型1形式のうち、正則なものを<b>第一種</b>、極をもつがすべての留数が <InlineMath math="0" /> のものを<b>第二種</b>、<InlineMath math="0" /> でない留数をもつものを<b>第三種</b>のアーベル微分という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (球面の場合)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> には <InlineMath math="0" /> でない第一種微分がない。<InlineMath math="dz" /> は <InlineMath math="\infty" /> に2位の極をもち留数が <InlineMath math="0" /> なので第二種、<InlineMath math="dz/z" /> は <InlineMath math="0" /> と <InlineMath math="\infty" /> に留数 <InlineMath math="\pm1" /> をもつので第三種である。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円積分の3つの標準形は、ちょうどこの分類に対応します。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (楕円積分と微分の種類)">
                <p><InlineMath math="0 < k < 1" />、<InlineMath math="n \ne 0, 1, k^2" /> とする。曲線 <InlineMath math="y^2 = (1 - x^2)(1 - k^2x^2)" /> をコンパクト化した面で、次が成り立つ。</p>
                <p>(1) <InlineMath math="dx/y" /> は第一種である。</p>
                <p>(2) <InlineMath math="k^2x^2\,dx/y" /> は第二種である。</p>
                <p>(3) <InlineMath math="dx/((1 - nx^2)y)" /> は第三種である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分岐点 <InlineMath math="x = \pm1, \pm1/k" /> では <InlineMath math="y" /> が局所座標で、<InlineMath math="x" /> の変化は <InlineMath math="y^2" /> の程度だから、3つの形式は正則である。無限遠の2点では <InlineMath math="x = 1/t" /> とおくと <InlineMath math="y = \pm kt^{-2}h(t)" />（<InlineMath math="h" /> は偶関数で <InlineMath math="h(0) = \pm1" />）で、<InlineMath math="dx/y = \mp dt/(kh(t))" /> は正則となる。これで (1) が示された。(2) の形式はこれに <InlineMath math="k^2/t^2" /> を掛けたもので、2位の極をもつが、<InlineMath math="h" /> が偶関数なので <InlineMath math="t^{-1}" /> の項はない。(3) は <InlineMath math="x^2 = 1/n" /> となる4点に1位の極をもち、その点で <InlineMath math="y \ne 0" /> だから留数は <InlineMath math="0" /> でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">留数の有無は、原始関数に対数的な特異性が現れるかどうかを表しています。</p>

            <ContentBox type="remark" title="なぜ3種類で十分か">
                <p>任意の有理型1形式は、第三種の微分で留数を打ち消し、第二種の微分で極の主要部を打ち消すと、最後に第一種の微分が残ります。楕円積分の3つの標準形への帰着は、この一般的な分解を、種数 <InlineMath math="1" /> の曲線で具体的に書いたものです。</p>
            </ContentBox>
            <p className="leading-relaxed">3種類の積分の違いは、曲線の上の微分形式がもつ特異点の違いでした。解析的な性質で分類すると、置換に左右されない本質が見えます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第三種楕円積分 <InlineMath math="\Pi(n, k)" /> は、特性 <InlineMath math="n" /> をもつ（Definition 1.3-1）。</li>
                    <li><InlineMath math="n = 0, k^2" /> では第一種・第二種に帰着し、<InlineMath math="n" /> の展開係数も <InlineMath math="K, E" /> で書ける（Proposition 1.3-1、Proposition 1.3-2）。</li>
                    <li>3つの標準形は、正則、留数なし、留数ありの微分形式に対応する（Theorem 1.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
