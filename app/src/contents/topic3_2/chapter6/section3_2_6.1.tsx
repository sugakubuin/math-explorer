import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_1_1 } from '../figures/Figures';

export default function LaurentExpansion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 5 では、円板上の正則関数がテイラー級数に展開されることを見ました。本章では、<InlineMath math="1/z" /> や <InlineMath math="e^{1/z}" /> のように1点で正則でない関数を調べます。そのような関数は、点のまわりの円環の上で、負の冪も含む級数に展開されます。本節ではこのローラン展開を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">テイラー展開は、中心の近くで正則な関数にしか使えません。中心で関数が定義できないときには、<InlineMath math="(z - c)^{-1}" /> のような負の冪を許すことで、同じような展開が可能になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ローラン展開</h2>

            <p className="leading-relaxed">実数の場合と違って、展開の中心は定義域に含まれていなくてもかまいません。必要なのは、中心のまわりを一周できる範囲で関数が正則であることです。そのような範囲がどのような形をしているかを、まず言葉にします。</p>

            <p>
                まず、展開を考える領域と、負の冪を含む級数の収束を定めます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (円環領域と両側級数)">
                <p><InlineMath math="c \in \mathbb{C}" />、<InlineMath math="0 \le r < R \le \infty" /> に対し</p>
                <BlockMath math="A(c; r, R) = \{z \mid r < |z - c| < R\}" />
                <p className="mt-2">を<b>円環領域（annulus）</b>という。<InlineMath math="r = 0" /> のときは中心を除いた円板（穴あき円板）である。両側に無限に続く級数 <InlineMath math="\displaystyle \sum_{n=-\infty}^{\infty} c_n (z - c)^n" /> が点 <InlineMath math="z" /> で収束するとは、2つの級数 <InlineMath math="\displaystyle \sum_{n=0}^{\infty} c_n (z - c)^n" /> と <InlineMath math="\displaystyle \sum_{n=1}^{\infty} c_{-n}(z - c)^{-n}" /> がともに収束することをいい、その和を2つの和の合計と定める。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (両側級数の収束域)">
                <p><InlineMath math="\displaystyle \sum_{n=0}^{\infty} z^n/2^n" /> は等比級数なので <InlineMath math="|z| < 2" /> で収束し、<InlineMath math="\displaystyle \sum_{n=1}^{\infty} z^{-n} = \sum (1/z)^n" /> は <InlineMath math="|1/z| < 1" />、すなわち <InlineMath math="|z| > 1" /> で収束する。したがって両側級数 <InlineMath math="\displaystyle \sum_{n \ge 0} z^n/2^n + \sum_{n \ge 1} z^{-n}" /> は円環 <InlineMath math="A(0; 1, 2)" /> で収束し、和は</p>
                <BlockMath math="\frac{1}{1 - z/2} + \frac{1/z}{1 - 1/z} = \frac{2}{2 - z} + \frac{1}{z - 1}" />
                <p className="mt-2">である。この和は <InlineMath math="z = 1" /> と <InlineMath math="z = 2" /> で正則でなく、円環の内側と外側の境界に特異点がある。</p>

            </ContentBox>

            <p className="leading-relaxed">両側の級数は、非負冪の部分が円の内側で、負冪の部分が円の外側で収束します。両方が同時に収束する範囲が、ドーナツ形の円環になるわけです。</p>

            <p>
                逆に、円環上の正則関数はこのような級数で表されます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (ローラン展開)">
                <p><InlineMath math="f" /> を円環 <InlineMath math="A = A(c; r, R)" /> 上の正則関数とする。このとき、すべての <InlineMath math="z \in A" /> について</p>
                <BlockMath math="\begin{aligned} f(z) &= \sum_{n=-\infty}^{\infty} c_n (z - c)^n, \\ c_n &= \frac{1}{2\pi i}\oint_{|\zeta - c| = \rho} \frac{f(\zeta)}{(\zeta - c)^{n+1}}\,d\zeta \quad (n \in \mathbb{Z}) \end{aligned}" />
                <p className="mt-2">が成り立つ。ここで <InlineMath math="\rho" /> は <InlineMath math="r < \rho < R" /> を満たす任意の数であり、<InlineMath math="c_n" /> は <InlineMath math="\rho" /> によらない。さらに、<InlineMath math="A" /> 上で <InlineMath math="f(z) = \sum d_n (z - c)^n" /> と収束する両側級数で表されれば、すべての <InlineMath math="n" /> で <InlineMath math="d_n = c_n" /> である。この級数を <InlineMath math="f" /> の<b>ローラン展開（Laurent expansion）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="c_n" /> が <InlineMath math="\rho" /> によらないことを示す。<InlineMath math="r < \rho_1 < \rho_2 < R" /> なら、<InlineMath math="H(t, s) = c + ((1 - s)\rho_1 + s\rho_2)e^{2\pi it}" /> は2つの円周を結ぶ <InlineMath math="A" /> 内の閉曲線のホモトピーであり、<InlineMath math="f(\zeta)/(\zeta - c)^{n+1}" /> は <InlineMath math="A" /> 上で正則なので、Theorem 4.4-1 より2つの円周上の積分は等しい。</p>
                <p className="mt-2"><InlineMath math="z \in A" /> を固定し、<InlineMath math="r < r_1 < |z - c| < r_2 < R" /> をとって、<InlineMath math="C_1" />、<InlineMath math="C_2" /> をそれぞれ半径 <InlineMath math="r_1" />、<InlineMath math="r_2" /> の正の向きの円周とする。<InlineMath math="g(\zeta) = (f(\zeta) - f(z))/(\zeta - z)" />（<InlineMath math="\zeta \neq z" />）、<InlineMath math="g(z) = f'(z)" /> とおくと、Corollary 5.1-2 の証明と同様に <InlineMath math="g" /> は <InlineMath math="A" /> 上で正則である。上と同じホモトピーにより <InlineMath math="\displaystyle \oint_{C_2} g\,d\zeta = \oint_{C_1} g\,d\zeta" /> である。Proposition 4.4-2 より <InlineMath math="n(C_2, z) = 1" />、<InlineMath math="n(C_1, z) = 0" /> なので、この等式を書き直すと</p>
                <BlockMath math="f(z) = \frac{1}{2\pi i}\oint_{C_2} \frac{f(\zeta)}{\zeta - z}\,d\zeta - \frac{1}{2\pi i}\oint_{C_1} \frac{f(\zeta)}{\zeta - z}\,d\zeta" />
                <p className="mt-2">を得る。右辺第1項は、Lemma 5.1-1 より <InlineMath math="\displaystyle \sum_{n \ge 0} c_n (z - c)^n" /> に等しい。第2項については、<InlineMath math="\zeta \in C_1" /> に対し <InlineMath math="|(\zeta - c)/(z - c)| = r_1/|z - c| < 1" /> なので</p>
                <BlockMath math="-\frac{1}{\zeta - z} = \frac{1}{(z - c) - (\zeta - c)} = \sum_{k=0}^{\infty} \frac{(\zeta - c)^k}{(z - c)^{k+1}}" />
                <p className="mt-2">であり、この級数に <InlineMath math="f(\zeta)" /> を掛けたものは M 判定法により <InlineMath math="C_1" /> 上で一様収束する。Proposition 4.1-3 より項別に積分すると、<InlineMath math="k = n - 1" /> として</p>
                <BlockMath math="\begin{aligned} &-\frac{1}{2\pi i}\oint_{C_1} \frac{f(\zeta)}{\zeta - z}\,d\zeta \\ &\quad = \sum_{n=1}^{\infty}\left(\frac{1}{2\pi i}\oint_{C_1} f(\zeta)(\zeta - c)^{n-1}\,d\zeta\right)(z - c)^{-n} \\ &\quad = \sum_{n=1}^{\infty} c_{-n}(z - c)^{-n} \end{aligned}" />
                <p className="mt-2">となる。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="f = \sum d_n (z - c)^n" /> が <InlineMath math="A" /> 上で収束するとする。非負冪の部分は <InlineMath math="|z - c| < R" /> のすべての点で収束する冪級数なので、Proposition 2.3-2 より収束半径は <InlineMath math="R" /> 以上である。負冪の部分は <InlineMath math="w = 1/(z - c)" /> の冪級数として <InlineMath math="|w| < 1/r" /> で収束する。したがって <InlineMath math="r < \rho < R" /> なら、両方の部分は円周 <InlineMath math="|\zeta - c| = \rho" /> 上で一様収束する（Proposition 2.3-2 (2)）。<InlineMath math="(\zeta - c)^{-n-1}" /> を掛けて項別に積分すると、Example 4.1-2 より <InlineMath math="(\zeta - c)^{-1}" /> の項だけが残り、<InlineMath math="\oint f(\zeta)(\zeta - c)^{-n-1}\,d\zeta = 2\pi i\,d_n" /> となる。よって <InlineMath math="d_n = c_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">係数は、円環の中の円周に沿った積分で与えられ、どの半径の円を選んでも同じ値になります。展開が一通りに定まるので、実際には、既知の級数を組み合わせるなど、求めやすい方法で得た展開がそのままローラン展開になります。</p>

            <p>
                ローラン展開の負冪の部分と非負冪の部分には名前がついています。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (主要部と正則部)">
                <p>ローラン展開 <InlineMath math="\displaystyle f(z) = \sum_{n=-\infty}^{\infty} c_n (z - c)^n" /> において、<InlineMath math="\displaystyle \sum_{n=1}^{\infty} c_{-n}(z - c)^{-n}" /> を<b>主要部（principal part）</b>、<InlineMath math="\displaystyle \sum_{n=0}^{\infty} c_n (z - c)^n" /> を<b>正則部（regular part）</b>という。正則部は <InlineMath math="D(c, R)" /> 上で正則な関数を表し、主要部は <InlineMath math="|z - c| > r" /> で正則な関数を表す。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (主要部の例)">
                <p><InlineMath math="e^z = \sum z^n/n!" /> を <InlineMath math="z^2" /> で割ると、<InlineMath math="0 < |z| < \infty" /> で</p>
                <BlockMath math="\frac{e^z}{z^2} = \frac{1}{z^2} + \frac{1}{z} + \frac{1}{2} + \frac{z}{6} + \frac{z^2}{24} + \cdots" />
                <p className="mt-2">であり、一意性によりこれがローラン展開である。主要部は <InlineMath math="1/z^2 + 1/z" /> の2項である。一方 <InlineMath math="\displaystyle e^{1/z} = \sum_{n=0}^{\infty} z^{-n}/n! = 1 + 1/z + 1/(2z^2) + \cdots" /> は <InlineMath math="0 < |z| < \infty" /> でのローラン展開であり、主要部は無限に多くの項をもつ。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (円環によって異なる展開)">
                <p><InlineMath math="f(z) = 1/(z(z - 1))" /> は <InlineMath math="z = 0, 1" /> を除いて正則である。円環 <InlineMath math="0 < |z| < 1" /> では、<InlineMath math="\displaystyle 1/(z - 1) = -\sum_{n \ge 0} z^n" /> より</p>
                <BlockMath math="f(z) = -\frac{1}{z}\sum_{n=0}^{\infty} z^n = -\frac{1}{z} - 1 - z - z^2 - \cdots" />
                <p className="mt-2">である。円環 <InlineMath math="|z| > 1" /> では、<InlineMath math="\displaystyle 1/(z - 1) = (1/z)/(1 - 1/z) = \sum_{n \ge 1} z^{-n}" /> より</p>
                <BlockMath math="f(z) = \sum_{n=2}^{\infty} z^{-n} = \frac{1}{z^2} + \frac{1}{z^3} + \cdots" />
                <p className="mt-2">である。同じ関数でも、円環が異なればローラン展開は異なる。</p>

            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>円環によって異なるローラン展開。<InlineMath math="f(z)=1/(z(z-1))" /> は、円環 <InlineMath math="0<|z|<1" /> と <InlineMath math="|z|>1" /> で異なる展開をもつ。</>}>
                <Fig6_1_1 />
            </Figure>

            <p>
                例からわかるように、ローラン係数を積分公式で計算する必要はほとんどありません。
            </p>

            <ContentBox type="remark" title="ローラン係数の求め方">
                <p>Theorem 6.1-1 の積分公式は係数の存在と一意性を保証するためのもので、実際の計算には向きません。実用上は、等比級数や既知のテイラー展開を組み合わせて、何らかの方法で円環上で収束する両側級数を作ります。一意性により、それが求めるローラン展開です。たとえば <InlineMath math="\sin z/z^4 = 1/z^3 - 1/(6z) + z/120 - \cdots" /> は、<InlineMath math="\sin z" /> のテイラー展開を <InlineMath math="z^4" /> で割るだけで得られます。逆に、積分公式を読み替えると、ローラン係数がわかれば積分の値がわかります。とくに <InlineMath math="c_{-1} = \frac{1}{2\pi i}\oint f\,d\zeta" /> であり、これが Chapter 7 の留数の考え方の出発点です。</p>

            </ContentBox>

            <p className="leading-relaxed">ローラン展開は、どの円環で考えるかを指定して初めて1つに定まります。特異点のすぐ近くでの展開は、次節で特異点を分類するための基礎になります。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円環 <InlineMath math="A(c; r, R)" /> 上の正則関数は、負の冪を含む両側級数 <InlineMath math="\displaystyle \sum_{n=-\infty}^{\infty} c_n (z - c)^n" /> に一意的に展開される。</li>
                    <li>係数は <InlineMath math="\displaystyle c_n = \frac{1}{2\pi i}\oint_{|\zeta - c| = \rho} f(\zeta)(\zeta - c)^{-n-1}\,d\zeta" /> で与えられ、半径 <InlineMath math="\rho" /> によらない。</li>
                    <li>負冪の部分を主要部、非負冪の部分を正則部という。</li>
                    <li>実際の係数は、等比級数や既知のテイラー展開を組み合わせて求める。同じ関数でも円環ごとに展開は異なる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
