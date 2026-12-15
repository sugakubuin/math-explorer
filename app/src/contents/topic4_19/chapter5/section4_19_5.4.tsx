import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41920 } from '../figures/Figures';

export default function PoissonProcess() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">客の来店、電話の着信、放射性物質の崩壊のように、ばらばらの時刻に起こる出来事を数える過程を考えます。ブラウン運動が連続な揺らぎの基本形であるのに対し、こちらは跳びの基本形です。</p>

            <p className="leading-relaxed">出来事が「まったくでたらめに」起こるという直感は、独立で定常な増分という性質で表せます。驚くべきことに、この性質と、同時に2回起こらないという条件だけで、分布が完全に決まります。この節では構成と特徴づけを与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義と構成</h2>

            <p className="leading-relaxed">値が非負の整数で、右連続で非減少な過程を<b>計数過程</b>といいます。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (ポアソン過程)">
                <p><InlineMath math="\lambda > 0" /> とする。<InlineMath math="N_0 = 0" /> の計数過程が独立な増分をもち、<InlineMath math="s < t" /> で <InlineMath math="N_t - N_s" /> が平均 <InlineMath math="\lambda (t-s)" /> のポアソン分布に従うとき、<b>強度</b>（到着率、rate）<InlineMath math="\lambda" /> の<b>ポアソン過程</b>（Poisson process）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (来店の確率)">
                <p><InlineMath math="1" /> 分あたり平均 <InlineMath math="2" /> 人が来る店では <InlineMath math="\lambda = 2" /> である。<InlineMath math="3" /> 分間にだれも来ない確率は <InlineMath math="e^{-6} \approx 0.0025" />、<InlineMath math="1" /> 分間にちょうど <InlineMath math="2" /> 人の確率は <InlineMath math="2 e^{-2} \approx 0.27" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">存在を示すには、出来事の間の待ち時間を指数分布にとります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (指数待ち時間による構成)">
                <p><InlineMath math="\tau_1, \tau_2, \ldots" /> を独立で、パラメータ <InlineMath math="\lambda" /> の指数分布に従う変数とし、<InlineMath math="T_n = \tau_1 + \cdots + \tau_n" /> とする。<InlineMath math="T_n \leq t" /> となる <InlineMath math="n" /> の個数 <InlineMath math="N_t" /> は、強度 <InlineMath math="\lambda" /> のポアソン過程である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>大数の法則より <InlineMath math="T_n \to \infty" /> だから <InlineMath math="N_t" /> は有限である。変数変換より <InlineMath math="(T_1, \ldots, T_n)" /> の密度は、<InlineMath math="0 < t_1 < \cdots < t_n" /> の上で <InlineMath math="\lambda^n e^{-\lambda t_n}" /> である。</p>
                <p className="mt-2"><InlineMath math="0 = s_0 < \cdots < s_m" /> と非負整数 <InlineMath math="k_j" /> をとり、<InlineMath math="\displaystyle n = \sum k_j" /> とする。区間 <InlineMath math="(s_{j-1}, s_j]" /> にちょうど <InlineMath math="k_j" /> 個が入るという事象の確率は、<InlineMath math="(T_1, \ldots, T_{n+1})" /> の密度を積分して</p>
                <BlockMath math="\lambda^n e^{-\lambda s_m} \prod_j \frac{(s_j - s_{j-1})^{k_j}}{k_j!}" />
                <p className="mt-2">となる。これは各区間のポアソン分布の確率の積である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.4-1" caption={<>ポアソン過程の道。指数分布の待ち時間ごとに、値が1ずつ増える。</>}>
                <Fig41920 />
            </Figure>

            <p className="leading-relaxed">指数分布の無記憶性が、独立な増分の源になっています。いつから待ち始めても、次の出来事までの時間の分布は同じです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特徴づけ</h2>

            <p className="leading-relaxed">逆に、定性的な性質からポアソン過程が導かれます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (独立定常増分による特徴づけ)">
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

            <ContentBox type="example" title="Example 5.4-2 (時間を区切った近似)">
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

            <ContentBox type="example" title="Example 5.4-3 (2つの流れの重ね合わせ)">
                <p>強度 <InlineMath math="\lambda, \mu" /> の独立なポアソン過程の和は、特性関数の積が <InlineMath math="\exp((\lambda + \mu) t (e^{i \xi} - 1))" /> となるので、強度 <InlineMath math="\lambda + \mu" /> のポアソン過程である。</p>
            </ContentBox>

            <p className="leading-relaxed">指数分布の無記憶性は、直感に反する現象も生みます。</p>

            <ContentBox type="remark" title="待ち時間の逆説">
                <p>ある時刻に観測を始めると、次の出来事までの平均は <InlineMath math="1/\lambda" /> です。直前の出来事からの経過時間もほぼ同じ平均をもつので、観測時刻を含む間隔の平均はおよそ <InlineMath math="2/\lambda" /> になります。長い間隔ほど観測されやすいためです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、跳びの大きさもランダムにした過程を扱います。</p>

            <p className="leading-relaxed">ポアソン過程は、特性関数、待ち時間、増分という3つの見方ができます。問題に応じて使い分けると、計算が見通しよくなります。たとえば個数の分布は増分から、次の出来事の時刻は待ち時間から調べます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ポアソン過程は、指数分布の待ち時間から構成できる。</li>
                    <li>跳びが1で独立定常増分をもつ計数過程は、ポアソン過程である。</li>
                    <li><InlineMath math="N_t - \lambda t" /> はマルチンゲールである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
