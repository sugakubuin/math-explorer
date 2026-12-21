import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function ComputerAlgebraSystemsInPractice() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまで学んだアルゴリズムは、計算機代数システム（Mathematica、Maple、SageMath、SymPy など）の中で、実際に動いています。しかし、理論上のアルゴリズムを、そのまま計算機に載せると、現実的な時間では終わらないことがあります。多項式を計算機の中でどのように表すか、どのように速く掛けるか、途中の式がどれだけ膨らむかが、実用上の大きな問題になります。</p>

            <p className="leading-relaxed">この節では、まず、多項式の表現と、中間式の膨張を調べます。次に、掛け算を高速にするカラツバ法を、証明つきで示します。最後に、ロボット工学と暗号への応用例で、グレブナー基底が実際の問題に使われる様子を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">式の表現と計算量</h2>

            <p className="leading-relaxed">多項式を、計算機の記憶の中で表す方法は、主に 3 つあります。どれが適切かは、多項式の形によります。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (多項式の表現)">
                <p>多項式 <InlineMath math="f" /> の表現には、次の 3 つがある。</p>
                <p>(1) <b>密な表現（dense representation）</b>：次数 <InlineMath math="d" /> までのすべての係数を、配列として並べる。</p>
                <p className="mt-2">(2) <b>疎な表現（sparse representation）</b>：係数が 0 でない項だけを、（指数、係数）の組のリストとして持つ。</p>
                <p className="mt-2">(3) <b>再帰的な表現（recursive representation）</b>：<InlineMath math="x_n" /> の多項式として、各係数を、残りの変数の多項式として、再帰的に表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (密な表現と疎な表現)">
                <p><InlineMath math="x^{100} + 1" /> は、密な表現では、次数 0 から 100 までの 101 個の係数（99 個の 0 を含む）が必要である。疎な表現では、<InlineMath math="(100, 1)" /> と <InlineMath math="(0, 1)" /> の 2 項で済む。</p>
            </ContentBox>

            <p className="leading-relaxed">多変数の多項式では、可能な単項式の個数が、変数の個数に対して、急速に増えます。その個数を、数えておきます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (単項式の個数)">
                <p><InlineMath math="n" /> 変数で、次数が <InlineMath math="d" /> 以下の単項式の個数は、次のとおりである。</p>
                <BlockMath math="\binom{d + n}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単項式 <InlineMath math="x_1^{\alpha_1} \cdots x_n^{\alpha_n}" /> の次数が <InlineMath math="d" /> 以下であることは、新しい変数 <InlineMath math="\alpha_0 = d - \sum \alpha_i \ge 0" /> を加えて、<InlineMath math="\alpha_0 + \alpha_1 + \cdots + \alpha_n = d" /> を満たす 0 以上の整数の組 <InlineMath math="(\alpha_0, \ldots, \alpha_n)" /> と、1 対 1 に対応する。その個数は、<InlineMath math="d" /> 個の玉を <InlineMath math="n + 1" /> 個の箱に分ける方法の数 <InlineMath math="\binom{d + n}{n}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば <InlineMath math="n = 10" /> 変数で次数 <InlineMath math="d = 10" /> 以下の密な多項式は、<InlineMath math="\binom{20}{10} = 184756" /> 個の係数を持ちます。もう 1 つの問題は、途中の式が、最終結果よりも、ずっと大きくなることです。ユークリッドの互除法を、有理数係数の多項式に適用すると、その様子がわかります。</p>

            <ContentBox type="example" title="Example 6.4-2 (剰余列の係数の膨張)">
                <p><InlineMath math="f = x^8 + x^6 - 3x^4 - 3x^3 + 8x^2 + 2x - 5" />、<InlineMath math="g = 3x^6 + 5x^4 - 4x^2 - 9x + 21" /> に、ユークリッドの互除法を適用する。剰余を順に <InlineMath math="\rho_1 = f \bmod g" />、<InlineMath math="\rho_2 = g \bmod \rho_1" />、…と求めると、次のようになる。</p>
                <BlockMath math="\begin{aligned} \rho_1 &= -\tfrac{5}{9} x^4 + \tfrac{1}{9} x^2 - \tfrac{1}{3} \\ \rho_2 &= -\tfrac{117}{25} x^2 - 9x + \tfrac{441}{25} \\ \rho_3 &= \tfrac{233150}{19773} x - \tfrac{102500}{6591} \\ \rho_4 &= -\tfrac{1288744821}{543589225} \end{aligned}" />
                <p><InlineMath math="\rho_4" /> は 0 でない定数なので、<InlineMath math="\gcd(f, g) = 1" /> である。入力の係数は、高々 2 桁なのに、途中の分数の分子と分母は、10 桁近くに達する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高速な乗算</h2>

            <p className="leading-relaxed">次数が <InlineMath math="n" /> 未満の 2 つの多項式を、学校で習うとおりに掛けると、係数の乗算が <InlineMath math="n^2" /> 回必要です。カラツバ法は、多項式を半分に分けて、乗算を 4 回から 3 回に減らします。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (カラツバ法)">
                <p>次数が <InlineMath math="n" /> 未満（<InlineMath math="n = 2^k" />）の 2 つの多項式の積は、<InlineMath math="O(n^{\log_2 3})" /> 回の係数の乗算で計算できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = n/2" /> とし、<InlineMath math="f = f_0 + f_1 x^m" />、<InlineMath math="g = g_0 + g_1 x^m" />（<InlineMath math="f_i, g_i" /> は次数 <InlineMath math="m" /> 未満）と書く。展開すると、次のようになる。</p>
                <BlockMath math="fg = f_0 g_0 + (f_0 g_1 + f_1 g_0) x^m + f_1 g_1 x^{2m}" />
                <p className="mt-2">ここで、中央の係数は、次の恒等式で、3 つの積 <InlineMath math="f_0 g_0" />、<InlineMath math="f_1 g_1" />、<InlineMath math="(f_0 + f_1)(g_0 + g_1)" /> から作れる。</p>
                <BlockMath math="f_0 g_1 + f_1 g_0 = (f_0 + f_1)(g_0 + g_1) - f_0 g_0 - f_1 g_1" />
                <p className="mt-2">したがって、次数 <InlineMath math="n" /> 未満の積を、次数 <InlineMath math="n/2" /> 未満の積 3 回と、<InlineMath math="O(n)" /> 回の加減算で計算できる。乗算の回数を <InlineMath math="M(n)" /> とすると、<InlineMath math="M(n) = 3 M(n/2)" />、<InlineMath math="M(1) = 1" /> で、<InlineMath math="M(2^k) = 3^k = n^{\log_2 3}" /> である。加減算の回数 <InlineMath math="S(n)" /> は、<InlineMath math="S(n) \le 3 S(n/2) + c n" /> で、これを解くと <InlineMath math="O(n^{\log_2 3})" /> である。<InlineMath math="\log_2 3 \approx 1.585" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 次式の積で、カラツバ法の 3 回の乗算を、実際に確かめます。</p>

            <ContentBox type="example" title="Example 6.4-3 (カラツバ法の例)">
                <p><InlineMath math="(1 + 2x)(3 + 4x)" /> を、<InlineMath math="f_0 = 1, f_1 = 2, g_0 = 3, g_1 = 4" /> として計算する（<InlineMath math="m = 1" />）。3 つの積は、<InlineMath math="f_0 g_0 = 3" />、<InlineMath math="f_1 g_1 = 8" />、<InlineMath math="(f_0 + f_1)(g_0 + g_1) = 3 \cdot 7 = 21" /> である。中央の係数は <InlineMath math="21 - 3 - 8 = 10" /> で、積は次のようになる。</p>
                <BlockMath math="(1 + 2x)(3 + 4x) = 3 + 10x + 8x^2" />
                <p>実際、通常の展開で <InlineMath math="1 \cdot 3 + (1 \cdot 4 + 2 \cdot 3) x + 2 \cdot 4\, x^2 = 3 + 10x + 8x^2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">グレブナー基底の応用の 1 つが、ロボットの逆運動学です。腕の関節の角度から、先端の位置を求めるのは簡単ですが、逆に、先端を所定の位置に置く関節の角度を求める問題は、三角関数を含む連立方程式になります。三角関数を、<InlineMath math="\cos" /> と <InlineMath math="\sin" /> に対応する変数 <InlineMath math="c, s" /> で置き換え、<InlineMath math="c^2 + s^2 = 1" /> を加えると、多項式の連立方程式になります。</p>

            <ContentBox type="example" title="Example 6.4-4 (2 リンクのロボットアーム)">
                <p>腕の長さが、どちらも 1 の 2 リンクのロボットアームで、関節の角度を <InlineMath math="\theta_1, \theta_2" /> とする。先端の位置は、<InlineMath math="(\cos\theta_1 + \cos(\theta_1 + \theta_2),\ \sin\theta_1 + \sin(\theta_1 + \theta_2))" /> である。<InlineMath math="c_i = \cos\theta_i" />、<InlineMath math="s_i = \sin\theta_i" /> とおき、加法定理を使うと、先端が <InlineMath math="(1, 1)" /> に届く条件は、次の 4 式である。</p>
                <BlockMath math="\begin{aligned} c_1^2 + s_1^2 - 1 &= 0, \qquad c_2^2 + s_2^2 - 1 = 0 \\ c_1 + c_1 c_2 - s_1 s_2 - 1 &= 0 \\ s_1 + s_1 c_2 + c_1 s_2 - 1 &= 0 \end{aligned}" />
                <p>辞書式順序 <InlineMath math="c_1 > s_1 > c_2 > s_2" /> のグレブナー基底は、次のようになる。</p>
                <BlockMath math="2 c_1 - s_2 - 1,\quad 2 s_1 + s_2 - 1,\quad c_2,\quad s_2^2 - 1" />
                <p><InlineMath math="c_2 = 0" />、<InlineMath math="s_2 = \pm 1" /> で、<InlineMath math="s_2 = 1" /> なら <InlineMath math="c_1 = 1, s_1 = 0" />（<InlineMath math="\theta_1 = 0,\ \theta_2 = \pi/2" />）、<InlineMath math="s_2 = -1" /> なら <InlineMath math="c_1 = 0, s_1 = 1" />（<InlineMath math="\theta_1 = \pi/2,\ \theta_2 = -\pi/2" />）である。解は 2 通りで、腕の「肘」が上向きと下向きの 2 つの姿勢に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">この 2 つの姿勢を、図で確かめます。</p>

            <Figure label="Figure 6.4-1" caption={<>長さ 1 の 2 リンクのアームで、先端を <InlineMath math="(1, 1)" /> に置く 2 つの姿勢。<InlineMath math="(\theta_1, \theta_2) = (0, \pi/2)" /> と <InlineMath math="(\pi/2, -\pi/2)" /> で、肘はそれぞれ <InlineMath math="(1, 0)" /> と <InlineMath math="(0, 1)" /> にある（Example 6.4-4）。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">もう 1 つの応用は、有限体上の方程式を、解く問題です。有限体 <InlineMath math="\mathbb{F}_2" /> では、変数が 0 か 1 の値しか取らないことを、方程式として加えられます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (有限体上の方程式と体の方程式)">
                <p><InlineMath math="f_1, \ldots, f_r \in \mathbb{F}_2[a_1, \ldots, a_n]" /> に、各変数について <InlineMath math="a_i^2 + a_i" /> を加えたイデアルの、<InlineMath math="\mathbb{F}_2" /> を含む任意の体での零点は、すべて <InlineMath math="\{0, 1\}^n" /> に含まれ、<InlineMath math="f_1 = \cdots = f_r = 0" /> の <InlineMath math="\mathbb{F}_2" /> での解と一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>体の元 <InlineMath math="a" /> が <InlineMath math="a^2 + a = a(a + 1) = 0" /> を満たすなら、体は整域なので <InlineMath math="a = 0" /> または <InlineMath math="a = -1 = 1" />（標数 2）である。したがって、零点の各座標は <InlineMath math="0" /> か <InlineMath math="1" /> で、零点は <InlineMath math="\mathbb{F}_2" /> の元の組である。それらが <InlineMath math="f_i" /> の零点であることは、<InlineMath math="\mathbb{F}_2" /> での解であることを意味する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質を使って、小さな連立方程式を、グレブナー基底で解きます。</p>

            <ContentBox type="example" title="Example 6.4-5 (F_2 上の二次方程式の系)">
                <p><InlineMath math="\mathbb{F}_2" /> 上の 3 変数 <InlineMath math="a_1, a_2, a_3" /> の、次の 5 つの方程式を考える。</p>
                <BlockMath math="\begin{aligned} a_1 a_2 + a_3 + 1 &= 0 \\ a_1 + a_2 a_3 + 1 &= 0 \\ a_1 a_3 + a_2 + 1 &= 0 \\ a_1 + a_2 + a_3 &= 0 \\ a_1 a_2 + a_1 + a_2 a_3 + 1 &= 0 \end{aligned}" />
                <p>体の方程式 <InlineMath math="a_i^2 + a_i = 0" /> を加えて、辞書式順序 <InlineMath math="a_1 > a_2 > a_3" /> のグレブナー基底を求めると、次の 3 元になる。</p>
                <BlockMath math="a_1 + a_2 + 1,\quad a_2^2 + a_2,\quad a_3 + 1" />
                <p><InlineMath math="a_3 = 1" />、<InlineMath math="a_2 \in \{0, 1\}" />、<InlineMath math="a_1 = a_2 + 1" /> なので、解は <InlineMath math="(a_1, a_2, a_3) = (1, 0, 1)" /> と <InlineMath math="(0, 1, 1)" /> である。たとえば <InlineMath math="(1, 0, 1)" /> では、5 つの式の左辺は、順に <InlineMath math="0 + 1 + 1" />、<InlineMath math="1 + 0 + 1" />、<InlineMath math="1 + 0 + 1" />、<InlineMath math="1 + 0 + 1" />、<InlineMath math="0 + 1 + 0 + 1" /> で、すべて <InlineMath math="\mathbb{F}_2" /> で 0 である。</p>
            </ContentBox>

            <p className="leading-relaxed">この応用に関連する、暗号の話題を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (多変数二次方程式系と暗号)">
                <p>有限体上の多変数二次方程式系（MQ 問題）を解くことは、一般には困難な問題と考えられており、これを安全性の根拠にする暗号（多変数公開鍵暗号）があります。しかし、グレブナー基底の計算（F4、F5 などの高速なアルゴリズム）で、特別な構造を持つ方程式系が解読された例もあります。したがって、グレブナー基底は、暗号の安全性を評価する、攻撃の道具としても使われます。計算機代数システムは、これらのアルゴリズムの実装を、一部に含んでいます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式の表現には、密、疎、再帰的の 3 つがあり、<InlineMath math="n" /> 変数の次数 <InlineMath math="d" /> 以下の単項式は <InlineMath math="\binom{d+n}{n}" /> 個ある。</li>
                    <li>ユークリッドの互除法の途中の式は、係数が膨張する。</li>
                    <li>カラツバ法は、乗算を 3 回に減らし、<InlineMath math="O(n^{\log_2 3})" /> 回で多項式を掛ける。</li>
                    <li>グレブナー基底は、ロボットの逆運動学や、有限体上の方程式系の解法に使える。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
