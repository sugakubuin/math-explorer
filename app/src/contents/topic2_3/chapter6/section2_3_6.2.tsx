import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function ProofOfMeanValueTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                微積分において最も応用範囲の広い定理の一つが、本節で扱う<strong>平均値の定理</strong>です。
                「どこかに出発し、ある時間後に別の場所に到着したなら、その道中のどこかで『平均の速度』と全く同じ瞬間速度を示す瞬間が必ず存在する」という、一見当たり前の事実を数学的に述べたものです。
                しかしその厳密な証明は、Chapter 4 で証明した「最大値・最小値定理」に強く依存しており、実数の完備性が裏でしっかりと支えています。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">極値と導関数</h2>

            <p>
                平均値定理の証明に先立ち、極値の定義と、極値における導関数の性質を確認しておきます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (極値（Local extremum）)">
                <p>関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> の近くで定義されているとする。ある <InlineMath math="\delta > 0" /> があって、<InlineMath math="|x - a| < \delta" /> をみたすすべての <InlineMath math="x" /> について</p>
                <BlockMath math="f(x) \le f(a)" />
                <p>が成り立つとき、<InlineMath math="f" /> は <InlineMath math="a" /> で<b>極大</b>であるといい、</p>
                <BlockMath math="f(x) \ge f(a)" />
                <p>が成り立つとき<b>極小</b>であるという。極大と極小を合わせて<b>極値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (極値の例)">
                <p><InlineMath math="f(x) = x^3 - 3x" /> は <InlineMath math="f'(x) = 3(x - 1)(x + 1)" /> であり、<InlineMath math="x < -1" /> で <InlineMath math="f' > 0" />、<InlineMath math="-1 < x < 1" /> で <InlineMath math="f' < 0" />、<InlineMath math="x > 1" /> で <InlineMath math="f' > 0" /> である（Corollary 6.2-1）。よって <InlineMath math="x = -1" /> で極大（値 <InlineMath math="2" />）、<InlineMath math="x = 1" /> で極小（値 <InlineMath math="-2" />）をとる。一方、<InlineMath math="g(x) = x^3" /> は <InlineMath math="g'(0) = 0" /> であるが、<InlineMath math="g" /> は狭義単調増加であるから <InlineMath math="x = 0" /> で極値をとらない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「極値における導関数の消滅（フェルマーの定理）」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (極値における導関数の消滅（フェルマーの定理）)">
                <p>関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> の近くで定義され、<InlineMath math="a" /> で極値をとり、<InlineMath math="a" /> で微分可能ならば <InlineMath math="f'(a) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> で極大をとる場合を示す（極小の場合は <InlineMath math="-f" /> に適用すればよい）。<InlineMath math="|x - a| < \delta" /> ならば <InlineMath math="f(x) \le f(a)" /> とする。<InlineMath math="0 < h < \delta" /> のとき <InlineMath math="\dfrac{f(a + h) - f(a)}{h} \le 0" /> であるから <InlineMath math="h \to +0" /> として <InlineMath math="f'(a) \le 0" /> を得る。<InlineMath math="-\delta < h < 0" /> のとき <InlineMath math="\dfrac{f(a + h) - f(a)}{h} \ge 0" /> であるから <InlineMath math="h \to -0" /> として <InlineMath math="f'(a) \ge 0" /> を得る。よって <InlineMath math="f'(a) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ロルの定理</h2>

            <p>
                平均値定理を証明するための準備（補題）として、まず<strong>ロルの定理</strong>（Rolle's Theorem）を証明します。
                これは、平均値定理の特別な場合（始点と終点の高さが同じ場合）に相当し、「山を登って同じ高さまで降りてきたなら、どこかに頂上（傾きが0の平らな点）があるはずだ」というものです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (ロルの定理)">
                <p>
                    関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で連続、開区間 <InlineMath math="(a, b)" /> 上で微分可能であり、さらに
                </p>
                <BlockMath math="f(a) = f(b)" />
                <p>
                    を満たすとする。このとき、開区間 <InlineMath math="(a, b)" /> 内にある点 <InlineMath math="c" /> が存在して、
                </p>
                <BlockMath math="f'(c) = 0" />
                <p>
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    関数 <InlineMath math="f" /> は有界な閉区間 <InlineMath math="[a, b]" /> 上で連続であるため、最大値・最小値定理（Theorem 4.4-1）により、最大値 <InlineMath math="M" /> と最小値 <InlineMath math="m" /> をこの区間内のどこかの点でとる。
                </p>
                <p className="mt-4">
                    <strong>ケース1：</strong> <InlineMath math="M = m" /> の場合。<br />
                    最大値と最小値が等しいということは、関数 <InlineMath math="f" /> は区間全体で定数関数である（<InlineMath math="f(x) = M" />）。したがって、任意の <InlineMath math="x \in (a, b)" /> において <InlineMath math="f'(x) = 0" /> であり、定理は自明に成り立つ。
                </p>
                <p className="mt-4">
                    <strong>ケース2：</strong> <InlineMath math="M > m" /> の場合。<br />
                    条件 <InlineMath math="f(a) = f(b)" /> より、最大値 <InlineMath math="M" /> または最小値 <InlineMath math="m" /> の少なくとも一方は、区間の端点（<InlineMath math="a" /> または <InlineMath math="b" />）以外の開区間 <InlineMath math="(a, b)" /> 内でとられる。
                    一般性を失わず、最大値 <InlineMath math="M" /> を <InlineMath math="c \in (a, b)" /> でとると仮定する（すなわち <InlineMath math="f(c) = M" />）。
                </p>
                <p className="mt-4">
                    仮定より <InlineMath math="f" /> は <InlineMath math="c" /> で微分可能である。<InlineMath math="c" /> は最大値をとる点なので、任意の十分小さな <InlineMath math="h" /> に対して <InlineMath math="f(c+h) \leq f(c)" /> すなわち <InlineMath math="f(c+h) - f(c) \leq 0" /> となる。
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                    <li><InlineMath math="h > 0" /> （右側から近づく）のとき： <InlineMath math="\frac{f(c+h) - f(c)}{h} \leq 0" /> であるから、極限をとると <InlineMath math="\displaystyle \lim_{h \to +0}\frac{f(c+h) - f(c)}{h} \leq 0" />。</li>
                    <li><InlineMath math="h < 0" /> （左側から近づく）のとき： <InlineMath math="\frac{f(c+h) - f(c)}{h} \geq 0" /> であるから、極限をとると <InlineMath math="\displaystyle \lim_{h \to -0}\frac{f(c+h) - f(c)}{h} \geq 0" />。</li>
                </ul>
                <p className="mt-4">
                    関数は <InlineMath math="c" /> で微分可能であるため、左右の極限は一致して微分係数 <InlineMath math="f'(c)" /> とならなければならない。
                    したがって、<InlineMath math="f'(c) \leq 0" /> かつ <InlineMath math="f'(c) \geq 0" /> を同時に満たす必要があり、結論として <InlineMath math="f'(c) = 0" /> を得る。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.2-1 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (ロルの定理の適用)">
                <p><InlineMath math="f(x) = x(x - 1)(x - 2)" /> は多項式であるから連続かつ微分可能であり、<InlineMath math="f(0) = f(1) = f(2) = 0" /> である。ロルの定理を <InlineMath math="[0, 1]" /> と <InlineMath math="[1, 2]" /> に適用すると、<InlineMath math="f'(x) = 3x^2 - 6x + 2" /> の零点が <InlineMath math="(0, 1)" /> と <InlineMath math="(1, 2)" /> に1つずつ存在することが分かる。実際、零点は <InlineMath math="1 \pm \dfrac{1}{\sqrt{3}}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュの平均値定理</h2>

            <p>
                ロルの定理という土台ができたので、これを利用して「始点と終点の高さが異なる」一般の平均値の定理を証明します。
                アイデアは非常に鮮やかで、一般の関数から「両端を結ぶ直線」の成分を引き算することで、ロルの定理が適用できる形に強制的に変形するというものです。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (ラグランジュの平均値定理)">
                <p>
                    関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で連続、開区間 <InlineMath math="(a, b)" /> 上で微分可能であるとする。このとき、開区間 <InlineMath math="(a, b)" /> 内にある点 <InlineMath math="c" /> が存在して、
                </p>
                <BlockMath math="\frac{f(b) - f(a)}{b - a} = f'(c)" />
                <p>
                    が成り立つ。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    点 <InlineMath math="(a, f(a))" /> と点 <InlineMath math="(b, f(b))" /> を結ぶ直線の傾きを <InlineMath math="K = \frac{f(b) - f(a)}{b - a}" /> とする。
                    この直線の方程式は <InlineMath math="y = K(x - a) + f(a)" /> である。
                    ここで、元の関数 <InlineMath math="f(x)" /> とこの直線との差を表す新しい関数 <InlineMath math="F(x)" /> を次のように定義する。
                </p>
                <BlockMath math="F(x) = f(x) - \{K(x - a) + f(a)\}" />
                <p className="mt-4">
                    この関数 <InlineMath math="F" /> は、連続関数の和・差であるから <InlineMath math="[a, b]" /> で連続であり、また <InlineMath math="(a, b)" /> で微分可能である。
                    端点での <InlineMath math="F" /> の値を計算すると、
                </p>
                <BlockMath math="F(a) = f(a) - \{0 + f(a)\} = 0" />
                <BlockMath math="\begin{aligned} F(b) &= f(b) - \{K(b - a) + f(a)\} \\ &= f(b) - \{f(b) - f(a) + f(a)\} = 0 \end{aligned}" />
                <p className="mt-4">
                    よって <InlineMath math="F(a) = F(b) = 0" /> となり、関数 <InlineMath math="F" /> に対してロルの定理を適用できる条件が整った。
                    ロルの定理（Theorem 6.2-1）より、開区間 <InlineMath math="(a, b)" /> 内のある点 <InlineMath math="c" /> が存在して、
                </p>
                <BlockMath math="F'(c) = 0" />
                <p>
                    となる。<InlineMath math="F(x)" /> を微分すると <InlineMath math="F'(x) = f'(x) - K" /> であるから、
                </p>
                <BlockMath math="f'(c) - K = 0 \implies f'(c) = K = \frac{f(b) - f(a)}{b - a}" />
                <p>
                    となり、定理が証明された。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                図で見ると、平均値の定理の意味ははっきりします。左辺 <InlineMath math="\dfrac{f(b) - f(a)}{b - a}" /> は、グラフ上の2点 <InlineMath math="(a, f(a))" />、<InlineMath math="(b, f(b))" /> を結ぶ弦の傾きです。定理は、この弦と平行な接線を引ける点 <InlineMath math="c" /> が、<InlineMath math="a" /> と <InlineMath math="b" /> の間に必ずあることを述べています。証明で使った関数 <InlineMath math="F" /> は、グラフと弦との縦の差です。証明では、この差が区間の内部で最大または最小になる点を <InlineMath math="c" /> として選びました。
            </p>

            <Figure label="Figure 6.2-1" caption={<>平均値の定理。弦（青の点線）と平行な接線（赤）を、<InlineMath math="a" /> と <InlineMath math="b" /> の間の点 <InlineMath math="c" /> で引ける。</>}>
                <Fig6_2_1 />
            </Figure>

            <p className="leading-relaxed">
                Theorem 6.2-2 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (不等式の証明)">
                <p>任意の <InlineMath math="a, b" /> に対して、平均値定理により <InlineMath math="\sin a - \sin b = \cos c\,(a - b)" /> となる <InlineMath math="c" /> が存在するので、<InlineMath math="|\sin a - \sin b| \le |a - b|" /> が成り立つ。また、<InlineMath math="x > 0" /> のとき <InlineMath math="e^x - 1 = e^c x" /> (<InlineMath math="0 < c < x" />) であり <InlineMath math="e^c > 1" /> であるから <InlineMath math="e^x > 1 + x" /> である。<InlineMath math="x < 0" /> のときも <InlineMath math="e^x - 1 = e^c x" /> (<InlineMath math="x < c < 0" />) であり、<InlineMath math="e^c < 1" />、<InlineMath math="x < 0" /> より <InlineMath math="e^x - 1 > x" /> となる。したがってすべての <InlineMath math="x" /> で <InlineMath math="e^x \ge 1 + x" /> が成り立つ。</p>
            </ContentBox>

            <p>
                平均値定理から直ちに導かれる重要な系として、「導関数が常にゼロの関数は定数関数である」や「導関数が符号を変えない関数は単調である」という基本的な性質があります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (導関数と単調性)">
                <p>関数 <InlineMath math="f" /> が区間 <InlineMath math="I" /> 上で微分可能であるとする。<InlineMath math="I" /> 上で <InlineMath math="f' \equiv 0" /> ならば <InlineMath math="f" /> は定数であり、<InlineMath math="f' \ge 0" /> ならば <InlineMath math="f" /> は単調増加、<InlineMath math="f' > 0" /> ならば <InlineMath math="f" /> は狭義単調増加である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> 内の任意の2点 <InlineMath math="x < y" /> をとる。平均値定理により <InlineMath math="f(y) - f(x) = f'(c)(y - x)" /> となる <InlineMath math="c \in (x, y)" /> が存在する。<InlineMath math="f' \equiv 0" /> ならば <InlineMath math="f(y) = f(x)" />、<InlineMath math="f' \ge 0" /> ならば <InlineMath math="f(y) \ge f(x)" />、<InlineMath math="f' > 0" /> ならば <InlineMath math="f(y) > f(x)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 6.2-1 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-4 (恒等式の証明)">
                <p><InlineMath math="x > 0" /> のとき <InlineMath math="\arctan x + \arctan(1/x) = \pi/2" /> が成り立つ。実際、<InlineMath math="F(x) = \arctan x + \arctan(1/x)" /> とおくと、</p>
                <BlockMath math="F'(x) = \dfrac{1}{1 + x^2} + \dfrac{1}{1 + 1/x^2}\cdot\left(-\dfrac{1}{x^2}\right) = 0" />
                <p className="mt-2">であるから、<InlineMath math="F" /> は <InlineMath math="(0, \infty)" /> 上で定数であり、<InlineMath math="F(1) = \pi/4 + \pi/4 = \pi/2" /> より結論を得る。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、「導関数の有界性とリプシッツ連続性」についての命題を述べます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (導関数の有界性とリプシッツ連続性)">
                <p>区間 <InlineMath math="I" /> 上で微分可能な関数 <InlineMath math="f" /> について、<InlineMath math="I" /> 上で <InlineMath math="|f'| \le L" /> であることと、<InlineMath math="f" /> が <InlineMath math="I" /> 上でリプシッツ定数 <InlineMath math="L" /> のリプシッツ連続であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|f'| \le L" /> とすると、<InlineMath math="x, y \in I" /> に対して平均値定理により <InlineMath math="|f(x) - f(y)| = |f'(c)||x - y| \le L|x - y|" /> である。逆に <InlineMath math="f" /> がリプシッツ定数 <InlineMath math="L" /> をもつとすると、<InlineMath math="x \neq a" /> に対して <InlineMath math="\left|\dfrac{f(x) - f(a)}{x - a}\right| \le L" /> であり、<InlineMath math="x \to a" /> として <InlineMath math="|f'(a)| \le L" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.2-2 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 6.2-5 (リプシッツ定数の決定)">
                <p><InlineMath math="f(x) = \sin x" /> は <InlineMath math="|f'(x)| = |\cos x| \le 1" /> であるから <InlineMath math="L = 1" /> のリプシッツ連続である。<InlineMath math="x = 0" /> で <InlineMath math="|f'(0)| = 1" /> であるから、<InlineMath math="1" /> より小さい定数ではリプシッツ連続とならない。また、<InlineMath math="f(x) = \sqrt{x}" /> は <InlineMath math="[1, \infty)" /> 上で <InlineMath math="0 < f'(x) = \dfrac{1}{2\sqrt{x}} \le \dfrac{1}{2}" /> であるから、<InlineMath math="L = 1/2" /> のリプシッツ連続である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例に関連して、「平均値定理の仮定の必要性」について補足しておきます。
            </p>

            <ContentBox type="remark" title="平均値定理の仮定の必要性">
                <p>平均値定理の仮定は、どれも欠かせません。たとえば <InlineMath math="f(x) = |x|" /> は <InlineMath math="[-1, 1]" /> 上で連続ですが、<InlineMath math="x = 0" /> で微分可能でなく、<InlineMath math="\dfrac{f(1) - f(-1)}{2} = 0" /> となる点で <InlineMath math="f'(c) = 0" /> とはなりません。また、<InlineMath math="f" /> が <InlineMath math="[a, b]" /> で連続でなければ、端点での値と区間内部の導関数が結びつかず、結論は成り立ちません。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシーの平均値定理</h2>

            <p>
                最後に、ラグランジュの平均値定理をさらに一般化した「コーシーの平均値定理」を紹介します。
                ラグランジュの平均値定理は変数が <InlineMath math="x" /> と <InlineMath math="y = f(x)" /> の1つの関数についての定理でしたが、コーシーのそれはパラメータ表示された曲線 <InlineMath math="(x(t), y(t))" /> に対する平均値定理と解釈できます。この定理は、後の §6.4 でロピタルの定理を証明する際の切り札となります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (コーシーの平均値定理)">
                <p>関数 <InlineMath math="f, g" /> が閉区間 <InlineMath math="[a, b]" /> 上で連続、開区間 <InlineMath math="(a, b)" /> 上で微分可能であり、<InlineMath math="(a, b)" /> のすべての点で <InlineMath math="g'(x) \neq 0" /> であるとする。このとき、<InlineMath math="g(a) \neq g(b)" /> であり、<InlineMath math="(a, b)" /> 内のある点 <InlineMath math="c" /> が存在して、</p>
                <BlockMath math="\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}" />
                <p className="mt-2">が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(a) = g(b)" /> ならば、ロルの定理により <InlineMath math="g'(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在し、仮定に反する。よって <InlineMath math="g(a) \neq g(b)" /> である。<InlineMath math="h(x) = f(x)\{g(b) - g(a)\} - g(x)\{f(b) - f(a)\}" /> とおくと、<InlineMath math="h" /> は <InlineMath math="[a, b]" /> で連続、<InlineMath math="(a, b)" /> で微分可能であり、<InlineMath math="h(a) = f(a)g(b) - g(a)f(b) = h(b)" /> である。ロルの定理により <InlineMath math="h'(c) = 0" /> となる <InlineMath math="c \in (a, b)" /> が存在し、<InlineMath math="f'(c)\{g(b) - g(a)\} = g'(c)\{f(b) - f(a)\}" /> を得る。両辺を <InlineMath math="g'(c)\{g(b) - g(a)\} \neq 0" /> で割れば結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.2-3 の使い方を、例で見ておきます。
            </p>

            <ContentBox type="example" title="Example 6.2-6 (コーシーの平均値定理の適用)">
                <p><InlineMath math="f(x) = x^3" />、<InlineMath math="g(x) = x^2" /> を <InlineMath math="[1, 2]" /> で考える。<InlineMath math="g'(x) = 2x \neq 0" /> であり、<InlineMath math="\dfrac{f(2) - f(1)}{g(2) - g(1)} = \dfrac{7}{3}" /> である。一方</p>
                <BlockMath math="\dfrac{f'(c)}{g'(c)} = \dfrac{3c^2}{2c} = \dfrac{3c}{2}" />
                <p className="mt-2">であるから、<InlineMath math="c = \dfrac{14}{9} \in (1, 2)" /> が定理の <InlineMath math="c" /> を与える。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">導関数の中間値の性質</h2>

            <p>
                導関数は連続とは限りませんが、連続関数と同様の中間値の性質をもつことが知られています。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-4 (ダルブーの定理（Darboux's theorem）)">
                <p>関数 <InlineMath math="f" /> が閉区間 <InlineMath math="[a, b]" /> 上で微分可能で、<InlineMath math="f'(a) < \mu < f'(b)" />（または <InlineMath math="f'(a) > \mu > f'(b)" />）ならば、<InlineMath math="f'(c) = \mu" /> となる <InlineMath math="c \in (a, b)" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f'(a) < \mu < f'(b)" /> の場合を示す（他の場合は <InlineMath math="-f" /> に適用すればよい）。<InlineMath math="g(x) = f(x) - \mu x" /> とおくと、<InlineMath math="g'(a) < 0 < g'(b)" /> である。<InlineMath math="g" /> は <InlineMath math="[a, b]" /> で連続であるから、最大値・最小値定理により最小値をとる点 <InlineMath math="c \in [a, b]" /> が存在する。<InlineMath math="g'(a) < 0" /> より、<InlineMath math="a" /> に十分近い <InlineMath math="x > a" /> で <InlineMath math="g(x) < g(a)" /> となるので <InlineMath math="c \neq a" /> である。同様に <InlineMath math="g'(b) > 0" /> より、<InlineMath math="b" /> に十分近い <InlineMath math="x < b" /> で <InlineMath math="g(x) < g(b)" /> となるので <InlineMath math="c \neq b" /> である。したがって <InlineMath math="c" /> は内点であり、フェルマーの定理により <InlineMath math="g'(c) = 0" />、すなわち <InlineMath math="f'(c) = \mu" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.2-4 が実際にどう働くかを、次の例で確認します。
            </p>

            <ContentBox type="example" title="Example 6.2-7 (導関数になり得ない関数)">
                <p>符号関数 <InlineMath math="\mathrm{sgn}(x)" /> は <InlineMath math="[-1, 1]" /> 上で値 <InlineMath math="-1, 0, 1" /> のみをとり、<InlineMath math="-1" /> と <InlineMath math="1" /> の間の値 <InlineMath math="1/2" /> をとらないので、ダルブーの定理により導関数になり得ない。一方、<InlineMath math="x^2\sin(1/x)" /> の導関数 <InlineMath math="f'" /> は <InlineMath math="x = 0" /> で不連続であるが、ダルブーの定理により、中間値の性質は保たれている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数の微分による特徴づけ</h2>

            <p>
                Chapter 4 で扱った凸関数は、2階導関数の符号によって特徴づけられます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-3 (凸関数と2階導関数)">
                <p>開区間 <InlineMath math="I" /> 上で2回微分可能な関数 <InlineMath math="f" /> が凸であることは、<InlineMath math="I" /> 上で <InlineMath math="f'' \ge 0" /> であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f'' \ge 0" /> とする。Corollary 6.2-1 により <InlineMath math="f'" /> は単調増加である。<InlineMath math="x < y < z" /> に対して平均値定理により <InlineMath math="\dfrac{f(y) - f(x)}{y - x} = f'(c_1)" />、<InlineMath math="\dfrac{f(z) - f(y)}{z - y} = f'(c_2)" /> (<InlineMath math="c_1 < y < c_2" />) と書けて、<InlineMath math="f'(c_1) \le f'(c_2)" /> である。整理すると</p>
                <BlockMath math="f(y) \le \dfrac{z - y}{z - x}f(x) + \dfrac{y - x}{z - x}f(z)" />
                <p className="mt-2">となり、<InlineMath math="f" /> は凸である。</p>
                <p className="mt-2">逆に <InlineMath math="f" /> が凸であるとする。<InlineMath math="a < b" /> を <InlineMath math="I" /> の点とし、<InlineMath math="0 < h < b - a" /> をとる。傾きの不等式（Lemma 4.5-1）を <InlineMath math="a < a + h < b" /> と <InlineMath math="a < b - h < b" /> に適用すると、</p>
                <BlockMath math="\dfrac{f(a + h) - f(a)}{h} \le \dfrac{f(b) - f(a)}{b - a} \le \dfrac{f(b) - f(b - h)}{h}" />
                <p className="mt-2">が得られる。<InlineMath math="h \to +0" /> として <InlineMath math="f'(a) \le f'(b)" /> となり、<InlineMath math="f'" /> は単調増加である。したがって <InlineMath math="f'' = \lim \dfrac{f'(x + h) - f'(x)}{h} \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.2-3 を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-8 (凸性の判定)">
                <p><InlineMath math="f(x) = e^x" /> は <InlineMath math="f''(x) = e^x > 0" /> より凸である。<InlineMath math="f(x) = x^4" /> は <InlineMath math="f''(x) = 12x^2 \ge 0" /> より凸である。<InlineMath math="f(x) = \sin x" /> は <InlineMath math="[0, \pi]" /> 上で <InlineMath math="f''(x) = -\sin x \le 0" /> であり、<InlineMath math="-f" /> が凸となるので <InlineMath math="f" /> は凹である。</p>
            </ContentBox>

            <p>
                次節では、平均値定理を高階の微分へと拡張したテイラーの定理を扱います。
            </p>
            {/* まとめ */}
            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ロルの定理</strong>： <InlineMath math="f(a) = f(b)" /> ならば、間に <InlineMath math="f'(c) = 0" /> となる水平な接線を持つ点がある（最大値・最小値定理により証明）。</li>
                    <li><strong>ラグランジュの平均値定理</strong>：一般の割線の傾きと等しい接線の傾きをもつ点 <InlineMath math="c" /> の存在を保証する。ロルの定理に帰着させて証明される。</li>
                    <li><strong>コーシーの平均値定理</strong>：2つの関数（パラメータ表示された曲線）に対する一般化であり、ロピタルの定理の証明等に不可欠。</li>
                    <li>フェルマーの定理・ロルの定理から、平均値定理、導関数と単調性、ダルブーの定理、凸関数の2階導関数による特徴づけが導かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
