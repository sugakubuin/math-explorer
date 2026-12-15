import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4188 } from '../figures/Figures';

export default function InfinitelyDivisibleDistributions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では、各項が小さく分散が有限な和の極限が正規分布であることを見ました。しかし、まれに大きな値をとる項がある場合には、極限はポアソン分布のような別の分布になります。小さな独立な寄与をたくさん足した結果として現れる分布は、ほかにどのようなものがあるでしょうか。</p>

            <p className="leading-relaxed">このような極限の分布は、逆に、何個にでも等しい独立な部分に分割できるはずです。この性質をもつ分布を無限分解可能分布と呼びます。この節では、定義と基本的な性質を調べ、すべての無限分解可能分布がポアソン型の跳びの重ね合わせで近似できることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と例</h2>

            <p className="leading-relaxed">分割できるという性質を、確率変数の和の言葉で述べます。特性関数の言葉では、何乗根でもまた特性関数になるという条件です。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (無限分解可能分布)">
                <p>実数値確率変数 <InlineMath math="X" /> の分布が<b>無限分解可能</b>（infinitely divisible）であるとは、任意の <InlineMath math="n" /> に対して独立同分布な <InlineMath math="Y_{n1}, \ldots, Y_{nn}" /> があり、次が成り立つことをいう。</p>
                <BlockMath math="X \overset{d}{=} Y_{n1} + \cdots + Y_{nn}" />
                <p className="mt-2">特性関数で述べれば、任意の <InlineMath math="n" /> に対してある特性関数 <InlineMath math="\varphi_n" /> があって <InlineMath math="\varphi_X = \varphi_n^n" /> となることである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (正規分布とポアソン分布)">
                <p><InlineMath math="X \sim N(m, v)" /> は、<InlineMath math="N(m/n, v/n)" /> に従う独立な <InlineMath math="n" /> 個の和と同じ分布をもつ。平均 <InlineMath math="\lambda" /> のポアソン分布は、平均 <InlineMath math="\lambda / n" /> のポアソン分布の <InlineMath math="n" /> 個の和である。どちらも無限分解可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">どんな分布でも分割できるわけではありません。たとえば値が有界な分布は、定数でない限り分割できません。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (有界な分布)">
                <p><InlineMath math="X" /> が無限分解可能で <InlineMath math="|X| \leq M" /> a.s. ならば、<InlineMath math="X" /> はほとんど確実に定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P(Y_{n1} > M/n) > 0" /> ならば、すべての項が同時に <InlineMath math="M/n" /> を超える確率も正で、<InlineMath math="P(X > M) > 0" /> となる。下側も同様なので <InlineMath math="|Y_{n1}| \leq M/n" /> a.s. である。よって</p>
                <BlockMath math="\mathrm{Var}(X) = n \, \mathrm{Var}(Y_{n1}) \leq \frac{M^2}{n}" />
                <p className="mt-2">となる。<InlineMath math="n" /> は任意なので分散は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題を使うと、身近な分布が無限分解可能でないことがすぐにわかります。</p>

            <ContentBox type="example" title="Example 3.1-2 (一様分布)">
                <p><InlineMath math="[-1, 1]" /> 上の一様分布は有界で定数でないから、無限分解可能でない。特性関数 <InlineMath math="\sin t / t" /> は <InlineMath math="t = \pi" /> で <InlineMath math="0" /> になる。次の命題からも、同じ結論が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特性関数の対数</h2>

            <p className="leading-relaxed">無限分解可能分布の特性関数は、決して <InlineMath math="0" /> になりません。このことから、特性関数の対数を考えることができ、以後の分類の出発点になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (零点をもたないこと)">
                <p><InlineMath math="X" /> が無限分解可能ならば、すべての <InlineMath math="t" /> で <InlineMath math="\varphi_X(t) \neq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>独立な複製 <InlineMath math="X'" /> をとると、<InlineMath math="X - X'" /> の特性関数は <InlineMath math="|\varphi|^2" /> で、<InlineMath math="|\varphi|^{2/n} = |\varphi_n|^2" /> も特性関数である。<InlineMath math="n \to \infty" /> とすると、<InlineMath math="|\varphi|^{2/n}" /> は <InlineMath math="\varphi(t) \neq 0" /> のとき <InlineMath math="1" />、<InlineMath math="\varphi(t) = 0" /> のとき <InlineMath math="0" /> に収束する。<InlineMath math="\varphi" /> は原点の近くで <InlineMath math="0" /> でないから、極限は原点で連続である。レヴィの連続性定理より極限は特性関数で、連続である。値が <InlineMath math="0" /> と <InlineMath math="1" /> だけの連続関数で原点の値が <InlineMath math="1" /> だから、常に <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">零点がないので、対数を考えることができます。ただし複素数の対数は多価なので、連続になるように選ぶ必要があります。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (連続な対数)">
                <p>連続関数 <InlineMath math="\varphi : \mathbb{R} \to \mathbb{C} \setminus \{ 0 \}" /> が <InlineMath math="\varphi(0) = 1" /> を満たすならば、連続関数 <InlineMath math="\psi" /> で次を満たすものがただ1つある。</p>
                <BlockMath math="e^{\psi(t)} = \varphi(t), \qquad \psi(0) = 0" />
                <p className="mt-2">さらに <InlineMath math="\varphi_m" /> も同じ条件を満たし、<InlineMath math="\varphi_m \to \varphi" /> が広義一様ならば、対応する <InlineMath math="\psi_m" /> は <InlineMath math="\psi" /> に広義一様収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>区間 <InlineMath math="[-R, R]" /> で <InlineMath math="|\varphi|" /> は正の下限をもち、<InlineMath math="\varphi" /> は一様連続である。分点 <InlineMath math="t_j" /> を原点から細かくとると、隣り合う点の間で <InlineMath math="|\varphi(t) / \varphi(t_j) - 1| < 1/2" /> となる。そこで <InlineMath math="\psi(t) = \psi(t_j) + \mathrm{Log}(\varphi(t)/\varphi(t_j))" /> と順に定める。2つの解の差は、<InlineMath math="2\pi i" /> の整数倍を値とする連続関数で原点で <InlineMath math="0" /> だから、<InlineMath math="0" /> である。</p>
                <p className="mt-2">後半を示す。大きい <InlineMath math="m" /> では <InlineMath math="|\varphi_m / \varphi - 1| < 1/2" /> が <InlineMath math="[-R,R]" /> で成り立つ。このとき <InlineMath math="\psi + \mathrm{Log}(\varphi_m / \varphi)" /> は <InlineMath math="\psi_m" /> の条件を満たすので、一意性より <InlineMath math="\psi_m" /> に等しく、<InlineMath math="\psi" /> に一様収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この <InlineMath math="\psi" /> を <InlineMath math="\log \varphi" /> と書きます。<InlineMath math="\varphi = \varphi_n^n" /> となる特性関数は、<InlineMath math="\varphi_n = e^{\psi/n}" /> に限られます。2つの違いは <InlineMath math="1" /> の <InlineMath math="n" /> 乗根で、連続性と原点の値から <InlineMath math="1" /> に決まるからです。</p>

            <ContentBox type="example" title="Example 3.1-3 (コーシー分布の分割)">
                <p>コーシー分布の特性関数は <InlineMath math="e^{-|t|}" /> で、<InlineMath math="\psi(t) = -|t|" /> である。<InlineMath math="e^{\psi(t)/n} = e^{-|t|/n}" /> は、尺度が <InlineMath math="1/n" /> のコーシー分布の特性関数だから、無限分解可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">対数を使うと、根をとる操作が指数の中の割り算になります。これを利用して、極限をとる操作との相性を調べます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (弱極限での閉性)">
                <p>無限分解可能な <InlineMath math="X_m" /> が <InlineMath math="X" /> に分布収束するならば、<InlineMath math="X" /> も無限分解可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_m \to \varphi" /> とする。各 <InlineMath math="n" /> で <InlineMath math="|\varphi_m|^{2/n}" /> は特性関数で、<InlineMath math="|\varphi|^{2/n}" /> に収束し、極限は原点で連続である。レヴィの連続性定理より <InlineMath math="|\varphi|^{2/n}" /> は特性関数だから、<InlineMath math="|\varphi|^2" /> は無限分解可能な分布の特性関数である。Proposition 3.1-2 より <InlineMath math="\varphi" /> は零点をもたない。</p>
                <p className="mt-2">分布収束する列は緊密なので、<InlineMath math="\varphi_m \to \varphi" /> は広義一様である。Lemma 3.1-1 より <InlineMath math="\psi_m \to \psi" /> だから、特性関数 <InlineMath math="e^{\psi_m / n}" /> は <InlineMath math="e^{\psi/n}" /> に収束する。極限は連続なので特性関数であり、その <InlineMath math="n" /> 乗が <InlineMath math="\varphi" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">閉性の定理は、正規化した和の極限を調べるときの基本になります。ポアソン分布で確認します。</p>

            <ContentBox type="example" title="Example 3.1-4 (ポアソン分布の正規化)">
                <p>平均 <InlineMath math="m" /> のポアソン変数 <InlineMath math="N_m" /> について、<InlineMath math="(N_m - m)/\sqrt{m}" /> は無限分解可能で、<InlineMath math="m \to \infty" /> のとき標準正規分布に収束する。極限の標準正規分布が無限分解可能であることと合っている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複合ポアソン分布</h2>

            <p className="leading-relaxed">ポアソン分布の回数だけ、独立な跳びを足し合わせた分布を考えます。保険の請求総額のモデルとして自然に現れます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (複合ポアソン分布)">
                <p><InlineMath math="N" /> を平均 <InlineMath math="\lambda" /> のポアソン変数、<InlineMath math="Z_1, Z_2, \ldots" /> を <InlineMath math="N" /> と独立な、分布 <InlineMath math="\mu" /> の独立同分布列とする。<InlineMath math="S = Z_1 + \cdots + Z_N" /> の分布を、率 <InlineMath math="\lambda" />、跳びの分布 <InlineMath math="\mu" /> の<b>複合ポアソン分布</b>（compound Poisson distribution）という。<InlineMath math="N = 0" /> のとき <InlineMath math="S = 0" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-5 (特性関数の計算)">
                <p><InlineMath math="\mu" /> の特性関数を <InlineMath math="\hat{\mu}" /> とする。<InlineMath math="N = k" /> で条件をつけると <InlineMath math="E[e^{itS} \mid N = k] = \hat{\mu}(t)^k" /> だから</p>
                <BlockMath math="E[e^{itS}] = \sum_k e^{-\lambda} \frac{\lambda^k}{k!} \hat{\mu}(t)^k = e^{\lambda(\hat{\mu}(t) - 1)}" />
                <p className="mt-2">である。<InlineMath math="\lambda" /> を <InlineMath math="\lambda/n" /> に変えれば <InlineMath math="n" /> 乗根が得られるので、無限分解可能である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>複合ポアソン型の和の道。ランダムな時刻にランダムな大きさの跳びが起こる。</>}>
                <Fig4188 />
            </Figure>

            <p className="leading-relaxed">実は、すべての無限分解可能分布は、この型の分布の極限です。これは次の節の分類の鍵になります。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (複合ポアソン分布による近似)">
                <p>分布が無限分解可能であることと、複合ポアソン分布の列の弱極限であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極限ならば、Theorem 3.1-1 より無限分解可能である。逆に <InlineMath math="X" /> を無限分解可能とし、<InlineMath math="\mu_n" /> を特性関数 <InlineMath math="e^{\psi/n}" /> の分布とする。率 <InlineMath math="n" />、跳びの分布 <InlineMath math="\mu_n" /> の複合ポアソン分布の特性関数は <InlineMath math="\exp(n(e^{\psi/n} - 1))" /> である。<InlineMath math="n(e^{\psi/n} - 1) \to \psi" /> だから、これは <InlineMath math="e^{\psi}" /> に収束する。レヴィの連続性定理より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の近似を、跳びの分布が具体的にわかる例で見てみます。</p>

            <ContentBox type="example" title="Example 3.1-6 (指数分布の近似)">
                <p>平均 <InlineMath math="1" /> の指数分布の特性関数は <InlineMath math="(1 - it)^{-1}" /> で、その <InlineMath math="n" /> 乗根はガンマ分布 <InlineMath math="\Gamma(1/n, 1)" /> の特性関数である。よって指数分布は無限分解可能で、率 <InlineMath math="n" />、跳びの分布 <InlineMath math="\Gamma(1/n, 1)" /> の複合ポアソン分布が、<InlineMath math="n \to \infty" /> で指数分布に近づく。</p>
            </ContentBox>

            <p className="leading-relaxed">確率過程との関係を補足します。</p>

            <ContentBox type="remark" title="時間の流れとの関係">
                <p>無限分解可能分布は、時間 <InlineMath math="1" /> の間の増分を、独立な短い時間の増分の和に分けられる分布です。実際、独立で定常な増分をもつ確率過程（レヴィ過程）の時刻 <InlineMath math="1" /> の値は、必ず無限分解可能になります。ブラウン運動は正規分布に、ポアソン過程はポアソン分布に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">無限分解可能という性質は、分布を1つ見ただけでは確かめにくいものです。次の節の公式は、この性質をもつ分布を漏れなく書き下す方法を与えます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>無限分解可能分布は、任意の個数の独立同分布な和に分けられる。</li>
                    <li>特性関数は零点をもたず、連続な対数が定まる。</li>
                    <li>弱収束の極限は、無限分解可能性を保つ。</li>
                    <li>すべての無限分解可能分布は、複合ポアソン分布の極限である。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">近似定理は、特性関数の対数が跳びの分布の積分の極限であることを示しています。次の節では、この極限を1つの公式にまとめます。</p>
        </section>
    );
}
