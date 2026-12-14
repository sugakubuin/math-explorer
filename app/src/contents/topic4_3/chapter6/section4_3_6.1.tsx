import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function DefinitionOfThetaFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="\wp" /> の級数は収束が遅く、数値計算には向きません。ヤコビのテータ関数は、非常に速く収束する級数で定義される整関数です。本節では4つのテータ関数を定義し、互いの関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">4つの関数は、指数が整数かその半整数のずれか、そして項の符号が交互かどうかという、2つの違いで区別されます。定義の形はよく似ていますが、零点の位置や偶奇が異なります。<InlineMath math="\theta_1" /> だけが奇関数で、ほかの3つは偶関数です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">4つのテータ関数</h2>
            <p className="leading-relaxed"><InlineMath math="\tau" /> を上半平面 <InlineMath math="\mathbb{H}" /> の点とし、<InlineMath math="q = e^{\pi i\tau}" /> とおきます。<InlineMath math="\mathrm{Im}\,\tau > 0" /> より <InlineMath math="|q| < 1" /> です。べき <InlineMath math="q^{\alpha}" /> は <InlineMath math="e^{\pi i\alpha\tau}" /> と定めます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (テータ関数)">
                <p><InlineMath math="n" /> が整数全体を動く次の和を、<b>ヤコビのテータ関数</b>という。</p>
                <BlockMath math="\begin{aligned} \theta_1(v) &= -i\sum(-1)^nq^{(n+1/2)^2}e^{(2n+1)\pi iv} \\ \theta_2(v) &= \sum q^{(n+1/2)^2}e^{(2n+1)\pi iv} \\ \theta_3(v) &= \sum q^{n^2}e^{2n\pi iv} \\ \theta_4(v) &= \sum(-1)^nq^{n^2}e^{2n\pi iv} \end{aligned}" />
                <p><InlineMath math="\tau" /> を明示するときは <InlineMath math="\theta_k(v, \tau)" /> と書く。<InlineMath math="v = 0" /> での値 <InlineMath math="\theta_k(0)" /> を<b>テータ定数</b>といい、<InlineMath math="\theta_k" /> と略記する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (三角級数の形)">
                <p><InlineMath math="n" /> と <InlineMath math="-n" />（または <InlineMath math="-n-1" />）の項をまとめると、次のようになる。</p>
                <BlockMath math="\begin{aligned} \theta_1(v) &= 2q^{1/4}(\sin\pi v - q^2\sin 3\pi v + \cdots) \\ \theta_3(v) &= 1 + 2q\cos 2\pi v + 2q^4\cos 4\pi v + \cdots \end{aligned}" />
                <p>したがって <InlineMath math="\theta_1" /> は奇関数、<InlineMath math="\theta_2, \theta_3, \theta_4" /> は偶関数で、<InlineMath math="\theta_1(0) = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<><InlineMath math="\theta_1" /> と <InlineMath math="\theta_3" /> のグラフ（<InlineMath math="q=0.3" />）。</>}>
                <Fig6_1_1 />
            </Figure>
            <p className="leading-relaxed">指数が <InlineMath math="n^2" /> で増えるので、収束は非常に速くなります。</p>

            <p className="leading-relaxed">級数を扱う前に、収束の性質を保証しておきます。指数の2乗の項は、変数 <InlineMath math="v" /> の虚部による指数的な増大よりも速く小さくなります。そのため、整関数が定まります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (収束)">
                <p>4つの級数は、<InlineMath math="v \in \mathbb{C}" />、<InlineMath math="\tau \in \mathbb{H}" /> のコンパクト集合上で絶対一様収束する。したがって <InlineMath math="\theta_k(v, \tau)" /> は2変数の正則関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|q| \le r < 1" />、<InlineMath math="|\mathrm{Im}\,v| \le M" /> とする。<InlineMath math="\theta_3" /> の一般項の絶対値は <InlineMath math="r^{n^2}e^{2\pi M|n|}" /> 以下である。隣り合う項の比は <InlineMath math="r^{2|n|+1}e^{2\pi M}" /> で <InlineMath math="0" /> に近づくので、この優級数は収束する。他の3つも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">収束の速さを、数値で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-2 (数値の目安)">
                <p><InlineMath math="\tau = i" /> では <InlineMath math="q = e^{-\pi} \approx 0.0432" /> である。<InlineMath math="\theta_3 = 1 + 2q + 2q^4 + \cdots" /> は、3項で <InlineMath math="1.086435" /> となり、次の項 <InlineMath math="2q^9" /> は <InlineMath math="10^{-12}" /> の程度である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">数値の目安からわかるように、実用上は最初の数項だけで十分な精度が得られます。楕円関数の値を計算するとき、テータ関数を経由するのが便利なのはこのためです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">相互の関係</h2>
            <p className="leading-relaxed">4つの関数は、引数を半分の周期だけずらすと移り合います。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (半周期のずらし)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \theta_4(v) &= \theta_3(v + \tfrac12) \\ \theta_2(v) &= \theta_1(v + \tfrac12) \\ \theta_2(v) &= q^{1/4}e^{\pi iv}\,\theta_3(v + \tfrac\tau2) \\ \theta_1(v) &= -iq^{1/4}e^{\pi iv}\,\theta_4(v + \tfrac\tau2) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>級数に代入して項を比べる。第3式では <InlineMath math="\displaystyle \theta_3(v + \tau/2) = \sum q^{n^2+n}e^{2n\pi iv}" /> で、<InlineMath math="q^{1/4}e^{\pi iv}" /> を掛けると指数が <InlineMath math="(n + 1/2)^2" /> と <InlineMath math="(2n+1)" /> にそろう。他も同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、本質的には1つの関数の4つの現れです。変数 <InlineMath math="\tau" /> に関しては、次の偏微分方程式を満たします。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (熱方程式)">
                <p>各 <InlineMath math="\theta_k" /> は次を満たす。</p>
                <BlockMath math="\frac{\partial\theta_k}{\partial\tau} = \frac{1}{4\pi i}\,\frac{\partial^2\theta_k}{\partial v^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一般項 <InlineMath math="e^{\pi i\tau m^2 + 2\pi imv}" />（<InlineMath math="m" /> は整数または半整数）を直接微分すると、両辺はともに <InlineMath math="\pi im^2" /> 倍になる。収束が一様なので項別に微分できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">熱方程式は、変数 <InlineMath math="\tau" /> の動きを、変数 <InlineMath math="v" /> についての2階微分で表します。後で現れるモジュラー変換を調べるときにも、この2つの変数の関係が背景にあります。テータ関数は、<InlineMath math="v" /> と <InlineMath math="\tau" /> の2変数の関数として見ることが大切です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="熱の拡散との関係">
                <p><InlineMath math="\tau = it" /> とおくと、熱方程式は円周上の熱の拡散を表す式になります。<InlineMath math="\theta_3" /> は、時刻 <InlineMath math="0" /> に1点に集中した熱が拡がる様子を記述する基本解です。変換公式（6.3節）は、同じ解を像の方法で書き直したものと解釈できます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>4つのテータ関数は <InlineMath math="q = e^{\pi i\tau}" /> の速く収束する級数で定まる（Definition 6.1-1、Theorem 6.1-1）。</li>
                    <li>半周期のずらしで互いに移り合う（Proposition 6.1-1）。</li>
                    <li><InlineMath math="(v, \tau)" /> の関数として熱方程式を満たす（Proposition 6.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
