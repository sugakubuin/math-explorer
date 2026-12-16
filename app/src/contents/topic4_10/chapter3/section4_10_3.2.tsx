import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_4 } from '../figures/Figures';

export default function MorseLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">非退化臨界点の近くでは、関数は、ヘッシアン行列の符号だけで決まる標準形に書けます。これがモースの補題で、モース理論の出発点です。標準形が単純な2次式であるため、臨界点を通るレベル集合の形が、完全にわかります。本節では、この補題を証明し、モース指数の座標によらない意味づけを与えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モースの補題</h2>

            <p className="leading-relaxed">証明の準備として、原点で値が0の関数を、座標関数の線形結合に書く補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (アダマールの補題)">
                <p><InlineMath math="V \subset \mathbb{R}^n" /> を、原点に関して星状な開集合（<InlineMath math="x \in V" /> ならば、すべての <InlineMath math="t \in [0, 1]" /> について <InlineMath math="tx \in V" />）とし、<InlineMath math="f : V \to \mathbb{R}" /> を、<InlineMath math="f(0) = 0" /> を満たす滑らかな関数とする。このとき、<InlineMath math="V" /> 上の滑らかな関数 <InlineMath math="g_1, \dots, g_n" /> で、次を満たすものが存在する。</p>
                <BlockMath math="f(x) = \sum_{i=1}^n x_i\, g_i(x), \qquad g_i(0) = \frac{\partial f}{\partial x_i}(0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>微分積分学の基本定理より、次が成り立つ。</p>
                <BlockMath math="f(x) = \int_0^1 \frac{d}{dt} f(tx)\, dt = \sum_{i=1}^n x_i \int_0^1 \frac{\partial f}{\partial x_i}(tx)\, dt" />
                <p><InlineMath math="g_i(x) = \displaystyle\int_0^1 \frac{\partial f}{\partial x_i}(tx)\, dt" /> とおく。被積分関数は <InlineMath math="(t, x)" /> について滑らかなので、パラメータ付き積分の微分の公式により、<InlineMath math="g_i" /> は滑らかである。<InlineMath math="g_i(0) = \dfrac{\partial f}{\partial x_i}(0)" /> は、積分を直接計算すればわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アダマールの補題を、具体的な関数で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-1 (アダマールの補題の例)">
                <p><InlineMath math="f(x, y) = \sin x + xy" /> は <InlineMath math="f(0, 0) = 0" /> である。<InlineMath math="g_1 = \displaystyle\int_0^1 (\cos(tx) + ty)\, dt = \dfrac{\sin x}{x} + \dfrac{y}{2}" />（<InlineMath math="x = 0" /> では <InlineMath math="1 + y/2" />）、<InlineMath math="g_2 = \displaystyle\int_0^1 tx\, dt = \dfrac{x}{2}" /> とおくと、<InlineMath math="x g_1 + y g_2 = \sin x + \dfrac{xy}{2} + \dfrac{xy}{2} = f" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">この補題を2回使うと、臨界点での関数を、2次形式の形にできます。次の定理が、モースの補題です。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (モースの補題)">
                <p><InlineMath math="p" /> を、滑らかな関数 <InlineMath math="f : M \to \mathbb{R}" /> の、指数 <InlineMath math="\lambda" /> の非退化臨界点とする。このとき、<InlineMath math="p" /> のまわりの局所座標 <InlineMath math="(y_1, \dots, y_n)" /> で、<InlineMath math="y(p) = 0" /> かつ、<InlineMath math="p" /> の近傍で次が成り立つものが存在する。</p>
                <BlockMath math="f = f(p) - y_1^2 - \cdots - y_\lambda^2 + y_{\lambda+1}^2 + \cdots + y_n^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所座標をとり、<InlineMath math="p" /> を原点、<InlineMath math="f(p) = 0" /> としてよい。座標の定義域は、原点に関して星状としてよい。</p>
                <p>Lemma 3.2-1 を <InlineMath math="f" /> に適用する。<InlineMath math="p" /> は臨界点なので、<InlineMath math="g_j(0) = \partial f / \partial x_j (0) = 0" /> である。もう一度、Lemma 3.2-1 を <InlineMath math="g_j" /> に適用すると、<InlineMath math="\displaystyle g_j = \sum_i x_i h_{ij}" /> となり、次を得る。</p>
                <BlockMath math="f(x) = \sum_{i, j} x_i x_j\, h_{ij}(x)" />
                <p><InlineMath math="h_{ij}" /> を、<InlineMath math="(h_{ij} + h_{ji})/2" /> に置き換えて、<InlineMath math="h_{ij} = h_{ji}" /> としてよい。微分すると、<InlineMath math="h_{ij}(0) = \dfrac12 \dfrac{\partial^2 f}{\partial x_i \partial x_j}(0)" /> であり、行列 <InlineMath math="(h_{ij}(0))" /> は、非退化性により正則である。</p>
                <p>次の主張を、<InlineMath math="r = 0, 1, \dots, n" /> について帰納法で示す。原点の近傍の座標 <InlineMath math="(u_1, \dots, u_n)" /> で、次の形に書けるものが存在する。</p>
                <BlockMath math="f = \pm u_1^2 \pm \cdots \pm u_r^2 + \sum_{i, j > r} u_i u_j H_{ij}(u), \qquad H_{ij} = H_{ji}" />
                <p><InlineMath math="r = 0" /> は上で示した。<InlineMath math="r - 1" /> で成り立つとする。座標の1次変換で、<InlineMath math="H_{rr}(0) \ne 0" /> としてよい（行列 <InlineMath math="(H_{ij}(0))_{i, j \ge r}" /> は、Lemma 3.1-1 により、<InlineMath math="f" /> のヘッシアン行列から、座標変換と部分行列への制限で得られる。2次形式 <InlineMath math="\displaystyle \sum_{i,j \ge r} H_{ij}(0) u_i u_j" /> は非退化なので、ゼロでない対角成分をもつ基底が選べる）。<InlineMath math="g = \sqrt{|H_{rr}|}" /> は、原点の近傍で滑らかで正である。新しい座標 <InlineMath math="v" /> を、次で定める。</p>
                <BlockMath math="\begin{aligned} v_r &= g(u) \left( u_r + \sum_{i > r} u_i \frac{H_{ir}(u)}{H_{rr}(u)} \right), \\ v_i &= u_i \quad (i \ne r) \end{aligned}" />
                <p>原点でのヤコビ行列は、<InlineMath math="v_r" /> の <InlineMath math="u_r" /> による偏微分が <InlineMath math="g(0) \ne 0" /> の三角行列で、正則である。逆関数定理より、<InlineMath math="v" /> は原点の近傍の座標である。平方完成により、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \pm v_r^2 &= \pm g^2 \left( u_r + \sum_{i > r} u_i \frac{H_{ir}}{H_{rr}} \right)^2 \\ &= H_{rr} u_r^2 + 2 \sum_{i > r} u_i u_r H_{ir} \\ &\quad + \sum_{i, j > r} u_i u_j \frac{H_{ir} H_{jr}}{H_{rr}} \end{aligned}" />
                <p>ここで符号は <InlineMath math="\pm = \mathrm{sgn}\, H_{rr}" /> である。したがって、<InlineMath math="r" /> に関する項 <InlineMath math="\displaystyle \sum_{i, j \ge r} u_i u_j H_{ij}" /> は、<InlineMath math="\displaystyle \pm v_r^2 + \sum_{i, j > r} v_i v_j H'_{ij}(v)" /> の形に書ける（<InlineMath math="H'_{ij}" /> は <InlineMath math="H_{ij} - H_{ir} H_{jr}/H_{rr}" /> を <InlineMath math="v" /> の関数として表したもの）。これで <InlineMath math="r" /> の場合が示された。</p>
                <p><InlineMath math="r = n" /> で、座標 <InlineMath math="u" /> に関して <InlineMath math="\displaystyle f = \sum_i \pm u_i^2" /> となる。負の符号の個数は、ヘッシアン行列の負の固有値の個数、すなわち指数 <InlineMath math="\lambda" /> に等しい（シルベスターの慣性法則と、Lemma 3.1-1）。座標の順序を入れ替えて、負の項を先頭に並べればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">標準形の具体例を、いくつか確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (積 xy のモース座標)">
                <p><InlineMath math="f(x, y) = xy" /> は、原点が非退化臨界点で、ヘッシアン行列は <InlineMath math="\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />（固有値 <InlineMath math="\pm 1" />）なので、指数は <InlineMath math="1" /> である。<InlineMath math="y_1 = (x - y)/\sqrt{2}" />、<InlineMath math="y_2 = (x + y)/\sqrt{2}" /> とおくと、<InlineMath math="f = (y_2^2 - y_1^2)/2" /> となる。さらに、<InlineMath math="y_i" /> を <InlineMath math="\sqrt{2}" /> で割ると、<InlineMath math="f = - y_1^2 + y_2^2" /> の標準形になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-3 (球面の高さ関数のモース座標)">
                <p>Example 3.1-1 の <InlineMath math="f(x) = x_{n+1}" /> の北極のまわりで、<InlineMath math="y_i = x_i \cdot \left( \dfrac{1 - \sqrt{1 - |x|^2}}{|x|^2/2} \right)^{1/2}" /> とおくと、<InlineMath math="y_i" /> は、<InlineMath math="x_i" /> に原点で値 <InlineMath math="1" /> の滑らかな関数を掛けたもので、座標になる。このとき、<InlineMath math="|y|^2 = 2(1 - \sqrt{1 - |x|^2}) = 2(1 - f)" /> なので、<InlineMath math="f = 1 - \dfrac12 |y|^2" /> である。<InlineMath math="y" /> を <InlineMath math="\sqrt{2}" /> で割って、<InlineMath math="f = 1 - y_1^2 - \cdots - y_n^2" /> の標準形を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モース指数の意味</h2>

            <p className="leading-relaxed">モースの補題により、モース指数が、座標によらない意味をもつことがわかります。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (モース指数の特徴づけ)">
                <p><InlineMath math="p" /> を、<InlineMath math="f" /> の非退化臨界点とする。<InlineMath math="p" /> でのヘッシアンが定める2次形式 <InlineMath math="v \mapsto v^{\top} H v" />（<InlineMath math="v \in T_pM" />）が、負定値になる部分空間の最大の次元は、モース指数 <InlineMath math="\lambda" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モース座標で、ヘッシアンの2次形式は <InlineMath math="\displaystyle v \mapsto 2 \sum_i \epsilon_i v_i^2" />（<InlineMath math="\epsilon_i = \pm 1" />、負の符号が <InlineMath math="\lambda" /> 個）である。<InlineMath math="v_{\lambda+1} = \cdots = v_n = 0" /> の部分空間は <InlineMath math="\lambda" /> 次元で負定値である。<InlineMath math="\lambda" /> より大きい次元の部分空間 <InlineMath math="L" /> は、<InlineMath math="n - \lambda" /> 次元の部分空間 <InlineMath math="\{v_1 = \cdots = v_\lambda = 0\}" /> と、次元の計算から非零のベクトルで交わり、そのベクトルでは2次形式が正である。したがって <InlineMath math="L" /> は負定値でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">モース指数を、トーラスの高さ関数で確かめます。</p>

            <ContentBox type="example" title="Example 3.2-4 (トーラスの高さ関数)">
                <p>トーラスを、<InlineMath math="\mathbb{R}^3" /> 内で、<InlineMath math="z" /> 軸を軸として立てて置き、<InlineMath math="f = z" /> とする。最下点では、どの方向に動いても <InlineMath math="f" /> が増えるので指数 <InlineMath math="0" /> である。内側の穴の下側の点は、トーラスの断面の円に沿う方向では <InlineMath math="f" /> が減り、主円に沿う方向では増えるので、指数 <InlineMath math="1" /> である（上側の点も同様）。最上点では、どの方向でも <InlineMath math="f" /> が減り、指数 <InlineMath math="2" /> である。これで、指数 <InlineMath math="0, 1, 1, 2" /> の4つの臨界点を得る。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>トーラスの高さ関数の臨界点。</>}>
                <Fig3_2_4 />
            </Figure>

            <p className="leading-relaxed">最後に、モースの補題の意味を確認します。</p>

            <ContentBox type="remark" title="モースの補題の意味">
                <p>モースの補題は、非退化臨界点の近くで、関数を、<InlineMath math="n" /> 次元座標の2次式という最も簡単な形にします。関数の高階微分の情報は、すべて座標の取り替えに吸収され、残るのは、指数という1つの整数だけです。これは、同じ性質をもつ関数の局所的な形が、すべて同値であることを意味します。次節では、この標準形をもとに、レベル集合 <InlineMath math="f^{-1}(c)" /> が臨界値を越えるときの変化を調べ、多様体を「ハンドル」に分解します。なお、退化臨界点では、このような標準形は一般に存在せず、分類は、特異点理論という別の分野になります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>アダマールの補題：<InlineMath math="f(0) = 0" /> の関数は、<InlineMath math="f = \sum x_i g_i" /> と書ける。2回使うと、臨界点で <InlineMath math="f = \sum x_i x_j h_{ij}" /> となる。</li>
                    <li>モースの補題：指数 <InlineMath math="\lambda" /> の非退化臨界点の近くで、<InlineMath math="f = f(p) - y_1^2 - \cdots - y_\lambda^2 + y_{\lambda+1}^2 + \cdots + y_n^2" /> となる局所座標がある。</li>
                    <li>モース指数は、<InlineMath math="f" /> が減少する方向の、最大の部分空間の次元である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
