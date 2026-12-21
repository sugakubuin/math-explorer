import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41920, Fig41921 } from '../figures/Figures';

export default function PoissonCharacterizationAndCompound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">客の来店、電話の着信、放射性物質の崩壊のように、ばらばらの時刻に起こる出来事を数える過程を考えます。ブラウン運動が連続な揺らぎの基本形であるのに対し、こちらは跳びの基本形です。</p>

            <p className="leading-relaxed">出来事が「まったくでたらめに」起こるという直感は、独立で定常な増分という性質で表せます。驚くべきことに、この性質と、同時に2回起こらないという条件だけで、分布が完全に決まります。ポアソン過程の定義と、指数分布の待ち時間による構成、重ね合わせと間引きは、4-17 マルコフ連鎖論 の §6.1 で扱いました。この節では、その定義を定性的な性質から特徴づけ、マルチンゲールと特性関数を調べます。そのあと、跳びの大きさもランダムにした複合ポアソン過程と、レヴィ過程の概観を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特徴づけ</h2>

            <p className="leading-relaxed">値が非負の整数で、右連続で非減少な過程を<b>計数過程</b>といいます。強度 <InlineMath math="\lambda" /> のポアソン過程は、<InlineMath math="N_0 = 0" /> の計数過程で、独立な増分をもち、増分 <InlineMath math="N_t - N_s" /> が平均 <InlineMath math="\lambda (t-s)" /> のポアソン分布に従うものでした（4-17 マルコフ連鎖論 の Definition 6.1-1）。その道は、指数分布の待ち時間ごとに値が1ずつ増える階段状です。</p>

            <Figure label="Figure 5.4-1" caption={<>ポアソン過程の道。指数分布の待ち時間ごとに、値が1ずつ増える。</>}>
                <Fig41920 />
            </Figure>

            <p className="leading-relaxed">指数分布の無記憶性が、独立な増分の源になっています。いつから待ち始めても、次の出来事までの時間の分布は同じです。逆に、定性的な性質からポアソン過程が導かれます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (独立定常増分による特徴づけ)">
                <p><InlineMath math="N" /> を <InlineMath math="N_0 = 0" /> の計数過程で、跳びの大きさがすべて <InlineMath math="1" />、増分が独立で分布が時間の長さだけで決まるものとする。恒等的に <InlineMath math="0" /> でなければ、ある <InlineMath math="\lambda > 0" /> のポアソン過程である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p(t) = P(N_t = 0)" /> とする。独立定常性より <InlineMath math="p(t+s) = p(t) p(s)" /> で、<InlineMath math="p" /> は単調で、道の右連続性より <InlineMath math="t \to 0" /> で <InlineMath math="1" /> に近づく。したがって <InlineMath math="p(t) = e^{-\lambda t}" /> となる。</p>
                <p className="mt-2"><InlineMath math="[0,t]" /> を <InlineMath math="n" /> 等分し、<InlineMath math="i" /> 番目の区間で増分が <InlineMath math="1" /> 以上なら <InlineMath math="1" /> とする変数の和を <InlineMath math="S_n" /> とする。<InlineMath math="S_n" /> は、成功の確率が <InlineMath math="1 - e^{-\lambda t / n}" /> の二項分布に従う。跳びの時刻は有限個で大きさは <InlineMath math="1" /> だから、<InlineMath math="n" /> が大きいと各区間の跳びは高々1つで、<InlineMath math="S_n \to N_t" /> となる。<InlineMath math="n" /> と成功確率の積は <InlineMath math="\lambda t" /> に近づくので、ポアソンの少数の法則より <InlineMath math="N_t" /> はポアソン分布に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で使った近似がどれくらい正確かを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-1 (時間を区切った近似)">
                <p><InlineMath math="\lambda t = 2" /> を <InlineMath math="100" /> 等分すると、何も起こらない確率は <InlineMath math="(1 - 0.0198)^{100} = e^{-2} \approx 0.135" /> である。成功確率を <InlineMath math="0.02" /> とした二項分布では約 <InlineMath math="0.133" /> で、非常に近い。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルチンゲールと特性関数</h2>

            <p className="leading-relaxed">平均の増加を引くと、マルチンゲールが得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (ポアソン過程のマルチンゲールと特性関数)">
                <p>強度 <InlineMath math="\lambda" /> のポアソン過程について、<InlineMath math="N_t - \lambda t" /> と <InlineMath math="(N_t - \lambda t)^2 - \lambda t" /> はマルチンゲールである。また次が成り立つ。</p>
                <BlockMath math="E[e^{i \xi N_t}] = \exp(\lambda t (e^{i \xi} - 1))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>増分 <InlineMath math="D = N_t - N_s" /> は過去と独立で、平均と分散が <InlineMath math="\lambda (t-s)" /> である。§3.2 と同じ計算でマルチンゲール性が従う。特性関数は、ポアソン分布の確率の級数を指数関数にまとめて得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、右連続な過程が独立な増分をもち、増分の特性関数がこの形ならば、一意性定理より増分はポアソン分布に従います。特性関数は過程を特徴づけるのです。</p>

            <p className="leading-relaxed">この性質を使うと、たとえば、強度 <InlineMath math="\lambda, \mu" /> の独立なポアソン過程の和が、特性関数の積 <InlineMath math="\exp((\lambda + \mu) t (e^{i \xi} - 1))" /> をもつことから、強度 <InlineMath math="\lambda + \mu" /> のポアソン過程になることが分かります（4-17 マルコフ連鎖論 の Theorem 6.1-2）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複合ポアソン過程</h2>

            <p className="leading-relaxed">保険会社への請求は、ばらばらの時刻に起こり、金額もまちまちです。このように、跳びの時刻がポアソン過程で、跳びの大きさが独立な確率変数である過程を、複合ポアソン過程といいます。この過程は、ブラウン運動と並ぶ、独立で定常な増分をもつ過程の構成部品です。両者とドリフトを組み合わせたものが、一般のレヴィ過程を理解する鍵になります。ここでは分布と生成作用素を求め、全体像を紹介します。</p>

            <p className="leading-relaxed"><InlineMath math="N" /> を強度 <InlineMath math="\lambda" /> のポアソン過程、<InlineMath math="J_1, J_2, \ldots" /> を分布 <InlineMath math="\mu" /> の独立同分布な変数で、<InlineMath math="N" /> と独立とします。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (複合ポアソン過程)">
                <p>次の過程を<b>複合ポアソン過程</b>（compound Poisson process）という。</p>
                <BlockMath math="Y_t = \sum_{k=1}^{N_t} J_k" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-2 (保険の請求額)">
                <p>請求が <InlineMath math="1" /> か月に平均 <InlineMath math="3" /> 件で、1件の金額が <InlineMath math="10" /> と <InlineMath math="50" />（万円）を確率 <InlineMath math="0.8" /> と <InlineMath math="0.2" /> でとるとする。<InlineMath math="Y_t" /> は <InlineMath math="t" /> か月の請求の総額で、跳びの幅が <InlineMath math="10" /> か <InlineMath math="50" /> の階段状の道になる。</p>
            </ContentBox>

            <Figure label="Figure 5.4-2" caption={<>複合ポアソン過程の道。跳びの時刻も大きさもランダムである。</>}>
                <Fig41921 />
            </Figure>

            <ContentBox type="theorem" title="Theorem 5.4-2 (複合ポアソン過程の分布)">
                <p><InlineMath math="Y" /> は独立で定常な増分をもち、次が成り立つ。</p>
                <BlockMath math="E[e^{i \xi Y_t}] = \exp\Big( \lambda t \int (e^{i \xi x} - 1) \, \mu(dx) \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi(\xi) = E[e^{i \xi J_1}]" /> とする。<InlineMath math="N" /> を固定すると、異なる区間の増分は異なる <InlineMath math="J_k" /> の和だから独立である。区間の増分 <InlineMath math="\Delta_j N" /> と <InlineMath math="\Delta_j Y" /> について</p>
                <BlockMath math="E\Big[ \prod_j e^{i \xi_j \Delta_j Y} \Big] = E\Big[ \prod_j \varphi(\xi_j)^{\Delta_j N} \Big]" />
                <p className="mt-2">となる。<InlineMath math="\Delta_j N" /> は独立なポアソン変数だから、右辺は <InlineMath math="\exp(\lambda \delta_j (\varphi(\xi_j) - 1))" /> の積である（<InlineMath math="\delta_j" /> は区間の長さ）。積に分かれるので増分は独立で、各因子から分布が分かる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特性関数を微分すると、平均と分散が得られます。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (平均と分散)">
                <p><InlineMath math="J_1" /> が2乗可積分ならば <InlineMath math="E Y_t = \lambda t E J_1" />、<InlineMath math="\mathrm{Var}(Y_t) = \lambda t E[J_1^2]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特性関数の対数は <InlineMath math="\lambda t (\varphi(\xi) - 1)" /> である。<InlineMath math="\xi = 0" /> での1階と2階の微分は <InlineMath math="\lambda t \varphi'(0)" /> と <InlineMath math="\lambda t \varphi''(0)" /> で、それぞれ <InlineMath math="i" /> 倍の平均と <InlineMath math="-1" /> 倍の分散に当たる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">保険の例に、この公式を当てはめます。</p>

            <ContentBox type="example" title="Example 5.4-3 (請求額の平均と分散)">
                <p><InlineMath math="E J = 18" />、<InlineMath math="E J^2 = 580" /> だから、<InlineMath math="1" /> か月の総額の平均は <InlineMath math="54" /> 万円、分散は <InlineMath math="1740" />、標準偏差は約 <InlineMath math="41.7" /> 万円である。</p>
            </ContentBox>

            <p className="leading-relaxed">分散に現れるのが、跳びの分散ではなく2乗の平均であることに注意してください。件数のばらつきが加わるためです。</p>

            <ContentBox type="proposition" title="Proposition 5.4-3 (生成作用素)">
                <p><InlineMath math="Y" /> はフェラー過程で、すべての <InlineMath math="f \in C_0" /> が生成作用素の定義域に属し、次が成り立つ。</p>
                <BlockMath math="(L f)(x) = \lambda \int (f(x+y) - f(x)) \, \mu(dy)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_t f(x) = E f(x + Y_t)" /> を、跳びの回数 <InlineMath math="n" /> で分けると、確率は <InlineMath math="e^{-\lambda t} (\lambda t)^n / n!" /> である。<InlineMath math="n = 0" /> と <InlineMath math="n = 1" /> の項を取り出すと、残りは <InlineMath math="\| f \|" /> の <InlineMath math="t^2" /> の定数倍以下である。<InlineMath math="t" /> で割って <InlineMath math="t \to 0" /> とすると、一様に式の右辺に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も単純な場合が、次の形です。</p>

            <ContentBox type="example" title="Example 5.4-4 (大きさ1の跳び)">
                <p>跳びがつねに <InlineMath math="1" /> ならば <InlineMath math="L f(x) = \lambda (f(x+1) - f(x))" /> である。拡散過程の微分作用素と違い、差分の作用素になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レヴィ過程の概観</h2>

            <p className="leading-relaxed">独立定常増分という性質を、定義に取り出します。</p>

            <ContentBox type="definition" title="Definition 5.4-2 (レヴィ過程)">
                <p><InlineMath math="Y_0 = 0" /> で、道が右連続で左極限をもち、増分が独立で分布が時間の長さだけで定まる過程を<b>レヴィ過程</b>（Lévy process）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-5 (ブラウン運動と跳びの和)">
                <p>独立な <InlineMath math="B" /> と複合ポアソン過程 <InlineMath math="Y" /> により <InlineMath math="X_t = a t + \sigma B_t + Y_t" /> とすると、レヴィ過程になる。特性関数の指数は、<InlineMath math="t" /> 倍の <InlineMath math="i a \xi - \sigma^2 \xi^2 / 2" /> と跳びの項の和である。</p>
            </ContentBox>

            <p className="leading-relaxed">定義から、特性関数は <InlineMath math="E e^{i \xi X_t} = e^{t \psi(\xi)}" /> の形になります。指数 <InlineMath math="\psi" /> にどのような関数が現れるかが問題です。</p>

            <ContentBox type="remark" title="待ち時間の逆説とレヴィ＝ヒンチンの公式">
                <p>ポアソン過程で、ある時刻に観測を始めると、次の出来事までの平均は <InlineMath math="1/\lambda" /> です。直前の出来事からの経過時間もほぼ同じ平均をもつので、観測時刻を含む間隔の平均はおよそ <InlineMath math="2/\lambda" /> になります。長い間隔ほど観測されやすいためです。</p>
                <p className="mt-2">一般のレヴィ過程では、<InlineMath math="\psi(\xi)" /> はドリフトの項、ガウス部分の項、跳びの項の和で書けます。跳びの項は、<InlineMath math="x^2" /> と <InlineMath math="1" /> の小さいほうが積分できる測度 <InlineMath math="\nu" /> についての、<InlineMath math="e^{i \xi x} - 1 - i \xi x 1_{\{ |x| \leq 1 \}}" /> の積分です。小さな跳びが無限回起こる場合も含まれます。これがレヴィ＝ヒンチンの公式で、証明には無限分解可能分布の理論を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">跳びのある過程と連続な過程が、レヴィ過程という1つの枠組みにまとまりました。</p>

            <p className="leading-relaxed">特性関数の指数を見ると、独立な部分を足し合わせることが、指数の和に対応することが分かります。複雑な跳びをもつ過程も、大きさの異なる跳びを独立な成分に分けて調べることができます。これがレヴィ過程を分解して理解するという考え方です。連続な部分は前の章までの道具で、跳びの部分はこの節の道具で扱えます。</p>

            <p className="leading-relaxed">ポアソン過程は、特性関数、待ち時間、増分という3つの見方ができます。問題に応じて使い分けると、計算が見通しよくなります。たとえば個数の分布は増分から、次の出来事の時刻は待ち時間から調べます。次の章では、ここまでの道具を応用の問題に使います。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>跳びが1で独立定常増分をもつ計数過程は、ポアソン過程である。<InlineMath math="N_t - \lambda t" /> はマルチンゲールである。</li>
                    <li>複合ポアソン過程は独立定常増分をもち、特性関数の指数は跳びの分布の積分で表せる。</li>
                    <li>生成作用素は差分型の作用素になる。</li>
                    <li>ドリフト、ブラウン運動、跳びを組み合わせるとレヴィ過程になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
