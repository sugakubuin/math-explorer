import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HolomorphicTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コーシーの積分公式とグルサの公式からは、正則関数についての強力な定理が次々に得られます。本節では、コーシーの積分定理の逆にあたるモレラの定理、有界な整関数が定数であるというリウヴィルの定理、そしてその応用として代数学の基本定理を証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">これから示す定理には、実関数の世界に対応するものがありません。複素微分可能という条件が非常に強いために、局所的な性質が大域的な結論を引き起こすのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モレラの定理</h2>

            <p>
                コーシーの積分定理は「正則なら三角形の周に沿った積分は <InlineMath math="0" />」を主張しました。その逆が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (モレラの定理)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上の連続関数とする。<InlineMath math="U" /> に含まれる任意の閉三角形 <InlineMath math="T" /> について <InlineMath math="\displaystyle \oint_{\partial T} f\,dz = 0" /> が成り立つならば、<InlineMath math="f" /> は <InlineMath math="U" /> 上で正則である。これを<b>モレラの定理（Morera's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正則性は局所的な性質なので、<InlineMath math="U" /> に含まれる任意の開円板 <InlineMath math="D = D(a, r)" /> の上で <InlineMath math="f" /> が正則であることを示せばよい。<InlineMath math="z \in D" /> に対し <InlineMath math="\displaystyle F(z) = \int_{[a, z]} f(\zeta)\,d\zeta" /> とおく。<InlineMath math="z, z + h \in D" /> なら、<InlineMath math="D" /> は凸なので閉三角形 <InlineMath math="(a, z, z + h)" /> は <InlineMath math="D" /> に含まれ、仮定より <InlineMath math="\displaystyle F(z + h) - F(z) = \int_{[z, z + h]} f\,d\zeta" /> である。Theorem 4.2-2 の証明と同じ評価により <InlineMath math="F' = f" /> が <InlineMath math="D" /> 上で成り立つ。したがって <InlineMath math="F" /> は <InlineMath math="D" /> 上で正則であり、Theorem 5.1-2 よりその導関数 <InlineMath math="f" /> も <InlineMath math="D" /> 上で正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                モレラの定理の典型的な応用は、極限操作で正則性が保たれることの証明です。
            </p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (正則関数列の一様極限)">
                <p><InlineMath math="f_n" /> を開集合 <InlineMath math="U" /> 上の正則関数の列とし、<InlineMath math="U" /> に含まれる任意のコンパクト集合の上で <InlineMath math="f_n" /> が <InlineMath math="f" /> に一様収束するとする。このとき <InlineMath math="f" /> は <InlineMath math="U" /> 上で正則である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> の各点 <InlineMath math="a" /> について、<InlineMath math="\overline{D}(a, r) \subset U" /> となる閉円板の上で <InlineMath math="f_n" /> は <InlineMath math="f" /> に一様収束するので、Theorem 2.2-1 より <InlineMath math="f" /> は <InlineMath math="a" /> で連続である。<InlineMath math="U" /> に含まれる閉三角形 <InlineMath math="T" /> について、<InlineMath math="\partial T" /> はコンパクトなのでその上で <InlineMath math="f_n \to f" /> は一様である。Proposition 4.1-3 とグルサの補題（Lemma 4.3-1）より</p>
                <BlockMath math="\oint_{\partial T} f\,dz = \lim_{n \to \infty} \oint_{\partial T} f_n\,dz = 0" />
                <p className="mt-2">である。モレラの定理より <InlineMath math="f" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この系により、関数項級数で定義された関数の正則性が示せます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (ゼータ関数の正則性)">
                <p><InlineMath math="n^{-z} = e^{-z\log n}" /> は整関数であり、<InlineMath math="|n^{-z}| = e^{-\mathrm{Re}\, z\log n} = n^{-\mathrm{Re}\, z}" /> である。<InlineMath math="K" /> を半平面 <InlineMath math="\{\mathrm{Re}\, z > 1\}" /> に含まれるコンパクト集合とすると、<InlineMath math="\mathrm{Re}\, z" /> は <InlineMath math="K" /> 上で最小値 <InlineMath math="\sigma > 1" /> をとる（Theorem 1.4-1）ので、<InlineMath math="K" /> 上で <InlineMath math="|n^{-z}| \le n^{-\sigma}" /> である。<InlineMath math="\sum n^{-\sigma} < \infty" /> なので、M 判定法より <InlineMath math="\displaystyle \zeta(z) = \sum_{n=1}^{\infty} n^{-z}" /> は <InlineMath math="K" /> 上で一様収束する。部分和は整関数なので、Corollary 5.2-1 より <InlineMath math="\zeta(z)" /> は <InlineMath math="\mathrm{Re}\, z > 1" /> で正則である。これを<b>リーマンのゼータ関数（Riemann zeta function）</b>という。</p>

            </ContentBox>

            <p>
                この性質は、実関数の世界ではまったく成り立ちません。
            </p>

            <ContentBox type="remark" title="実関数との違い">
                <p>実関数では、微分可能な関数の一様極限が微分可能とは限りません。たとえば区間 <InlineMath math="[-1, 1]" /> 上の連続関数 <InlineMath math="|x|" /> は、ワイエルシュトラスの多項式近似定理により多項式の一様極限として表せますが、<InlineMath math="x = 0" /> で微分できません。正則関数では、Corollary 5.2-1 によって一様極限が再び正則になり、さらにグルサの公式と ML 不等式から、導関数の列 <InlineMath math="f_n'" /> も <InlineMath math="f'" /> にコンパクト集合上で一様収束することがわかります。複素微分可能性が積分（コーシーの積分公式）で表されることが、この違いの源です。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">次に目を向けるのは、複素平面全体で正則な関数です。定義域に境界がないので、評価式の半径をいくらでも大きくとれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リウヴィルの定理と代数学の基本定理</h2>

            <p>
                コーシーの評価式で円の半径を大きくすると、整関数について次の定理が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (リウヴィルの定理)">
                <p>有界な整関数は定数である。これを<b>リウヴィルの定理（Liouville's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> を整関数とし、<InlineMath math="\mathbb{C}" /> 上で <InlineMath math="|f| \le M" /> とする。任意の <InlineMath math="c \in \mathbb{C}" /> と <InlineMath math="r > 0" /> について、Corollary 5.1-1（<InlineMath math="n = 1" />）より <InlineMath math="|f'(c)| \le M/r" /> である。<InlineMath math="r \to \infty" /> とすると <InlineMath math="f'(c) = 0" /> となる。<InlineMath math="c" /> は任意なので <InlineMath math="f' = 0" /> であり、Proposition 2.4-1 より <InlineMath math="f" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                リウヴィルの定理は、整関数の値域についての強い制約を与えます。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (リウヴィルの定理の応用)">
                <p><InlineMath math="\sin z" /> は定数でない整関数なので、リウヴィルの定理より有界でない。これは Example 3.2-2 の直接計算と整合する。同様に <InlineMath math="e^{-z^2}" /> は実軸上では <InlineMath math="|e^{-x^2}| \le 1" /> と有界であるが、虚軸上では <InlineMath math="e^{-(iy)^2} = e^{y^2}" /> であり、<InlineMath math="\mathbb{C}" /> 上では有界でない。また、整関数 <InlineMath math="f" /> がすべての <InlineMath math="z" /> で <InlineMath math="\mathrm{Re}\, f(z) \le 0" /> を満たせば、<InlineMath math="g = e^f" /> は <InlineMath math="|g| = e^{\mathrm{Re}\, f} \le 1" /> を満たす有界な整関数なので定数であり、<InlineMath math="f' e^f = g' = 0" /> と <InlineMath math="e^f \neq 0" /> から <InlineMath math="f' = 0" /> となって、<InlineMath math="f" /> も定数である。</p>

            </ContentBox>

            <p>
                リウヴィルの定理の最も有名な応用が、代数学の基本定理の証明です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (代数学の基本定理)">
                <p>次数 <InlineMath math="n \ge 1" /> の複素係数多項式 <InlineMath math="p(z) = a_n z^n + \cdots + a_1 z + a_0" />（<InlineMath math="a_n \neq 0" />）は、<InlineMath math="\mathbb{C}" /> に少なくとも1つの根をもつ。さらに、重複を込めた根 <InlineMath math="\alpha_1, \ldots, \alpha_n" /> により <InlineMath math="p(z) = a_n(z - \alpha_1)\cdots(z - \alpha_n)" /> と分解される。これを<b>代数学の基本定理（fundamental theorem of algebra）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| \ge 1" /> なら</p>
                <BlockMath math="\begin{aligned} |p(z)| &\ge |a_n||z|^n - \sum_{k=0}^{n-1}|a_k||z|^k \\ &\ge |z|^n\left(|a_n| - \frac{1}{|z|}\sum_{k=0}^{n-1}|a_k|\right) \end{aligned}" />
                <p className="mt-2">なので、<InlineMath math="R \ge 1" /> を十分大きくとれば <InlineMath math="|z| \ge R" /> で <InlineMath math="|p(z)| \ge |a_n||z|^n/2 \ge |a_n|/2" /> である。<InlineMath math="p" /> が根をもたないと仮定すると、<InlineMath math="1/p" /> は整関数である。<InlineMath math="|z| \ge R" /> では <InlineMath math="|1/p(z)| \le 2/|a_n|" /> であり、コンパクト集合 <InlineMath math="\overline{D}(0, R)" /> 上では連続関数 <InlineMath math="|1/p|" /> は最大値をもつので、<InlineMath math="1/p" /> は有界である。リウヴィルの定理より <InlineMath math="1/p" /> は定数となり、<InlineMath math="p" /> も定数になる。これは <InlineMath math="|p(z)| \ge |a_n||z|^n/2" />（<InlineMath math="|z| \ge R" />）に反する。</p>
                <p className="mt-2">分解は <InlineMath math="n" /> についての帰納法で示す。根 <InlineMath math="\alpha_1" /> をとると、<InlineMath math="z^k - \alpha_1^k = (z - \alpha_1)(z^{k-1} + z^{k-2}\alpha_1 + \cdots + \alpha_1^{k-1})" /> より <InlineMath math="p(z) = p(z) - p(\alpha_1) = \sum a_k (z^k - \alpha_1^k) = (z - \alpha_1)q(z)" /> と書け、<InlineMath math="q" /> は最高次の係数が <InlineMath math="a_n" /> の <InlineMath math="n - 1" /> 次多項式である。<InlineMath math="n - 1 \ge 1" /> なら帰納法の仮定を <InlineMath math="q" /> に適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な多項式で、分解を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.2-3 (<InlineMath math="z^4 + 4" /> の分解)</span>}>
                <p><InlineMath math="z^4 = -4 = 4e^{i\pi}" /> の解は、Theorem 1.3-2 より <InlineMath math="\sqrt{2}e^{i(\pi + 2k\pi)/4}" />（<InlineMath math="k = 0, 1, 2, 3" />）、すなわち <InlineMath math="1 + i" />、<InlineMath math="-1 + i" />、<InlineMath math="-1 - i" />、<InlineMath math="1 - i" /> である。よって</p>
                <BlockMath math="\begin{aligned} z^4 + 4 &= (z - 1 - i)(z - 1 + i) \\ &\quad \times (z + 1 - i)(z + 1 + i) \end{aligned}" />
                <p className="mt-2">である。共役な根の組をまとめると <InlineMath math="(z - 1 - i)(z - 1 + i) = (z - 1)^2 + 1 = z^2 - 2z + 2" />、<InlineMath math="(z + 1 - i)(z + 1 + i) = z^2 + 2z + 2" /> なので、実係数の範囲では <InlineMath math="z^4 + 4 = (z^2 - 2z + 2)(z^2 + 2z + 2)" /> と分解される。展開すると <InlineMath math="(z^2 + 2)^2 - 4z^2 = z^4 + 4" /> となり、確かに一致する。</p>

            </ContentBox>

            <p className="leading-relaxed">本節の定理は、いずれもコーシーの積分公式と高階導関数の公式という同じ源から得られました。とくに代数学の基本定理は、代数の主張が解析の道具で証明される印象深い例です。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>モレラの定理：連続関数の閉三角形上の積分がすべて <InlineMath math="0" /> なら、その関数は正則である。</li>
                    <li>正則関数列がコンパクト集合上で一様収束すれば、極限も正則である。</li>
                    <li>リウヴィルの定理：有界な整関数は定数である。</li>
                    <li>代数学の基本定理：<InlineMath math="n" /> 次の複素係数多項式は <InlineMath math="\mathbb{C}" /> で <InlineMath math="n" /> 個の1次式の積に分解される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
