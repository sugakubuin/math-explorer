import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchauderFixedPointTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">偏微分方程式や積分方程式の解は、関数空間の中の不動点として表されます。たとえば、境界値問題の解は、グリーン関数を用いた積分作用素 <InlineMath math="T" /> の不動点 <InlineMath math="u = Tu" /> です。関数空間は無限次元なので、有限次元の不動点定理（Theorem 1.1-1）はそのままでは使えません。実際、無限次元のヒルベルト空間では、閉単位球から自身への連続写像で、不動点をもたないものが存在します。</p>

            <p className="leading-relaxed">この節では、写像にコンパクト性を仮定することで、ブラウワーの不動点定理を、バナッハ空間に拡張します。これがシャウダーの不動点定理です。証明の考え方は、コンパクト集合を有限個の点で近似して、有限次元の問題に帰着させることです。こうして得られる定理は、非線形の境界値問題の解の存在を示す、基本的な道具になります。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト写像</h2>

            <p className="leading-relaxed">無限次元では、有界閉集合がコンパクトとは限らないので、写像の側にコンパクト性を要求します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (コンパクト写像)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="D \subset X" /> とする。写像 <InlineMath math="T: D \to X" /> が、連続で、<InlineMath math="D" /> の任意の有界部分集合の像が相対コンパクト（閉包がコンパクト）であるとき、<b>コンパクト写像</b>（あるいは完全連続写像）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (非線形の積分作用素)">
                <p><InlineMath math="X = C[0, 1]" /> に最大値ノルム <InlineMath math="\|\cdot\|_\infty" /> を入れ、<InlineMath math="G(x, y) = \min\{x, y\}\,(1 - \max\{x, y\})" /> とおく。これは、<InlineMath math="-u'' = f" />、<InlineMath math="u(0) = u(1) = 0" /> のグリーン関数である。写像 <InlineMath math="T: X \to X" /> を、次で定める。</p>
                <BlockMath math="(Tu)(x) = \int_0^1G(x, y)\cos u(y)\,dy" />
                <p><InlineMath math="T" /> は、コンパクト写像である。実際、<InlineMath math="|\cos| \le 1" /> と、<InlineMath math="0 \le G \le 1/4" /> から <InlineMath math="|(Tu)(x)| \le 1/4" /> で、<InlineMath math="T(X)" /> は有界である。さらに、<InlineMath math="G" /> は <InlineMath math="[0, 1]^2" /> で一様連続で、<InlineMath math="\displaystyle |(Tu)(x) - (Tu)(x')| \le \sup_y|G(x, y) - G(x', y)|" /> は <InlineMath math="u" /> によらないので、<InlineMath math="T(X)" /> は同程度連続である。アスコリ＝アルツェラの定理（2-3 実解析 の Theorem 7.5-1）により、<InlineMath math="T(X)" /> は相対コンパクトで、<InlineMath math="T" /> の連続性は、<InlineMath math="\cos" /> の一様連続性から従う。</p>
            </ContentBox>

            <p className="leading-relaxed">コンパクト写像の像は、有限個の点で、いくらでも近く近似できます。この近似を、連続な写像として具体的に構成するのが、次の補題です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シャウダーの射影</h2>

            <ContentBox type="lemma" title="Lemma 1.2-1 (シャウダー射影)">
                <p><InlineMath math="K" /> をバナッハ空間 <InlineMath math="X" /> のコンパクト集合、<InlineMath math="\varepsilon > 0" /> とする。このとき、有限個の点 <InlineMath math="y_1, \dots, y_m \in K" /> と、連続写像 <InlineMath math="P: K \to \operatorname{conv}\{y_1, \dots, y_m\}" /> で、すべての <InlineMath math="x \in K" /> について次を満たすものが存在する。</p>
                <BlockMath math="\|P(x) - x\| < \varepsilon" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> はコンパクトなので、半径 <InlineMath math="\varepsilon" /> の球で <InlineMath math="K" /> を覆う有限個の点 <InlineMath math="y_1, \dots, y_m \in K" /> が取れる。<InlineMath math="\mu_i(x) = \max\{\varepsilon - \|x - y_i\|,\ 0\}" /> とおくと、<InlineMath math="\mu_i" /> は連続で、<InlineMath math="\|x - y_i\| < \varepsilon" /> のときだけ正である。<InlineMath math="x \in K" /> はどれかの <InlineMath math="y_i" /> の <InlineMath math="\varepsilon" /> 近傍にあるので、<InlineMath math="\displaystyle \sum_i\mu_i(x) > 0" /> である。そこで次のように定める。</p>
                <BlockMath math="P(x) = \frac{\sum_i\mu_i(x)\,y_i}{\sum_i\mu_i(x)}" />
                <p><InlineMath math="P" /> は連続で、値は <InlineMath math="y_i" /> の凸結合なので、<InlineMath math="\operatorname{conv}\{y_1, \dots, y_m\}" /> に属する。<InlineMath math="\mu_i(x) \ne 0" /> なら <InlineMath math="\|y_i - x\| < \varepsilon" /> なので、次が成り立つ。</p>
                <BlockMath math="\|P(x) - x\| \le \frac{\sum_i\mu_i(x)\,\|y_i - x\|}{\sum_i\mu_i(x)} < \varepsilon" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シャウダーの不動点定理</h2>

            <ContentBox type="theorem" title="Theorem 1.2-1 (シャウダーの不動点定理)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="C \subset X" /> を空でない閉凸集合とする。<InlineMath math="T: C \to C" /> が連続で、<InlineMath math="T(C)" /> が相対コンパクトならば、<InlineMath math="T" /> は不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = \overline{T(C)}" /> はコンパクトで、<InlineMath math="C" /> が閉集合なので <InlineMath math="K \subset C" /> である。各 <InlineMath math="n \ge 1" /> について、Lemma 1.2-1 を <InlineMath math="K" /> と <InlineMath math="\varepsilon = 1/n" /> に適用し、<InlineMath math="y_1^n, \dots, y_{m_n}^n \in K \subset C" /> と、<InlineMath math="P_n: K \to C_n = \operatorname{conv}\{y_1^n, \dots, y_{m_n}^n\}" /> を得る。<InlineMath math="C" /> は凸なので <InlineMath math="C_n \subset C" /> である。</p>
                <p><InlineMath math="T_n = P_n \circ T" /> は、<InlineMath math="C_n" /> から <InlineMath math="C_n" /> への連続写像である。<InlineMath math="C_n" /> は有限次元の部分空間に含まれるコンパクト凸集合で、その空間は <InlineMath math="\mathbb{R}^d" /> と線形同相なので、Theorem 1.1-1 により、不動点 <InlineMath math="x_n = P_n(T(x_n)) \in C_n" /> が存在する。このとき、次が成り立つ。</p>
                <BlockMath math="\|T(x_n) - x_n\| = \|T(x_n) - P_n(T(x_n))\| < \frac{1}{n}" />
                <p><InlineMath math="T(x_n) \in K" /> で <InlineMath math="K" /> はコンパクトなので、部分列 <InlineMath math="T(x_{n_k})" /> が、ある <InlineMath math="y \in K" /> に収束する。上の評価から <InlineMath math="x_{n_k} \to y" /> でもあり、<InlineMath math="C" /> が閉集合なので <InlineMath math="y \in C" /> である。<InlineMath math="T" /> の連続性により、<InlineMath math="\displaystyle T(y) = \lim_kT(x_{n_k}) = y" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の「コンパクト」という仮定が必要なことを、ヒルベルト空間の例で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-2 (コンパクト性が必要な例)">
                <p><InlineMath math="\ell^2" /> を、2 乗総和可能な実数列のなすヒルベルト空間とし、<InlineMath math="B" /> を閉単位球とする。<InlineMath math="f: B \to B" /> を、次で定める。</p>
                <BlockMath math="f(x) = \bigl(\sqrt{1 - \|x\|^2},\ x_1,\ x_2,\ \dots\bigr)" />
                <p><InlineMath math="\|f(x)\|^2 = 1 - \|x\|^2 + \|x\|^2 = 1" /> で、<InlineMath math="f" /> は連続である。<InlineMath math="f(x) = x" /> とすると、<InlineMath math="x_1 = \sqrt{1 - \|x\|^2}" /> と、<InlineMath math="x_{k+1} = x_k" />（<InlineMath math="k \ge 1" />）から、すべての成分が等しい。2 乗総和可能なので、すべて <InlineMath math="0" /> で、<InlineMath math="x = 0" /> となり、<InlineMath math="x_1 = 1" /> と矛盾する。したがって、<InlineMath math="f" /> は不動点をもたない。<InlineMath math="f(B)" /> は単位球面で、相対コンパクトではない。</p>
            </ContentBox>

            <p className="leading-relaxed">シャウダーの定理は、集合 <InlineMath math="C" /> を、ある半径の球に取るという形で使うことが多いのですが、そのためには、<InlineMath math="T" /> が球を自分自身に写すことを確かめる必要があります。実際の問題では、これが難しいことがあります。次の定理は、解に対する事前評価だけで、不動点の存在を保証します。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (シェーファーの定理)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="T: X \to X" /> をコンパクト写像とする。このとき、次のいずれかが成り立つ。</p>
                <p>(1) <InlineMath math="T" /> は不動点をもつ。</p>
                <p>(2) 集合 <InlineMath math="\{x \in X : x = \lambda T(x)\ \text{となる}\ \lambda \in (0, 1)\ \text{が存在する}\}" /> は、非有界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) が成り立たないとして、(1) を示す。(2) の集合が有界なので、その集合の元のノルムの上界 <InlineMath math="M" /> に対し、<InlineMath math="R > M" /> を取る。<InlineMath math="\rho(x) = x" />（<InlineMath math="\|x\| \le R" />）、<InlineMath math="\rho(x) = Rx/\|x\|" />（<InlineMath math="\|x\| > R" />）で定めた写像 <InlineMath math="\rho: X \to B_R" /> は連続である。<InlineMath math="S = \rho \circ T" /> は、閉球 <InlineMath math="B_R" /> から <InlineMath math="B_R" /> へのコンパクト写像で、Theorem 1.2-1 により、不動点 <InlineMath math="x = S(x)" /> をもつ。</p>
                <p><InlineMath math="\|T(x)\| \le R" /> ならば <InlineMath math="x = T(x)" /> で、(1) が成り立つ。<InlineMath math="\|T(x)\| > R" /> ならば、<InlineMath math="x = RT(x)/\|T(x)\|" /> で、<InlineMath math="\lambda = R/\|T(x)\| \in (0, 1)" /> に対し <InlineMath math="x = \lambda T(x)" />、<InlineMath math="\|x\| = R > M" /> となるが、これは <InlineMath math="M" /> の取り方に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">シェーファーの定理を使うと、不動点問題の解の存在は、パラメータ <InlineMath math="\lambda \in (0, 1)" /> をつけた問題の解に対する事前評価に帰着します。この考え方を、三次の非線形項をもつ境界値問題で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-3 (事前評価による存在証明)">
                <p><InlineMath math="h \in C[0, 1]" /> とする。境界値問題 <InlineMath math="-u'' + u^3 = h" />、<InlineMath math="u(0) = u(1) = 0" /> が、<InlineMath math="C^2" /> 級の解をもつことを示す。<InlineMath math="X = C[0, 1]" /> とし、<InlineMath math="\displaystyle T(u) = \int_0^1G(\cdot, y)\,(h(y) - u(y)^3)\,dy" /> とおくと、Example 1.2-1 と同様に、<InlineMath math="T" /> はコンパクト写像である。</p>
                <p><InlineMath math="u = \lambda T(u)" />（<InlineMath math="0 < \lambda < 1" />）とすると、<InlineMath math="u \in C^2" /> で <InlineMath math="-u'' = \lambda(h - u^3)" /> である。<InlineMath math="u" /> を掛けて <InlineMath math="[0, 1]" /> で積分し、境界項が消えることを使うと、<InlineMath math="\displaystyle \int_0^1u'^2 + \lambda\int_0^1u^4 = \lambda\int_0^1hu" /> となる。コーシー＝シュワルツの不等式と <InlineMath math="\|u\|_{L^2} \le \|u\|_{L^4}" /> から、<InlineMath math="\|u\|_{L^4}^4 \le \|h\|_{L^2}\|u\|_{L^4}" /> で、<InlineMath math="\|u\|_{L^4}^3 \le \|h\|_{L^2}" /> である。これを用いて <InlineMath math="\displaystyle \int_0^1u'^2 \le \|h\|_{L^2}^{4/3}" /> を得て、<InlineMath math="u(0) = 0" /> より <InlineMath math="\|u\|_\infty \le \|u'\|_{L^2} \le \|h\|_{L^2}^{2/3}" /> となる。</p>
                <p>この上界は <InlineMath math="\lambda" /> によらないので、Theorem 1.2-2 の (2) は成り立たず、<InlineMath math="T" /> は不動点をもつ。これが求める解である。</p>
            </ContentBox>

            <p className="leading-relaxed">以上の結果を、どのように位置づけるかを、歴史と合わせて整理しておきます。</p>

            <ContentBox type="remark" title="無限次元の不動点定理">
                <p>シャウダー（Schauder）は 1930 年に、この定理を証明しました。同じ形の定理は、局所凸位相ベクトル空間へ、チコノフ（Tychonoff）によって拡張されています。ブラウワーの定理を使う証明の形は、そのまま保たれるため、非線形の偏微分方程式の存在証明で広く使われます。</p>
                <p>一方で、この方法は、不動点の存在しか保証せず、一意性や、反復による近似は与えません。一意性や反復による近似が欲しいときは、1.3 節で扱う縮小写像の原理を使います。両者の使い分けは、写像が縮小的か、コンパクトか、という性質で決まります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、有限次元の不動点定理を、コンパクト写像に対して、無限次元に拡張しました。次の節では、写像が縮小的なときに、不動点が一意に決まり、しかも解が滑らかに動くことを調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト写像は、連続で、有界集合を相対コンパクト集合に写す（Definition 1.2-1）。</li>
                    <li>コンパクト集合は、シャウダー射影によって、有限次元の凸集合で近似できる（Lemma 1.2-1）。</li>
                    <li>閉凸集合から自身へのコンパクト写像は、不動点をもつ（Theorem 1.2-1）。</li>
                    <li>コンパクト性を外すと、不動点は存在しなくなりうる（Example 1.2-2）。</li>
                    <li>解の事前評価があれば、球に写すことを確かめなくても、不動点が存在する（Theorem 1.2-2）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
