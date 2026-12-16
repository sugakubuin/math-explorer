import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WhitneyApproximationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分トポロジーで扱う写像は滑らかですが、位相幾何学の道具（ホモロジーやホモトピー）は、連続写像に対して定義されています。この2つの世界をつなぐのが、ホイットニーの近似定理です。連続写像は、滑らかな写像で、いくらでもよく近似でき、さらに、連続写像として互いにホモトピックな滑らかな写像は、滑らかなホモトピーでも結ばれます。本節では、前節で得た管状近傍とレトラクションを使って、この定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続関数の滑らかな近似</h2>

            <p className="leading-relaxed">まず、ユークリッド空間に値をもつ連続写像を、1の分割を使って、滑らかな写像で近似します。近似の精度は、定義域の各点で異なる正の関数で指定できます。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (ユークリッド空間への値の近似)">
                <p><InlineMath math="M" /> を滑らかな多様体、<InlineMath math="f : M \to \mathbb{R}^k" /> を連続写像、<InlineMath math="\varepsilon : M \to (0, \infty)" /> を連続関数とする。このとき、滑らかな写像 <InlineMath math="g : M \to \mathbb{R}^k" /> で、すべての <InlineMath math="x \in M" /> について <InlineMath math="|g(x) - f(x)| < \varepsilon(x)" /> を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各点 <InlineMath math="p \in M" /> に対し、開近傍 <InlineMath math="V_p" /> を、<InlineMath math="x \in V_p" /> について <InlineMath math="|f(x) - f(p)| < \varepsilon(p)/4" /> と <InlineMath math="\varepsilon(x) > \varepsilon(p)/2" /> がともに成り立つようにとる（<InlineMath math="f" /> と <InlineMath math="\varepsilon" /> の連続性による）。開被覆 <InlineMath math="\{V_p\}" /> に従属する滑らかな1の分割 <InlineMath math="\{\rho_i\}" />（台は <InlineMath math="V_{p_i}" /> に含まれ、局所有限）をとる（4-6 多様体論 の Theorem 1.5-1）。</p>
                <p>次のように定める。</p>
                <BlockMath math="g(x) = \sum_i \rho_i(x)\, f(p_i)" />
                <p>この和は局所有限なので滑らかである。各 <InlineMath math="x" /> について、<InlineMath math="\rho_i(x) \ne 0" /> となる <InlineMath math="i" /> では <InlineMath math="x \in V_{p_i}" /> なので、<InlineMath math="|f(p_i) - f(x)| < \varepsilon(p_i)/4 < \varepsilon(x)/2" /> である。<InlineMath math="\sum \rho_i(x) = 1" /> より、次を得る。</p>
                <BlockMath math="\begin{aligned} |g(x) - f(x)| &\le \sum_i \rho_i(x)\, |f(p_i) - f(x)| \\ &< \frac{\varepsilon(x)}{2} < \varepsilon(x) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">近似の具体例として、滑らかでない関数を滑らかな関数で近似してみます。</p>

            <ContentBox type="example" title="Example 2.4-1 (絶対値関数の近似)">
                <p><InlineMath math="f : \mathbb{R} \to \mathbb{R}" />、<InlineMath math="f(x) = |x|" /> は、<InlineMath math="x = 0" /> で滑らかでない。Lemma 2.4-1 の構成（<InlineMath math="\varepsilon" /> を定数 <InlineMath math="\varepsilon_0" /> にとる）により、<InlineMath math="g(x) = \sqrt{x^2 + \varepsilon_0^2/4}" /> のような滑らかな関数が、<InlineMath math="||x| - g(x)| \le \varepsilon_0/2" />（すべての <InlineMath math="x" />）を満たす近似として得られる。実際、<InlineMath math="g(x)^2 - x^2 = \varepsilon_0^2/4" /> より <InlineMath math="g(x) - |x| = \dfrac{\varepsilon_0^2/4}{g(x) + |x|} \le \dfrac{\varepsilon_0^2/4}{\varepsilon_0/2} = \dfrac{\varepsilon_0}{2}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホイットニー近似定理</h2>

            <p className="leading-relaxed">値域が多様体 <InlineMath math="N" /> のときは、<InlineMath math="N" /> を <InlineMath math="\mathbb{R}^k" /> に埋め込み、管状近傍のレトラクションで、近似を <InlineMath math="N" /> の中に押し戻します。以下、<InlineMath math="N" /> は、コンパクトな多様体であるか、<InlineMath math="\mathbb{R}^k" /> の開集合であるものとします（任意の多様体は、<InlineMath math="\mathbb{R}^{2n+1}" /> に閉部分多様体として埋め込めますが、本書ではコンパクトな場合を扱いました。§2.5 参照）。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (ホイットニー近似定理)">
                <p><InlineMath math="M" /> を境界のない滑らかな多様体、<InlineMath math="N" /> を、コンパクトな多様体、または <InlineMath math="\mathbb{R}^k" /> の開集合とし、<InlineMath math="f : M \to N" /> を連続写像とする。<InlineMath math="\mathrm{dist}" /> を、<InlineMath math="N \subset \mathbb{R}^k" /> の埋め込みから定まる、<InlineMath math="\mathbb{R}^k" /> のユークリッド距離とする。このとき、次が成り立つ。</p>
                <p>(1) 任意の連続関数 <InlineMath math="\varepsilon : M \to (0, \infty)" /> に対し、滑らかな写像 <InlineMath math="g : M \to N" /> で、すべての <InlineMath math="x" /> について <InlineMath math="\mathrm{dist}(g(x), f(x)) < \varepsilon(x)" /> を満たすものが存在する。</p>
                <p>(2) <InlineMath math="f" /> が、閉集合 <InlineMath math="A \subset M" /> の開近傍で滑らかならば、<InlineMath math="g" /> を、<InlineMath math="A" /> 上で <InlineMath math="g = f" /> となるようにとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="N" /> がコンパクトな場合を示す。Theorem 2.1-1 より <InlineMath math="N \subset \mathbb{R}^k" /> と埋め込み、Theorem 2.3-1 と Corollary 2.3-1 より、管状近傍 <InlineMath math="U \supset N" /> と、滑らかなレトラクション <InlineMath math="r : U \to N" /> をとる。<InlineMath math="N" /> は <InlineMath math="U" /> に含まれるコンパクト集合なので、<InlineMath math="\delta > 0" /> があって、<InlineMath math="N" /> から距離 <InlineMath math="\delta" /> 未満の点はすべて <InlineMath math="U" /> に含まれる。<InlineMath math="r" /> は、<InlineMath math="\{y : \mathrm{dist}(y, N) \le \delta/2\}" /> 上で一様連続なので、ある <InlineMath math="\eta \le \delta/2" /> があって、<InlineMath math="N" /> の点 <InlineMath math="y_0" /> と、<InlineMath math="|y - y_0| < \eta" /> の点 <InlineMath math="y" /> について <InlineMath math="|r(y) - y_0| < \varepsilon_0" /> となる（<InlineMath math="\varepsilon_0" /> は与えられた精度）。</p>
                <p>(1) <InlineMath math="f : M \to N \subset \mathbb{R}^k" /> を、<InlineMath math="\mathbb{R}^k" /> に値をもつ連続写像とみる。<InlineMath math="\varepsilon' = \min(\varepsilon, \eta)" /> は連続関数である。Lemma 2.4-1 より、滑らかな <InlineMath math="g_0 : M \to \mathbb{R}^k" /> で <InlineMath math="|g_0 - f| < \varepsilon'" /> となるものがとれる。すると <InlineMath math="g_0(x) \in U" /> で、<InlineMath math="g = r \circ g_0 : M \to N" /> は滑らかである。<InlineMath math="r(f(x)) = f(x)" /> なので、<InlineMath math="|g(x) - f(x)| = |r(g_0(x)) - r(f(x))| < \varepsilon(x)" /> となる（<InlineMath math="r" /> の一様連続性の選び方による。必要なら <InlineMath math="\eta" /> を小さくとり直す）。</p>
                <p>(2) <InlineMath math="f" /> が、<InlineMath math="A" /> の開近傍 <InlineMath math="O" /> で滑らかであるとする。切断関数 <InlineMath math="\beta : M \to [0, 1]" /> を、<InlineMath math="A" /> の近傍で <InlineMath math="1" />、台が <InlineMath math="O" /> に含まれるものとする（4-6 多様体論 の Corollary 1.5-1）。(1) の <InlineMath math="g_0" /> から、<InlineMath math="g_1 = \beta f + (1 - \beta) g_0" /> を作る。<InlineMath math="\beta f" /> は、<InlineMath math="O" /> の外で <InlineMath math="0" /> とすれば滑らかなので、<InlineMath math="g_1" /> は滑らかで、<InlineMath math="|g_1 - f| = (1 - \beta)|g_0 - f| < \varepsilon'" /> を満たす。<InlineMath math="g = r \circ g_1" /> とすると、(1) と同様に評価でき、<InlineMath math="A" /> 上では <InlineMath math="g_1 = f \in N" /> なので、<InlineMath math="g = r(f) = f" /> である。</p>
                <p><InlineMath math="N" /> が <InlineMath math="\mathbb{R}^k" /> の開集合の場合は、レトラクションを使う必要がない。<InlineMath math="\varepsilon'(x) = \min(\varepsilon(x),\ \mathrm{dist}(f(x), \mathbb{R}^k \setminus N)/2)" /> は連続な正の関数で、Lemma 2.4-1 で得た <InlineMath math="g_0" /> は、<InlineMath math="N" /> に値をもつ。(2) は、同じ <InlineMath math="g_1" /> のとり方による（<InlineMath math="N" /> が開集合なので、<InlineMath math="g_1" /> も <InlineMath math="N" /> に値をもつ）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な状況で定理の主張を確かめます。</p>

            <ContentBox type="example" title="Example 2.4-2 (円周への連続写像の近似)">
                <p>連続写像 <InlineMath math="f : S^1 \to S^1" /> を考える。<InlineMath math="S^1 \subset \mathbb{C} = \mathbb{R}^2" /> とし、<InlineMath math="g_0" /> を、<InlineMath math="|g_0 - f| < 1/2" /> を満たす滑らかな <InlineMath math="\mathbb{C}" /> 値関数（Lemma 2.4-1）とする。すると <InlineMath math="|g_0| > 1/2" /> で、<InlineMath math="g = g_0 / |g_0|" /> は、滑らかな <InlineMath math="S^1" /> への写像で、<InlineMath math="r(y) = y/|y|" /> によるレトラクション（Example 2.3-3）に一致する。この <InlineMath math="g" /> が、<InlineMath math="f" /> を近似する滑らかな写像である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピー的近似</h2>

            <p className="leading-relaxed">近似定理を、ホモトピーに適用すると、連続のホモトピー類と、滑らかなホモトピー類が一致することがわかります。これにより、写像度などの位相的な量を、滑らかな写像で計算できます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (滑らかなホモトピーによる近似)">
                <p><InlineMath math="M, N" /> を Theorem 2.4-1 の仮定を満たす多様体とし、<InlineMath math="f_0, f_1 : M \to N" /> を滑らかな写像とする。<InlineMath math="f_0" /> と <InlineMath math="f_1" /> が連続写像としてホモトピックならば、滑らかなホモトピー <InlineMath math="H : M \times [0, 1] \to N" /> で、<InlineMath math="H(\cdot, 0) = f_0" />、<InlineMath math="H(\cdot, 1) = f_1" /> を満たすものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連続なホモトピー <InlineMath math="H_0 : M \times [0, 1] \to N" /> をとる。連続関数 <InlineMath math="\sigma : [0, 1] \to [0, 1]" /> を、<InlineMath math="t \le 1/3" /> で <InlineMath math="0" />、<InlineMath math="t \ge 2/3" /> で <InlineMath math="1" /> となるようにとり、<InlineMath math="H_1(x, t) = H_0(x, \sigma(t))" /> とすると、これは <InlineMath math="t \le 1/3" /> で <InlineMath math="f_0" />、<InlineMath math="t \ge 2/3" /> で <InlineMath math="f_1" /> に等しい連続なホモトピーである。<InlineMath math="H_1" /> を <InlineMath math="M \times \mathbb{R}" /> に、<InlineMath math="t < 0" /> で <InlineMath math="f_0" />、<InlineMath math="t > 1" /> で <InlineMath math="f_1" /> として拡張する。</p>
                <p>閉集合 <InlineMath math="A = M \times ((-\infty, 1/3] \cup [2/3, \infty))" /> の開近傍で、<InlineMath math="H_1" /> は滑らか（<InlineMath math="f_0" /> または <InlineMath math="f_1" /> に <InlineMath math="t" /> によらずに等しい）である。Theorem 2.4-1 (2) を、多様体 <InlineMath math="M \times \mathbb{R}" /> と写像 <InlineMath math="H_1" /> に適用して、滑らかな <InlineMath math="H : M \times \mathbb{R} \to N" /> で、<InlineMath math="A" /> 上で <InlineMath math="H = H_1" /> となるものを得る。<InlineMath math="H|_{M \times [0, 1]}" /> が求めるホモトピーで、<InlineMath math="H(\cdot, 0) = f_0" />、<InlineMath math="H(\cdot, 1) = f_1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、滑らかな世界と連続な世界が、ホモトピー類のレベルで一致することが従います。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (ホモトピー類の一致)">
                <p><InlineMath math="M, N" /> を Theorem 2.4-1 の仮定を満たす多様体とする。<InlineMath math="M" /> から <InlineMath math="N" /> への、滑らかな写像の滑らかなホモトピー類の集合から、連続写像の連続なホモトピー類の集合への自然な写像は、全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>滑らかな写像は連続なので、自然な写像（類を類に移す）は定義される。全射性は、Theorem 2.4-1 (1) による。任意の連続写像 <InlineMath math="f" /> は、<InlineMath math="f" /> に十分近い滑らかな <InlineMath math="g" /> でホモトピックである（<InlineMath math="g(x)" /> と <InlineMath math="f(x)" /> が、管状近傍のファイバーの中の凸な線分で結ばれることによる：<InlineMath math="H(x, t) = r((1-t) f(x) + t g_0(x))" />）。単射性は、Theorem 2.4-2 による：連続写像としてホモトピックな2つの滑らかな写像は、滑らかなホモトピーで結ばれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この系を、円周から円周への写像に適用します。</p>

            <ContentBox type="example" title="Example 2.4-3 (円周への写像のホモトピー類)">
                <p><InlineMath math="M = S^1" />、<InlineMath math="N = S^1" /> のとき、滑らかな写像の滑らかなホモトピー類は、連続写像のホモトピー類と1対1に対応する。連続写像のホモトピー類は、写像度（4-9 代数的トポロジー の Definition 4.3-1）で分類され、<InlineMath math="\mathbb{Z}" /> と対応する。したがって、滑らかな写像 <InlineMath math="z \mapsto z^k" /> が、各ホモトピー類の代表元になる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、近似定理の位置づけを確認します。</p>

            <ContentBox type="remark" title="近似定理の役割と制限">
                <p>ホイットニー近似定理によって、微分トポロジーの議論では、連続写像を滑らかな写像に置き換えて構いません。この結果、写像度、交差数、コボルディズム群などの位相的な量が、滑らかな写像を用いて計算できます（第4章以降）。この定理は、定義域の次元や、値域の形によらず成り立つ点が重要です。一方、「近似する写像」に条件をつけることはできます。たとえば、ホモトピー類を保ちつつ、横断性を課す（§1.4）ことや、はめ込みや埋め込みに近似する（§2.1、§2.2）ことは、次元に関する条件のもとで可能で、これが一般の位置の議論の中心になります。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連続写像 <InlineMath math="M \to \mathbb{R}^k" /> は、1の分割を用いて、各点で指定した精度の滑らかな写像で近似できる。</li>
                    <li>ホイットニー近似定理：値域が多様体のときは、管状近傍のレトラクションで、近似を値域に押し戻す。閉集合の近傍で滑らかなときは、そこでは変えずに近似できる。</li>
                    <li>連続写像としてホモトピックな滑らかな写像は、滑らかなホモトピーで結ばれる。したがって、滑らかなホモトピー類と連続なホモトピー類は一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
