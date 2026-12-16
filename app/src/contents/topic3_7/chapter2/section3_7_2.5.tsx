import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function MultivariateRandomVariables() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                身長と体重、2 回のサイコロの目のように、複数の確率変数を同時に考えると、個々の分布だけでなく、それらの間の関係が問題になります。この節では、確率変数の組を確率ベクトルとして扱い、結合分布と、そこから個々の分布を取り出す周辺分布を導入します。最後に、2 つの確率変数の線形な関係の強さを測る共分散と相関係数を、確率質量関数・密度を使って導入します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率ベクトルと結合分布</h2>

            <p className="leading-relaxed">
                確率変数 <InlineMath math="X_1, \ldots, X_n" /> を並べた写像を考えます。「<InlineMath math="X_1 \le x_1" /> かつ <InlineMath math="X_2 \le x_2" />」のような同時の事象を扱うには、この写像を <InlineMath math="\mathbb{R}^n" /> への写像とみなすのが自然です。
            </p>

            <ContentBox type="definition" title="Definition 2.5-1 (確率ベクトルと結合分布)">
                <p>確率変数 <InlineMath math="X_1, \ldots, X_n" /> を並べた写像 <InlineMath math="\boldsymbol{X} = (X_1, \ldots, X_n) : \Omega \to \mathbb{R}^n" /> を<b>確率ベクトル（多次元確率変数、random vector）</b>という。ボレル集合 <InlineMath math="B \in \mathcal{B}(\mathbb{R}^n)" /> に対する</p>
                <BlockMath math="P_{\boldsymbol{X}}(B) = P(\boldsymbol{X} \in B)" />
                <p>を <InlineMath math="\boldsymbol{X}" /> の<b>結合分布（同時分布、joint distribution）</b>といい、</p>
                <BlockMath math="F(x_1, \ldots, x_n) = P(X_1 \le x_1, \ldots, X_n \le x_n)" />
                <p>を<b>結合分布関数</b>という。ここで「<InlineMath math="," /> 」は「かつ」を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (1 個目の目と大きい方の目)">
                <p>2 個の公正なサイコロを投げ、<InlineMath math="X" /> を 1 個目の目、<InlineMath math="M" /> を 2 個の目の大きい方とする。<InlineMath math="X = x" />、<InlineMath math="M = m" /> となる組を数えると、<InlineMath math="m < x" /> なら 0 組、<InlineMath math="m = x" /> なら 2 個目が <InlineMath math="1, \ldots, x" /> の <InlineMath math="x" /> 組、<InlineMath math="m > x" /> なら 2 個目が <InlineMath math="m" /> の 1 組である。よって結合確率質量関数は</p>
                <BlockMath math="P(X = x, M = m) = \begin{cases} 0 & (m < x) \\ x/36 & (m = x) \\ 1/36 & (m > x) \end{cases}" />
                <p>である。たとえば <InlineMath math="P(X = 3, M = 3) = 3/36" />、<InlineMath math="P(X = 3, M = 5) = 1/36" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義では各成分が確率変数であることしか仮定していません。それだけで、<InlineMath math="\mathbb{R}^n" /> のどんなボレル集合 <InlineMath math="B" /> についても <InlineMath math="\{\boldsymbol{X} \in B\}" /> が事象になり、結合分布が意味をもつことを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (確率ベクトルの可測性)">
                <p><InlineMath math="X_1, \ldots, X_n" /> が確率変数なら、すべての <InlineMath math="B \in \mathcal{B}(\mathbb{R}^n)" /> について <InlineMath math="\{\boldsymbol{X} \in B\} \in \mathcal{F}" /> である。また、結合分布 <InlineMath math="P_{\boldsymbol{X}}" /> は <InlineMath math="(\mathbb{R}^n, \mathcal{B}(\mathbb{R}^n))" /> 上の確率測度である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{D} = \{B \in \mathcal{B}(\mathbb{R}^n) : \boldsymbol{X}^{-1}(B) \in \mathcal{F}\}" /> とおく。Proposition 2.1-1 の証明と同じく、逆像が集合演算を保つので <InlineMath math="\mathcal{D}" /> は <InlineMath math="\sigma" />-加法族である。ボレル集合 <InlineMath math="B_1, \ldots, B_n \subset \mathbb{R}" /> の直積（長方形）については</p>
                <BlockMath math="\boldsymbol{X}^{-1}(B_1 \times \cdots \times B_n) = \bigcap_{i=1}^n X_i^{-1}(B_i) \in \mathcal{F}" />
                <p>なので、<InlineMath math="\mathcal{D}" /> は長方形をすべて含む。<InlineMath math="\mathbb{R}^n" /> の開集合は有理数を端点とする開直方体の可算和なので、長方形全体は <InlineMath math="\mathcal{B}(\mathbb{R}^n)" /> を生成する（3-3 測度論 §5.1）。よって <InlineMath math="\mathcal{D} = \mathcal{B}(\mathbb{R}^n)" /> である。確率測度であることは Proposition 2.1-4 と同じ議論で示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                とくに、連続関数やボレル可測関数 <InlineMath math="g : \mathbb{R}^n \to \mathbb{R}" /> に対して <InlineMath math="g(X_1, \ldots, X_n)" /> は確率変数になります。<InlineMath math="\{g(\boldsymbol{X}) \in B\} = \{\boldsymbol{X} \in g^{-1}(B)\}" /> だからです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">結合密度と周辺分布</h2>

            <p className="leading-relaxed">
                結合分布がわかれば、各成分の分布もわかるはずです。<InlineMath math="P(X_1 \in B) = P(\boldsymbol{X} \in B \times \mathbb{R}^{n-1})" /> だからです。連続型の場合には、1 次元と同様に結合分布を密度で表します。
            </p>

            <ContentBox type="definition" title="Definition 2.5-2 (結合密度と周辺分布)">
                <p>確率ベクトル <InlineMath math="(X, Y)" /> に対して、非負のボレル可測関数 <InlineMath math="f(x, y)" /> が存在して、すべての <InlineMath math="B \in \mathcal{B}(\mathbb{R}^2)" /> について</p>
                <BlockMath math="P((X, Y) \in B) = \iint_B f(x, y)\,dx\,dy" />
                <p>となるとき、<InlineMath math="f" /> を<b>結合密度（同時密度）</b>という。各成分の分布 <InlineMath math="P_X" />、<InlineMath math="P_Y" /> を、結合分布に対して<b>周辺分布（marginal distribution）</b>といい、その密度を<b>周辺密度</b>、確率質量関数を<b>周辺確率質量関数</b>という。<InlineMath math="n" /> 次元でも同様である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.5-2 (結合密度 <InlineMath math="x + y" />)</span>}>
                <p>単位正方形 <InlineMath math="[0,1]^2" /> 上で <InlineMath math="f(x, y) = x + y" />、それ以外で 0 とする。</p>
                <BlockMath math="\int_0^1\!\!\int_0^1 (x + y)\,dx\,dy = \frac{1}{2} + \frac{1}{2} = 1" />
                <p>なので結合密度である。下の Proposition 2.5-2 により、<InlineMath math="X" /> の周辺密度は、<InlineMath math="0 \le x \le 1" /> で</p>
                <BlockMath math="f_X(x) = \int_0^1 (x + y)\,dy = x + \frac{1}{2}" />
                <p>である。対称性から <InlineMath math="f_Y(y) = y + 1/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例で使った「他の変数で積分すれば周辺密度になる」ことを、一般に示しておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.5-2 (周辺密度の公式)">
                <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f" /> をもてば、<InlineMath math="X" /> は密度</p>
                <BlockMath math="f_X(x) = \int_{-\infty}^\infty f(x, y)\,dy" />
                <p>をもつ。<InlineMath math="Y" /> についても同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \ge 0" /> は可測なので、トネリの定理（3-3 測度論 の Theorem 5.3-1）により <InlineMath math="x \mapsto \int f(x, y)\,dy" /> は（値 <InlineMath math="+\infty" /> を許す）可測関数であり、積分の順序を入れ替えられる。ボレル集合 <InlineMath math="B \subset \mathbb{R}" /> に対して</p>
                <BlockMath math="\begin{aligned} P(X \in B) &= P((X, Y) \in B \times \mathbb{R}) \\ &= \iint 1_B(x)f(x, y)\,dx\,dy \\ &= \int_B \Big(\int f(x, y)\,dy\Big)dx \end{aligned}" />
                <p>である。<InlineMath math="B = \mathbb{R}" /> とすると全体の積分が 1 なので、<InlineMath math="f_X" /> はほとんどいたるところ有限であり（無限大となる零集合上では 0 に定め直せばよい）、<InlineMath math="f_X" /> は <InlineMath math="X" /> の密度である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                領域が長方形でない場合は、積分範囲が <InlineMath math="x" /> によって変わることに注意します。
            </p>

            <ContentBox type="example" title="Example 2.5-3 (単位円板上の一様分布)">
                <p><InlineMath math="D = \{x^2 + y^2 \le 1\}" /> の面積は <InlineMath math="\pi" /> なので、<InlineMath math="f(x, y) = 1/\pi" />（<InlineMath math="(x, y) \in D" />）、それ以外で 0 は結合密度である。<InlineMath math="|x| \le 1" /> を固定すると、<InlineMath math="(x, y) \in D" /> となる <InlineMath math="y" /> の範囲は <InlineMath math="|y| \le \sqrt{1 - x^2}" /> なので</p>
                <BlockMath math="f_X(x) = \int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}} \frac{dy}{\pi} = \frac{2}{\pi}\sqrt{1 - x^2}" />
                <p>である（<InlineMath math="|x| > 1" /> では 0）。円板上の一様分布でも、周辺分布は一様分布ではなく、中央ほど密度が大きい半円形になる。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>単位円板上の一様分布（密度 <InlineMath math="1/\pi" />）と、周辺密度 <InlineMath math="f_X(x)=(2/\pi)\sqrt{1-x^2}" />。<InlineMath math="x=0.6" /> での断面の長さは <InlineMath math="2\sqrt{1-0.36}=1.6" /> である。</>}>
                <Fig2_5_1 />
            </Figure>

            <p className="leading-relaxed">つぎに、表で与えられた離散分布の周辺分布を求めます。</p>

            <ContentBox type="example" title="Example 2.5-4 (表からの周辺確率質量関数)">
                <p>Example 2.5-1 の結合確率質量関数を <InlineMath math="m" /> について足すと</p>
                <BlockMath math="P(X = x) = \frac{x}{36} + \frac{6 - x}{36} = \frac{1}{6}" />
                <p>となり、1 個目の目は一様分布である。<InlineMath math="x" /> について足すと、<InlineMath math="x < m" /> となる <InlineMath math="m - 1" /> 個の項と <InlineMath math="x = m" /> の項から</p>
                <BlockMath math="P(M = m) = \frac{m - 1}{36} + \frac{m}{36} = \frac{2m - 1}{36}" />
                <p>である。<InlineMath math="\displaystyle \sum_{m=1}^6 (2m - 1) = 36" /> なので総和は 1 になっている。大きい方の目は大きな値ほど出やすい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共分散と相関係数</h2>

            <p className="leading-relaxed">
                周辺分布だけでは、<InlineMath math="X" /> と <InlineMath math="Y" /> の関係はわかりません。一方が大きいとき他方も大きい傾向があるかどうかを、偏差の積の平均で測ります。期待値の一般的な定義は Chapter 3 で与えるので、ここでは確率質量関数または密度がある場合に、和・積分で直接定義します。
            </p>

            <ContentBox type="definition" title="Definition 2.5-3 (平均・共分散・相関係数（密度による定義）)">
                <p><InlineMath math="(X, Y)" /> が結合密度 <InlineMath math="f" /> をもち、以下の積分が絶対収束するとする。<InlineMath math="X" /> と <InlineMath math="Y" /> の<b>平均</b>を</p>
                <BlockMath math="\begin{aligned} m_X &= \iint x f(x, y)\,dx\,dy, \\ m_Y &= \iint y f(x, y)\,dx\,dy \end{aligned}" />
                <p>と定め、<b>共分散（covariance）</b>と<b>分散</b>を</p>
                <BlockMath math="\begin{aligned} \mathrm{Cov}(X, Y) &= \iint (x - m_X)(y - m_Y)f\,dx\,dy, \\ \mathrm{Var}(X) &= \iint (x - m_X)^2 f\,dx\,dy \end{aligned}" />
                <p>と定める。分散がともに正のとき、<b>相関係数（correlation coefficient）</b>を</p>
                <BlockMath math="\rho(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sqrt{\mathrm{Var}(X)}\sqrt{\mathrm{Var}(Y)}}" />
                <p>と定める。結合確率質量関数がある場合は、積分を和に置き換えて同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.5-5 (結合密度 <InlineMath math="x + y" /> の相関係数)</span>}>
                <p>Example 2.5-2 の密度で計算する。周辺密度 <InlineMath math="x + 1/2" /> を使うと</p>
                <BlockMath math="\begin{aligned} m_X &= \int_0^1 x\Big(x + \frac{1}{2}\Big)dx = \frac{7}{12}, \\ \iint x^2 f &= \int_0^1 x^2\Big(x + \frac{1}{2}\Big)dx = \frac{5}{12} \end{aligned}" />
                <p>である。共分散は展開すると <InlineMath math="\iint xyf - m_Xm_Y" /> に等しく、</p>
                <BlockMath math="\iint xy(x + y)\,dx\,dy = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}" />
                <p>なので <InlineMath math="\mathrm{Cov}(X, Y) = 1/3 - 49/144 = -1/144" /> である。同様に <InlineMath math="\mathrm{Var}(X) = 5/12 - 49/144 = 11/144" /> で、<InlineMath math="Y" /> も同じなので</p>
                <BlockMath math="\rho(X, Y) = \frac{-1/144}{11/144} = -\frac{1}{11}" />
                <p>である。弱い負の相関がある。</p>
            </ContentBox>

            <p className="leading-relaxed">
                上の計算で使った展開 <InlineMath math="\mathrm{Cov}(X, Y) = \iint xyf - m_Xm_Y" /> や、相関係数の範囲については、期待値の一般論を整えた後に扱います。
            </p>

            <ContentBox type="remark" title="相関係数の意味と今後の扱い">
                <p>§3.3 では、共分散と相関係数を期待値によって一般の確率変数に定義し直し、コーシー＝シュワルツの不等式から <InlineMath math="|\rho| \le 1" /> を示します。<InlineMath math="|\rho| = 1" /> は <InlineMath math="Y" /> が <InlineMath math="X" /> の 1 次関数であることと同値です。ただし相関係数が測るのは線形な関係の強さだけです。たとえば角 <InlineMath math="\theta" /> が <InlineMath math="[0, 2\pi]" /> 上で一様なとき、<InlineMath math="(\cos\theta, \sin\theta)" /> は円周上にあって完全に関係しているのに、相関係数は 0 になります（Example 3.3-5）。無相関と独立の違いは §4.4 で詳しく調べます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「多次元確率変数と周辺分布」を学びました。大切な点を次に整理します。次の第3章では「期待値とモーメント」を学びます。
            </p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率ベクトルの結合分布 <InlineMath math="P(\boldsymbol{X} \in B)" /> は <InlineMath math="\mathbb{R}^n" /> のすべてのボレル集合で定義される確率測度である。</li>
                    <li>結合密度を他の変数で積分すると周辺密度が得られ（トネリの定理）、離散型では結合確率質量関数の和が周辺確率質量関数である。</li>
                    <li>共分散 <InlineMath math="\mathrm{Cov}(X, Y)" /> と相関係数 <InlineMath math="\rho" /> は、2 変数の線形な関係の強さを表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
