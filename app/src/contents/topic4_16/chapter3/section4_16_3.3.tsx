import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4167 } from '../figures/Figures';

export default function PrimeNumberTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数定理は、1896年にアダマールとド・ラ・ヴァレ・プーサンが独立に証明しました。証明の鍵は、リーマンが導入した、複素変数のゼータ関数です。素数の分布という離散的な問題が、正則関数の零点の位置という解析の問題に翻訳されます。ここでは、ニューマンが与えた短い方法で、完全な証明を行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマンゼータ関数</h2>

            <p className="leading-relaxed">ゼータ関数は、すべての整数にわたる和として定義されます。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (リーマンゼータ関数)">
                <p>複素数 <InlineMath math="s" />（<InlineMath math="\mathrm{Re}\, s > 1" />）に対し</p>
                <BlockMath math="\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s}" />
                <p className="mt-2">を<b>リーマンゼータ関数</b>（Riemann zeta function）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (2での値)">
                <p><InlineMath math="\zeta(2) = \pi^2/6" /> である。積 <InlineMath math="\displaystyle \prod_p (1 - p^{-2})^{-1}" /> も同じ値になる。最初の2因子は <InlineMath math="(4/3)(9/8) = 1.5" /> で、<InlineMath math="\zeta(2) \approx 1.645" /> に近づいていく。</p>
            </ContentBox>

            <p className="leading-relaxed">この級数は、素数にわたる積に書き直せます。これが、素数と解析を結ぶ接点です。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (正則性とオイラー積)">
                <p><InlineMath math="\mathrm{Re}\, s > 1" /> で、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\zeta(s)" /> は正則関数である。</p>
                <p className="mt-2">(2) 次のオイラー積で表される。</p>
                <BlockMath math="\zeta(s) = \prod_p \frac{1}{1 - p^{-s}}" />
                <p className="mt-2">(3) <InlineMath math="\zeta(s) \neq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="|n^{-s}| = n^{-\mathrm{Re}\, s}" /> だから、級数は <InlineMath math="\mathrm{Re}\, s \geq 1 + \delta" /> で一様収束する。正則関数の一様極限は正則である（3-2 複素解析I の Corollary 5.2-1）。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma = \mathrm{Re}\, s" /> とする。<InlineMath math="x" /> 以下の素数にわたる積を展開すると、素因数がすべて <InlineMath math="x" /> 以下の <InlineMath math="n" /> の項の和になる。よって積と <InlineMath math="\zeta(s)" /> の差は <InlineMath math="\displaystyle \sum_{n > x} n^{-\sigma}" /> 以下で、<InlineMath math="0" /> に収束する。</p>
                <p className="mt-2">(3) <InlineMath math="\displaystyle \zeta(s) \prod_{p \leq x} (1 - p^{-s})" /> は、<InlineMath math="1" /> と、素因数がすべて <InlineMath math="x" /> より大きい <InlineMath math="n" /> にわたる <InlineMath math="n^{-s}" /> の和である。その絶対値は <InlineMath math="\displaystyle 1 - \sum_{n > x} n^{-\sigma}" /> 以上で、大きい <InlineMath math="x" /> で正だから、<InlineMath math="\zeta(s) \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">素数定理には、直線 <InlineMath math="\mathrm{Re}\, s = 1" /> 上のふるまいが必要です。まず、この直線の近くまで定義を広げます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-2 (解析接続)">
                <p><InlineMath math="\zeta(s) - 1/(s-1)" /> は、<InlineMath math="\mathrm{Re}\, s > 0" /> の正則関数に延長される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}\, s > 1" /> では</p>
                <BlockMath math="\zeta(s) - \frac{1}{s-1} = \sum_{n=1}^{\infty} \int_n^{n+1} (n^{-s} - t^{-s}) \, dt" />
                <p className="mt-2">である。各項の絶対値は <InlineMath math="|s| n^{-\mathrm{Re}\, s - 1}" /> 以下だから、右辺は <InlineMath math="\mathrm{Re}\, s > 0" /> の任意のコンパクト集合上で一様収束し、正則関数を定める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次が、解析的な部分の核心です。直線 <InlineMath math="\mathrm{Re}\, s = 1" /> 上に零点がないことを、三角関数の簡単な不等式から導きます。</p>

            <ContentBox type="proposition" title="Proposition 3.3-3 (直線上の非零性)">
                <p>実数 <InlineMath math="t \neq 0" /> に対して <InlineMath math="\zeta(1 + it) \neq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma > 1" /> では、オイラー積から <InlineMath math="\displaystyle \zeta(s) = \exp \sum_p \sum_{k \geq 1} p^{-ks}/k" /> である。<InlineMath math="3 + 4 \cos u + \cos 2u = 2 (1 + \cos u)^2 \geq 0" /> を <InlineMath math="u = kt \log p" /> に使うと</p>
                <BlockMath math="|\zeta(\sigma)^3 \, \zeta(\sigma + it)^4 \, \zeta(\sigma + 2it)| \geq 1" />
                <p className="mt-2">となる。<InlineMath math="\zeta(1 + it) = 0" /> と仮定する。<InlineMath math="\sigma \to 1 + 0" /> で、<InlineMath math="\zeta(\sigma)^3" /> は <InlineMath math="(\sigma-1)^{-3}" /> の位数、<InlineMath math="\zeta(\sigma+it)^4" /> は <InlineMath math="(\sigma-1)^4" /> 以下の位数であり、<InlineMath math="\zeta(\sigma+2it)" /> は有界である。積は <InlineMath math="0" /> に収束し、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">オイラー積は、素因数分解の一意性を、解析的な等式として書いたものです。左辺は整数全体の情報、右辺は素数全体の情報です。2の点で、部分積が値に近づく様子を見ておきます。</p>

            <ContentBox type="example" title="Example 3.3-2 (不等式の確認)">
                <p><InlineMath math="u = \pi" /> では <InlineMath math="3 - 4 + 1 = 0" /> で等号が成り立ち、<InlineMath math="u = \pi/2" /> では <InlineMath math="3 + 0 - 1 = 2" /> である。どの <InlineMath math="u" /> でも負にならない。</p>
            </ContentBox>

            <p className="leading-relaxed">直線の上に零点がないという事実が、素数定理の核心です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">タウバー型定理と素数定理の証明</h2>

            <p className="leading-relaxed">ゼータ関数の情報から素数の個数の情報を取り出すには、積分の収束を、ラプラス変換の正則性から導く定理が必要です。このような定理をタウバー型定理といいます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (解析的タウバー型定理)">
                <p><InlineMath math="f" /> を <InlineMath math="[0, \infty)" /> 上の有界で区分的に連続な関数とし</p>
                <BlockMath math="g(z) = \int_0^{\infty} f(t) \, e^{-zt} \, dt" />
                <p className="mt-2">とする。<InlineMath math="g" /> が <InlineMath math="\mathrm{Re}\, z \geq 0" /> を含む開集合の正則関数に延長されるならば、<InlineMath math="\displaystyle \int_0^{\infty} f(t) \, dt" /> は収束して <InlineMath math="g(0)" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle g_T(z) = \int_0^T f(t) e^{-zt} dt" /> は整関数である。<InlineMath math="|f| \leq B" /> とする。<InlineMath math="R > 0" /> をとり、<InlineMath math="\delta > 0" /> を小さくとって、領域 <InlineMath math="|z| \leq R" />、<InlineMath math="\mathrm{Re}\, z \geq -\delta" /> で <InlineMath math="g" /> が正則であるようにし、その周を <InlineMath math="C" /> とする。コーシーの積分公式より</p>
                <BlockMath math="g(0) - g_T(0) = \frac{1}{2\pi i} \oint_C (g - g_T) \, e^{zT} \left( 1 + \frac{z^2}{R^2} \right) \frac{dz}{z}" />
                <p className="mt-2">である。<InlineMath math="|z| = R" /> では <InlineMath math="\displaystyle \left| \left( 1 + \frac{z^2}{R^2} \right) \frac{1}{z} \right| = \frac{2 |\mathrm{Re}\, z|}{R^2}" /> となる。</p>
                <p className="mt-2">右半分では <InlineMath math="|g - g_T| \leq B e^{-T \mathrm{Re}\, z}/\mathrm{Re}\, z" /> だから、寄与は <InlineMath math="B/R" /> 以下である。左側では2つに分ける。<InlineMath math="g_T" /> の部分は、整関数だから半円 <InlineMath math="|z| = R" /> 上の積分に取り替えられ、同じ評価で <InlineMath math="B/R" /> 以下である。<InlineMath math="g" /> の部分は、<InlineMath math="\mathrm{Re}\, z < 0" /> で <InlineMath math="e^{zT} \to 0" /> だから、<InlineMath math="T \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
                <p className="mt-2">よって <InlineMath math="\displaystyle \limsup |g(0) - g_T(0)| \leq 2B/R" /> であり、<InlineMath math="R" /> は任意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>タウバー型定理の証明で使う積分路 <InlineMath math="C" />。虚軸の右側は半径 <InlineMath math="R" /> の円弧、左側は虚軸のわずか左で切り詰めた形をとる。</>}>
                <Fig4167 />
            </Figure>

            <p className="leading-relaxed">定理を、素数の対数の和に適用します。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (素数定理)">
                <p><InlineMath math="x \to \infty" /> のとき、次が成り立つ。</p>
                <BlockMath math="\pi(x) \sim \frac{x}{\log x}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Re}\, s > 1" /> で <InlineMath math="\displaystyle \Phi(s) = \sum_p p^{-s} \log p" /> とおく。オイラー積の対数微分から</p>
                <BlockMath math="- \frac{\zeta'(s)}{\zeta(s)} = \Phi(s) + \sum_p \frac{\log p}{p^s (p^s - 1)}" />
                <p className="mt-2">である。最後の和は <InlineMath math="\mathrm{Re}\, s > 1/2" /> で正則である。Proposition 3.3-2 と Proposition 3.3-3 より、<InlineMath math="\Phi(s) - 1/(s-1)" /> は <InlineMath math="\mathrm{Re}\, s \geq 1" /> を含む開集合で正則である。</p>
                <p className="mt-2">部分和の公式から <InlineMath math="\displaystyle \Phi(s) = s \int_0^{\infty} \theta(e^t) e^{-st} dt" /> である。<InlineMath math="f(t) = \theta(e^t) e^{-t} - 1" /> は Lemma 3.2-1 より有界で、そのラプラス変換は</p>
                <BlockMath math="g(z) = \frac{\Phi(z+1)}{z+1} - \frac{1}{z}" />
                <p className="mt-2">であり、<InlineMath math="\mathrm{Re}\, z \geq 0" /> の近くで正則である。Theorem 3.3-1 より、<InlineMath math="\displaystyle \int_1^{\infty} \frac{\theta(x) - x}{x^2} dx" /> は収束する。</p>
                <p className="mt-2">ある <InlineMath math="\lambda > 1" /> で <InlineMath math="\theta(x) \geq \lambda x" /> となる <InlineMath math="x" /> がいくらでも大きくとれるとする。<InlineMath math="\theta" /> は増加するので、区間 <InlineMath math="[x, \lambda x]" /> の積分は正の定数 <InlineMath math="\displaystyle \int_1^{\lambda} \frac{\lambda - u}{u^2} du" /> 以上になり、収束に反する。<InlineMath math="\lambda < 1" /> の場合も同様である。よって <InlineMath math="\theta(x) \sim x" /> で、Proposition 3.2-1 より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で使った不等式は、一見すると唐突です。狙いは、もし零点があるとすると、極の位数3よりも零点の位数4が勝ってしまう、という矛盾を作ることにあります。係数の3、4、1は、そのために選ばれています。</p>

            <ContentBox type="example" title="Example 3.3-3 (100万までの素数)">
                <p><InlineMath math="\pi(10^6) = 78498" /> で、<InlineMath math="10^6 / \log 10^6" /> は約 <InlineMath math="72382" /> である。比は約 <InlineMath math="1.084" /> で、<InlineMath math="1" /> への近づき方はゆっくりである。</p>
            </ContentBox>

            <p className="leading-relaxed">素数定理の証明を振り返ると、必要だった解析的な事実は、ゼータ関数が右半平面に延びること、直線上に零点がないこと、そしてタウバー型定理の3つでした。どれも複素関数論の基本的な道具から導かれています。</p>

            <ContentBox type="remark" title="リーマン予想">
                <p>ゼータ関数は全平面の有理型関数に延長され、自明でない零点は <InlineMath math="0 < \mathrm{Re}\, s < 1" /> にあります。そのすべてが <InlineMath math="\mathrm{Re}\, s = 1/2" /> 上にあるという予想がリーマン予想です。これが正しければ、素数定理の誤差はほぼ <InlineMath math="\sqrt{x}" /> の大きさになります。</p>
            </ContentBox>

            <p className="leading-relaxed">素数定理の誤差がどれだけ小さいかは、零点が直線からどれだけ離れているかで決まります。今回の証明は、誤差の大きさについては何も述べていません。より精密な評価には、直線の左側の零点のない領域を調べる必要があります。次の節では、同じ解析の方法を、剰余類ごとの素数へ広げます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ゼータ関数はオイラー積をもち、<InlineMath math="\mathrm{Re}\, s = 1" /> 上に零点がない。</li>
                    <li>有界な関数のラプラス変換が境界まで正則なら、積分が収束する（Theorem 3.3-1）。</li>
                    <li>素数定理 <InlineMath math="\pi(x) \sim x/\log x" /> が成り立つ（Theorem 3.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
