import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigLevyArea } from '../figures/Figures';

export default function RoughPathTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">特異な方程式を扱う第 1 の道具が、リオンズの粗路解析です。この理論は、もともと確率微分方程式 <InlineMath math="dY = f(Y)\,dX" /> の、<InlineMath math="X" /> が、ブラウン運動のように、有界変動でない粗い経路のときの解の意味づけとして生まれました。経路 <InlineMath math="X" /> に、「反復積分」<InlineMath math="\int X\otimes dX" /> のデータを追加して、解を、データから連続に決まるようにします。</p>

            <p className="leading-relaxed">この節では、粗路の定義と、積分を構成する縫い合わせの補題、制御された経路に対する粗路積分、伊藤積分との対比を、主張と構成の骨子で述べます。後の節で扱う、偏微分方程式の理論は、この考え方を、空間方向に拡張したものです。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">粗路</h2>

            <ContentBox type="definition" title="Definition 5.2-1 (粗路)">
                <p><InlineMath math="\alpha \in (1/3, 1/2]" /> とする。<InlineMath math="\mathbb{R}^d" /> 値の経路 <InlineMath math="X : [0, T] \to \mathbb{R}^d" /> と、<InlineMath math="\mathbb{X} : \{(s, t) : 0 \le s \le t \le T\} \to \mathbb{R}^d \otimes \mathbb{R}^d" /> の組 <InlineMath math="(X, \mathbb{X})" /> が、次を満たすとき、<b><InlineMath math="\alpha" /> 次の粗路（rough path）</b>という。ここで、<InlineMath math="X_{s,t} = X_t - X_s" /> とおく。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\alpha" /> 次のヘルダー連続性: <InlineMath math="|X_{s,t}| \le C|t - s|^\alpha" />、<InlineMath math="|\mathbb{X}_{s,t}| \le C|t - s|^{2\alpha}" />。</li>
                    <li>シャスルの関係式: すべての <InlineMath math="s \le u \le t" /> について、<InlineMath math="\mathbb{X}_{s,t} = \mathbb{X}_{s,u} + \mathbb{X}_{u,t} + X_{s,u} \otimes X_{u,t}" />。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (滑らかな経路の持ち上げ)">
                <p><InlineMath math="X" /> が <InlineMath math="C^1" /> 級のとき、<InlineMath math="\displaystyle \mathbb{X}_{s,t} = \displaystyle\int_s^tX_{s,r} \otimes dX_r" />（通常の反復積分）とおくと、<InlineMath math="(X, \mathbb{X})" /> は粗路である。<InlineMath math="d = 1" /> では、<InlineMath math="\displaystyle \mathbb{X}_{s,t} = \displaystyle\int_s^t(X_r - X_s)\,dX_r = \dfrac{1}{2}X_{s,t}^2" /> である。シャスルの関係式は、<InlineMath math="\dfrac{1}{2}X_{s,t}^2 = \dfrac{1}{2}X_{s,u}^2 + \dfrac{1}{2}X_{u,t}^2 + X_{s,u}X_{u,t}" /> で、<InlineMath math="(a + b)^2/2 = a^2/2 + b^2/2 + ab" /> という恒等式である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (正方形の経路とレヴィの面積)">
                <p><InlineMath math="\mathbb{R}^2" /> の単位正方形の周 <InlineMath math="(0, 0) \to (1, 0) \to (1, 1) \to (0, 1) \to (0, 0)" /> を考える。<InlineMath math="\mathbb{X}^{12}_{0,1} = \displaystyle\int X^1\,dX^2" /> は、右の辺（<InlineMath math="X^1 = 1" />、<InlineMath math="X^2" /> が <InlineMath math="0" /> から <InlineMath math="1" />）だけが寄与して <InlineMath math="1" />。<InlineMath math="\mathbb{X}^{21}_{0,1} = \displaystyle\int X^2\,dX^1" /> は、上の辺（<InlineMath math="X^2 = 1" />、<InlineMath math="X^1" /> が <InlineMath math="1" /> から <InlineMath math="0" />）だけが寄与して <InlineMath math="-1" /> である。終点が始点に戻るので <InlineMath math="X_{0,1} = 0" /> で、対称部分 <InlineMath math="\frac{1}{2}(\mathbb{X}^{12} + \mathbb{X}^{21}) = 0 = \frac{1}{2}X^1_{0,1}X^2_{0,1}" /> となる。反対称部分 <InlineMath math="\dfrac{1}{2}(\mathbb{X}^{12} - \mathbb{X}^{21}) = 1" /> は、囲まれた面積で、<b>レヴィの面積（Lévy area）</b>という。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>Example 5.2-2 の単位正方形の経路。反時計回りに一周する。右の辺が <InlineMath math="\mathbb{X}^{12}" /> に <InlineMath math="+1" />、上の辺が <InlineMath math="\mathbb{X}^{21}" /> に <InlineMath math="-1" /> を寄与し、レヴィの面積は <InlineMath math="\frac{1}{2}(1 - (-1)) = 1" />（囲まれた面積）である。</>}>
                <FigLevyArea />
            </Figure>

            <p className="leading-relaxed">粗路の本質は、2 次の項 <InlineMath math="\mathbb{X}" /> が、<InlineMath math="X" /> から一意には決まらないことです。ブラウン運動では、<InlineMath math="\mathbb{X}" /> の選び方が、複数あります。</p>

            <ContentBox type="example" title="Example 5.2-3 (ブラウン運動の持ち上げ)">
                <p><InlineMath math="B" /> を 1 次元ブラウン運動とする。伊藤の積分による持ち上げは <InlineMath math="\displaystyle \mathbb{B}^{\text{Itô}}_{s,t} = \displaystyle\int_s^tB_{s,r}\,dB_r = \dfrac{1}{2}\bigl(B_{s,t}^2 - (t - s)\bigr)" /> で、ストラトノビッチの積分による持ち上げは <InlineMath math="\mathbb{B}^{\text{Strat}}_{s,t} = \dfrac{1}{2}B_{s,t}^2" /> である。<InlineMath math="(s, t) = (0, 1)" /> で期待値をとると、前者は <InlineMath math="E[\mathbb{B}^{\text{Itô}}_{0,1}] = \dfrac{1}{2}(1 - 1) = 0" />、後者は <InlineMath math="E[\mathbb{B}^{\text{Strat}}_{0,1}] = \dfrac{1}{2}" /> である。両者は、どちらも <InlineMath math="\alpha < 1/2" /> について <InlineMath math="\alpha" /> 次の粗路で、<InlineMath math="\mathbb{B}^{\text{Strat}} - \mathbb{B}^{\text{Itô}} = \dfrac{t - s}{2}" /> だけ異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの例を一般化するために、「シグネチャ」を定義します。</p>

            <ContentBox type="definition" title="Definition 5.2-2 (シグネチャ)">
                <p>経路 <InlineMath math="X" /> の<b>シグネチャ（signature）</b>とは、すべての次数の反復積分の列 <InlineMath math="\displaystyle S(X)_{s,t} = \Bigl(1,\ X_{s,t},\ \mathbb{X}_{s,t},\ \displaystyle\int_{s < r_1 < r_2 < r_3 < t}dX_{r_1} \otimes dX_{r_2} \otimes dX_{r_3},\ \ldots\Bigr)" /> である。<InlineMath math="n" /> 番目は、<InlineMath math="\mathbb{R}^d" /> の <InlineMath math="n" /> 重テンソル積の元である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-4 (直線の経路のシグネチャ)">
                <p><InlineMath math="X_t = vt" />（<InlineMath math="v \in \mathbb{R}^d" /> は定ベクトル）のとき、<InlineMath math="n" /> 番目の反復積分は <InlineMath math="\dfrac{(t - s)^n}{n!}v^{\otimes n}" /> で、シグネチャは、テンソル代数の指数関数 <InlineMath math="\displaystyle \exp_\otimes(X_{s,t}) = \displaystyle\sum_{n \ge 0}\frac{X_{s,t}^{\otimes n}}{n!}" /> である。<InlineMath math="d = 1" />、<InlineMath math="v = 1" />、<InlineMath math="t - s = 2" /> のとき、2 次の項は <InlineMath math="\dfrac{2^2}{2!} = 2" />、3 次の項は <InlineMath math="\dfrac{2^3}{3!} = \dfrac{4}{3}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">粗路から、より高次の項を、一意に構成する定理があります。</p>

            <p className="leading-relaxed">リオンズの拡張定理は、有限の次数までの反復積分の情報から、より高い次数の反復積分を、ただ 1 通りに復元できることを述べます。粗路の理論で、2 次の反復積分だけを与えれば十分であることの理由は、この定理にあります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (リオンズの拡張定理)">
                <p><InlineMath math="\alpha \in (0, 1]" /> とし、<InlineMath math="N = \lfloor 1/\alpha \rfloor" /> とする。<InlineMath math="N" /> 次までの、乗法的な（シャスルの関係式を満たす）、<InlineMath math="n" /> 次が <InlineMath math="|t - s|^{n\alpha}" /> で抑えられる列 <InlineMath math="(X^{(1)}, \ldots, X^{(N)})" /> に対して、すべての <InlineMath math="n > N" /> の項の、乗法的な拡張 <InlineMath math="(X^{(n)})_{n > N}" /> が、一意に存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。<InlineMath math="n = N + 1" /> の項は、<InlineMath math="|t - s|^{(N+1)\alpha}" />（指数 <InlineMath math="> 1" />）の評価をもつので、次の縫い合わせの補題を使い、小区間の近似の和の極限として、一意に決まる。以下、同様に帰納する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縫い合わせの補題</h2>

            <p className="leading-relaxed">粗路の積分は、すべて、次の補題で構成します。</p>

            <p className="leading-relaxed">縫い合わせの補題は、微小な区間ごとの近似値（芽）を足し合わせて、加法的な量を作る方法です。ブラウン運動による積分のように、通常の意味でリーマン和の収束が成り立たない場面でも、積分の定義の土台になります。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (縫い合わせの補題)">
                <p><InlineMath math="\Xi : \{(s, t) : s \le t\} \to \mathbb{R}" /> が、<InlineMath math="\gamma > 1" /> と <InlineMath math="C > 0" /> について、次を満たすとする。ここで、<InlineMath math="\delta\Xi_{s,u,t} = \Xi_{s,t} - \Xi_{s,u} - \Xi_{u,t}" /> とおく。</p>
                <BlockMath math="|\delta\Xi_{s,u,t}| \le C|t - s|^\gamma" />
                <p>このとき、<InlineMath math="\Xi" /> との差が <InlineMath math="|t - s|^\gamma" /> で抑えられる加法的な関数 <InlineMath math="I_{s,t} = I_t - I_s" /> が、一意に存在する。すなわち、<InlineMath math="|I_{s,t} - \Xi_{s,t}| \le C'|t - s|^\gamma" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>区間 <InlineMath math="[s, t]" /> を <InlineMath math="2^n" /> 等分し、各小区間の <InlineMath math="\Xi" /> の和 <InlineMath math="\Xi^{(n)}_{s,t}" /> を作る。<InlineMath math="n \to n + 1" /> で、各小区間を 2 等分すると、差は、<InlineMath math="\delta\Xi" /> の和になり、各項は <InlineMath math="C(2^{-n}(t - s))^\gamma" /> 以下で、<InlineMath math="2^n" /> 個あるので、<InlineMath math="|\Xi^{(n+1)}_{s,t} - \Xi^{(n)}_{s,t}| \le C(t - s)^\gamma2^{-n(\gamma - 1)}" /> となる。<InlineMath math="\gamma > 1" /> なので、これは <InlineMath math="n" /> について総和可能で、<InlineMath math="\Xi^{(n)}_{s,t}" /> は極限 <InlineMath math="I_{s,t}" /> に収束し、<InlineMath math="|I_{s,t} - \Xi_{s,t}| \le C'(t - s)^\gamma" /> である。加法性は、分割の細分に関する極限の一意性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">数値や具体的な設定を入れて、Lemma 5.2-1 の結論を確かめてみましょう。次の例（縫い合わせによるリーマン積分）です。</p>

            <ContentBox type="example" title="Example 5.2-5 (縫い合わせによるリーマン積分)">
                <p><InlineMath math="\Xi_{s,t} = f(s)(t - s)" />（<InlineMath math="f" /> はリプシッツ連続）とおくと、<InlineMath math="\delta\Xi_{s,u,t} = (f(s) - f(u))(t - u)" /> で、<InlineMath math="|\delta\Xi| \le \mathrm{Lip}(f)|u - s||t - u| \le \mathrm{Lip}(f)|t - s|^2" /> となり、<InlineMath math="\gamma = 2 > 1" /> である。縫い合わせると <InlineMath math="\displaystyle I_{s,t} = \displaystyle\int_s^tf(r)\,dr" /> で、<InlineMath math="f(r) = r" />、<InlineMath math="[s, t] = [0, 1]" /> のとき <InlineMath math="I_{0,1} = \dfrac{1}{2}" /> である。リーマン和 <InlineMath math="\displaystyle \Xi^{(n)}_{0,1} = \displaystyle\sum_{j=0}^{2^n - 1}\dfrac{j}{2^n}\cdot2^{-n}" /> は、<InlineMath math="n = 1, 2, 3" /> のとき <InlineMath math="0.25,\ 0.375,\ 0.4375" /> で、<InlineMath math="\dfrac{1}{2}" /> に収束する。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">制御された経路と粗路積分</h2>

            <ContentBox type="definition" title="Definition 5.2-3 (制御された経路)">
                <p>粗路 <InlineMath math="(X, \mathbb{X})" /> について、<InlineMath math="\mathbb{R}^m" /> 値の経路 <InlineMath math="Y" /> が、<b><InlineMath math="X" /> に制御されている</b>とは、<InlineMath math="\mathbb{R}^{m \times d}" /> 値の経路 <InlineMath math="Y'" />（<b>グビネッリ微分</b>、Gubinelli derivative）が存在して、剰余項 <InlineMath math="R^Y_{s,t} = Y_{s,t} - Y'_sX_{s,t}" /> が <InlineMath math="|R^Y_{s,t}| \le C|t - s|^{2\alpha}" /> を満たし、<InlineMath math="Y'" /> が <InlineMath math="\alpha" /> 次ヘルダー連続であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-6 (制御された経路の例)">
                <p><InlineMath math="f" /> が <InlineMath math="C^2" /> 級で、<InlineMath math="Y = f(X)" /> のとき、テイラー展開から、<InlineMath math="Y' = f'(X)" /> とおけば、<InlineMath math="R^Y_{s,t} = f(X_t) - f(X_s) - f'(X_s)X_{s,t} = O(|X_{s,t}|^2) = O(|t - s|^{2\alpha})" /> である。<InlineMath math="f(x) = x^2" />（<InlineMath math="d = 1" />）のとき、<InlineMath math="Y'_s = 2X_s" /> で、<InlineMath math="R^Y_{s,t} = X_{s,t}^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例に見られる性質を、一般の形で述べます。次が Theorem 5.2-2（粗路積分）です。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (粗路積分)">
                <p><InlineMath math="\alpha \in (1/3, 1/2]" /> とし、<InlineMath math="(X, \mathbb{X})" /> を <InlineMath math="\alpha" /> 次の粗路、<InlineMath math="(Y, Y')" /> を制御された経路とする。このとき、<InlineMath math="\Xi_{s,t} = Y_sX_{s,t} + Y'_s\mathbb{X}_{s,t}" /> を縫い合わせて得られる極限</p>
                <BlockMath math="\begin{aligned} &\int_0^tY\,dX \\ &= \lim_{|\mathcal{P}| \to 0}\sum_{[u, v] \in \mathcal{P}}\bigl(Y_uX_{u,v} + Y'_u\mathbb{X}_{u,v}\bigr) \end{aligned}" />
                <p>が存在し、<InlineMath math="\displaystyle \left|\displaystyle\int_s^tY\,dX - Y_sX_{s,t} - Y'_s\mathbb{X}_{s,t}\right| \le C|t - s|^{3\alpha}" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\delta\Xi_{s,u,t} = \Xi_{s,t} - \Xi_{s,u} - \Xi_{u,t}" /> を計算する。シャスルの関係式から、<InlineMath math="\mathbb{X}_{s,t} - \mathbb{X}_{s,u} = \mathbb{X}_{u,t} + X_{s,u}X_{u,t}" /> なので、<InlineMath math="Y_{s,u} = Y_u - Y_s" />、<InlineMath math="Y'_{s,u} = Y'_u - Y'_s" /> とおくと、次が得られる。</p>
                <BlockMath math="\begin{aligned} &\delta\Xi_{s,u,t} \\ &= -\bigl(Y_{s,u} - Y'_sX_{s,u}\bigr)X_{u,t} - Y'_{s,u}\mathbb{X}_{u,t} \\ &= -R^Y_{s,u}X_{u,t} - Y'_{s,u}\mathbb{X}_{u,t} \end{aligned}" />
                <p><InlineMath math="|R^Y_{s,u}| \le C|t - s|^{2\alpha}" />、<InlineMath math="|X_{u,t}| \le C|t - s|^\alpha" />、<InlineMath math="|Y'_{s,u}| \le C|t - s|^\alpha" />、<InlineMath math="|\mathbb{X}_{u,t}| \le C|t - s|^{2\alpha}" /> から、<InlineMath math="|\delta\Xi| \le C'|t - s|^{3\alpha}" /> で、<InlineMath math="\gamma = 3\alpha > 1" /> は <InlineMath math="\alpha > 1/3" /> と同値である。Lemma 5.2-1 により、極限が存在し、評価が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 5.2-2 は一般的な主張なので、具体例で感触をつかみます。「粗路積分の計算」を見ます。</p>

            <ContentBox type="example" title="Example 5.2-7 (粗路積分の計算)">
                <p><InlineMath math="d = 1" />、<InlineMath math="X = B" />（ブラウン運動）、<InlineMath math="Y = B" />、<InlineMath math="Y' = 1" /> とする。縫い合わせる量は <InlineMath math="\Xi_{u,v} = B_uB_{u,v} + \mathbb{B}_{u,v}" /> である。伊藤型の持ち上げでは、<InlineMath math="B_uB_{u,v} + \dfrac{1}{2}\bigl(B_{u,v}^2 - (v - u)\bigr) = \dfrac{1}{2}(B_v^2 - B_u^2) - \dfrac{1}{2}(v - u)" /> で、分割にわたって和をとると、ちょうど <InlineMath math="\dfrac{1}{2}B_t^2 - \dfrac{t}{2}" /> になり、伊藤積分 <InlineMath math="\displaystyle\int_0^tB\,dB" /> に一致する。ストラトノビッチ型の持ち上げでは、<InlineMath math="B_uB_{u,v} + \dfrac{1}{2}B_{u,v}^2 = \dfrac{1}{2}(B_v^2 - B_u^2)" /> で、和は <InlineMath math="\dfrac{1}{2}B_t^2" /> で、ストラトノビッチ積分に一致する。<InlineMath math="t = 1" /> の期待値は、それぞれ <InlineMath math="0" /> と <InlineMath math="\dfrac{1}{2}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">「伊藤積分と粗路積分の対比」について、ここで補足を加えます。</p>

            <ContentBox type="remark" title="伊藤積分と粗路積分の対比">
                <p>伊藤積分は、確率的な（<InlineMath math="L^2" /> での）極限として、被積分関数が非予測的でないことを仮定して定義されます。粗路積分は、経路ごとに（確率を使わずに）定義され、被積分関数の予測可能性を必要としません。代わりに、粗路 <InlineMath math="\mathbb{X}" /> の選び方が積分の値を決めます。ブラウン運動の場合、<InlineMath math="\mathbb{X}" /> の選び方（伊藤型かストラトノビッチ型か）が、確率積分の 2 種類に対応します。</p>
                <p>粗路の考え方は、時間 1 次元の経路から、空間に広がる場へと拡張されます。次の節では、その 1 つの方法である、パラコントロールド分布を導入します。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「伊藤積分と粗路積分の対比」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\alpha" /> 次の粗路は、経路 <InlineMath math="X" /> と 2 次の項 <InlineMath math="\mathbb{X}" /> の組で、シャスルの関係式 <InlineMath math="\mathbb{X}_{s,t} = \mathbb{X}_{s,u} + \mathbb{X}_{u,t} + X_{s,u} \otimes X_{u,t}" /> を満たす。単位正方形の経路のレヴィの面積は <InlineMath math="1" /> である。</li>
                    <li>シグネチャは、反復積分の全体で、直線の経路では <InlineMath math="\exp_\otimes(X_{s,t})" /> である。リオンズの拡張定理は、高次の項が一意に拡張できると述べる。</li>
                    <li>縫い合わせの補題（<InlineMath math="\gamma > 1" />）から、制御された経路 <InlineMath math="(Y, Y')" /> の粗路積分 <InlineMath math="\int Y\,dX" /> が定まる。<InlineMath math="\alpha > 1/3" /> が、<InlineMath math="\gamma = 3\alpha > 1" /> に対応する。</li>
                    <li>ブラウン運動では、<InlineMath math="\mathbb{X}" /> の選び方で、伊藤積分（期待値 <InlineMath math="0" />）とストラトノビッチ積分（期待値 <InlineMath math="1/2" />）に分かれる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
