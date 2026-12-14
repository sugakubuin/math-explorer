import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_3_1 } from '../figures/Figures';

export default function PointAtInfinity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                多項式 <InlineMath math="z^2" /> は <InlineMath math="|z| \to \infty" /> で無限に大きくなり、<InlineMath math="1/z" /> は <InlineMath math="0" /> に近づきます。このような「無限遠での振る舞い」を、無限遠点という1点を付け加えることで、特異点の言葉で扱えるようにします。本節では、複素平面に無限遠点を加えたリーマン球面を導入し、無限遠点での正則性と特異性を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">平面の上で遠くへ向かう方向は無数にありますが、それらをすべて同じ1点に向かうとみなします。そうすると、遠方での振る舞いを、有限の点の場合と同じ言葉で述べられるようになります。</p>
            <p className="leading-relaxed">そのための模型として、球面を使います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン球面</h2>

            <p>
                複素平面に1点 <InlineMath math="\infty" /> を加え、それを球面の1点として実現します。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (拡張複素平面とリーマン球面)">
                <p><InlineMath math="\mathbb{C}" /> に1点 <InlineMath math="\infty" /> を付け加えた集合 <InlineMath math="\hat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}" /> を<b>拡張複素平面（extended complex plane）</b>といい、<InlineMath math="\infty" /> を<b>無限遠点（point at infinity）</b>という。<InlineMath math="R > 0" /> に対し <InlineMath math="\{|z| > R\} \cup \{\infty\}" /> を <InlineMath math="\infty" /> の近傍とし、<InlineMath math="|z_n| \to \infty" /> のとき <InlineMath math="z_n \to \infty" /> と定める。単位球面 <InlineMath math="S^2 = \{(x_1, x_2, x_3) \mid x_1^2 + x_2^2 + x_3^2 = 1\}" /> の北極を <InlineMath math="N = (0, 0, 1)" /> とし、<InlineMath math="N" /> 以外の点 <InlineMath math="P = (x_1, x_2, x_3)" /> に、<InlineMath math="N" /> と <InlineMath math="P" /> を通る直線が平面 <InlineMath math="x_3 = 0" />（複素平面と見なす）と交わる点</p>
                <BlockMath math="z = \frac{x_1 + ix_2}{1 - x_3}" />
                <p className="mt-2">を対応させ、<InlineMath math="N" /> に <InlineMath math="\infty" /> を対応させる。この対応を<b>立体射影（stereographic projection）</b>といい、これによって <InlineMath math="\hat{\mathbb{C}}" /> と同一視した <InlineMath math="S^2" /> を<b>リーマン球面（Riemann sphere）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (立体射影の計算)">
                <p><InlineMath math="z = (x_1 + ix_2)/(1 - x_3)" /> なら <InlineMath math="|z|^2 = (x_1^2 + x_2^2)/(1 - x_3)^2 = (1 - x_3^2)/(1 - x_3)^2 = (1 + x_3)/(1 - x_3)" /> であり、これを <InlineMath math="x_3" /> について解くと逆写像</p>
                <BlockMath math="\begin{aligned} x_3 &= \frac{|z|^2 - 1}{|z|^2 + 1}, \\ x_1 + ix_2 &= z(1 - x_3) = \frac{2z}{|z|^2 + 1} \end{aligned}" />
                <p className="mt-2">を得る。<InlineMath math="z = 0" /> には南極 <InlineMath math="(0, 0, -1)" /> が、<InlineMath math="z = i" /> には <InlineMath math="(0, 1, 0)" /> が対応する。<InlineMath math="|z| = 1" /> なら <InlineMath math="x_3 = 0" /> なので単位円周は赤道に対応し、単位円板の内部は南半球に、外部は北半球に対応する。<InlineMath math="|z| \to \infty" /> のとき <InlineMath math="x_3 \to 1" /> であり、対応する点は北極 <InlineMath math="N" /> に近づく。</p>

            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>立体射影の断面。南極は <InlineMath math="z=0" />、点 <InlineMath math="(0,1,0)" /> は <InlineMath math="z=i" />、北極は無限遠点に対応し、単位円周は赤道に対応する。</>}>
                <Fig6_3_1 />
            </Figure>

            <p>
                立体射影によって、無限遠点は球面上のふつうの1点になります。
            </p>

            <ContentBox type="remark" title="1点コンパクト化">
                <p><InlineMath math="\mathbb{C}" /> はコンパクトではありませんが、<InlineMath math="\hat{\mathbb{C}}" /> はコンパクトな球面 <InlineMath math="S^2" /> と同一視されます。<InlineMath math="\mathbb{C}" /> の有界でない点列も、<InlineMath math="\hat{\mathbb{C}}" /> の中では <InlineMath math="\infty" /> に収束する部分列か、<InlineMath math="\mathbb{C}" /> の点に収束する部分列をもちます。このように1点を付け加えてコンパクトにする操作を1点コンパクト化といいます。球面の上では、<InlineMath math="z \to \infty" /> は北極に近づくことであり、どの方向に遠ざかっても同じ1点に近づくことになります。§8.2 で扱うメビウス変換は、<InlineMath math="\hat{\mathbb{C}}" /> からそれ自身への全単射として自然に理解されます。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球面という形にすると、無限遠点のまわりも他の点のまわりと同じように見えます。次に、この点の近くでの関数の性質を定義します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">無限遠点での正則性と特異性</h2>

            <p>
                <InlineMath math="z \to \infty" /> を <InlineMath math="w = 1/z \to 0" /> に置き換えることで、<InlineMath math="\infty" /> での振る舞いを原点での振る舞いに帰着させます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-2 (無限遠点での振る舞い)">
                <p><InlineMath math="f" /> がある <InlineMath math="R > 0" /> について <InlineMath math="|z| > R" /> で正則であるとき、<InlineMath math="\infty" /> を <InlineMath math="f" /> の<b>孤立特異点</b>という。<InlineMath math="g(w) = f(1/w)" /> は <InlineMath math="0 < |w| < 1/R" /> で正則であり、<InlineMath math="w = 0" /> が <InlineMath math="g" /> の除去可能特異点、<InlineMath math="m" /> 位の極、真性特異点であるとき、それぞれ <InlineMath math="\infty" /> は <InlineMath math="f" /> の除去可能特異点、<InlineMath math="m" /> 位の極、真性特異点であるという。<InlineMath math="\infty" /> が除去可能特異点のとき <InlineMath math="\displaystyle f(\infty) = \lim_{z \to \infty} f(z)" /> と定め、<InlineMath math="f" /> は <InlineMath math="\infty" /> で<b>正則</b>であるという。さらに <InlineMath math="w = 0" /> が <InlineMath math="g" /> の <InlineMath math="m" /> 位の零点のとき、<InlineMath math="\infty" /> は <InlineMath math="f" /> の <InlineMath math="m" /> 位の零点であるという。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.3-2 (無限遠点の分類)">
                <p><InlineMath math="f(z) = z^2" /> なら <InlineMath math="g(w) = 1/w^2" /> なので、<InlineMath math="\infty" /> は2位の極である。<InlineMath math="f(z) = 1/z" /> なら <InlineMath math="g(w) = w" /> なので、<InlineMath math="\infty" /> で正則で <InlineMath math="f(\infty) = 0" /> であり、<InlineMath math="\infty" /> は単純零点である。<InlineMath math="f(z) = e^z" /> なら <InlineMath math="g(w) = e^{1/w}" /> なので、Example 6.2-2 より <InlineMath math="\infty" /> は真性特異点である。<InlineMath math="e^z" /> が実軸の正の方向では <InlineMath math="\infty" /> に、負の方向では <InlineMath math="0" /> に、虚軸に沿っては単位円周上を回ることは、真性特異点での激しい振る舞いの表れである。</p>

            </ContentBox>

            <p>
                整関数の場合、<InlineMath math="\infty" /> での特異点の種類から関数の形が決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (整関数の無限遠点)">
                <p><InlineMath math="f" /> を整関数とする。</p>
                <p className="mt-2">(1) <InlineMath math="\infty" /> が <InlineMath math="f" /> の除去可能特異点であるための必要十分条件は、<InlineMath math="f" /> が定数であることである。</p>
                <p className="mt-2">(2) <InlineMath math="\infty" /> が <InlineMath math="f" /> の <InlineMath math="m" /> 位の極であるための必要十分条件は、<InlineMath math="f" /> が <InlineMath math="m" /> 次多項式であることである。</p>
                <p className="mt-2">(3) 以上のどちらでもなければ、<InlineMath math="\infty" /> は <InlineMath math="f" /> の真性特異点である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.4-1（<InlineMath math="R = \infty" />）より、<InlineMath math="\displaystyle f(z) = \sum_{n \ge 0} a_n z^n" /> がすべての <InlineMath math="z" /> で成り立つ。したがって <InlineMath math="w \neq 0" /> で <InlineMath math="\displaystyle g(w) = f(1/w) = \sum_{n \ge 0} a_n w^{-n}" /> であり、これは <InlineMath math="0 < |w| < \infty" /> で収束する両側級数なので、Theorem 6.1-1 の一意性より <InlineMath math="g" /> の <InlineMath math="0" /> でのローラン展開である。その主要部は <InlineMath math="\displaystyle \sum_{n \ge 1} a_n w^{-n}" /> である。主要部が <InlineMath math="0" /> であることは <InlineMath math="a_n = 0" />（<InlineMath math="n \ge 1" />）、すなわち <InlineMath math="f" /> が定数であることと同値である。主要部の最高次が <InlineMath math="w^{-m}" /> であることは、<InlineMath math="a_m \neq 0" /> かつ <InlineMath math="n > m" /> で <InlineMath math="a_n = 0" />、すなわち <InlineMath math="f" /> が <InlineMath math="m" /> 次多項式であることと同値である。残りの場合は <InlineMath math="a_n \neq 0" /> となる <InlineMath math="n" /> が無限にあり、主要部は無限項なので真性特異点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (1) はリウヴィルの定理の言い換えでもあります。同じ考え方で、リーマン球面全体で有理型な関数を決定できます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 6.3-2 (<InlineMath math="\hat{\mathbb{C}}" /> 上の有理型関数)</span>}>
                <p><InlineMath math="f" /> を <InlineMath math="\mathbb{C}" /> 上の有理型関数とし、ある <InlineMath math="R > 0" /> について <InlineMath math="|z| > R" /> で正則で、<InlineMath math="\infty" /> が <InlineMath math="f" /> の除去可能特異点または極であるとする。このとき <InlineMath math="f" /> は有理関数である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> の極は <InlineMath math="\overline{D}(0, R)" /> に含まれ、<InlineMath math="\mathbb{C}" /> に集積点をもたない。極が無限個あれば、Theorem 1.4-1 よりそれらの点列は <InlineMath math="\overline{D}(0, R)" /> の点に集積するので、極は有限個 <InlineMath math="c_1, \ldots, c_k" /> である。<InlineMath math="c_j" /> での主要部を <InlineMath math="P_j(z)" /> とすると、これは <InlineMath math="1/(z - c_j)" /> の多項式で、<InlineMath math="c_j" /> 以外で正則であり、<InlineMath math="z \to \infty" /> で <InlineMath math="0" /> に近づく。<InlineMath math="g(w) = f(1/w)" /> の <InlineMath math="0" /> での主要部を <InlineMath math="\displaystyle \sum_{n=1}^{m} d_n w^{-n}" /> とし（<InlineMath math="\infty" /> が除去可能なら <InlineMath math="0" />）、<InlineMath math="\displaystyle Q(z) = \sum_{n=1}^{m} d_n z^n" /> とおく。</p>
                <BlockMath math="h(z) = f(z) - \sum_{j=1}^{k} P_j(z) - Q(z)" />
                <p className="mt-2">とおく。各 <InlineMath math="c_j" /> の近くで <InlineMath math="f - P_j" /> は主要部をもたず、他の項は正則なので、<InlineMath math="c_j" /> は <InlineMath math="h" /> の除去可能特異点である。これを除去すると <InlineMath math="h" /> は整関数である。また <InlineMath math="\displaystyle h(1/w) = (g(w) - \sum d_n w^{-n}) - \sum_j P_j(1/w)" /> であり、右辺の第1項は <InlineMath math="w = 0" /> で除去可能、第2項は <InlineMath math="w = 0" /> の近くで正則なので、<InlineMath math="h" /> は <InlineMath math="|z|" /> が十分大きいところで有界である。<InlineMath math="h" /> はコンパクトな閉円板上でも有界なので、有界な整関数であり、リウヴィルの定理より定数 <InlineMath math="C" /> である。よって <InlineMath math="f = C + \sum P_j + Q" /> は有理関数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明で用いた分解を、具体的な関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-3 (主要部による分解)">
                <p><InlineMath math="f(z) = (2z^3 + 1)/(z^2 - 1)" /> を考える。多項式の割り算より <InlineMath math="2z^3 + 1 = 2z(z^2 - 1) + 2z + 1" /> なので <InlineMath math="f(z) = 2z + (2z + 1)/(z^2 - 1)" /> である。さらに部分分数に分解すると</p>
                <BlockMath math="\frac{2z + 1}{(z - 1)(z + 1)} = \frac{3/2}{z - 1} + \frac{1/2}{z + 1}" />
                <p className="mt-2">である。したがって <InlineMath math="f" /> の極は <InlineMath math="1" /> と <InlineMath math="-1" />（ともに単純極、主要部は <InlineMath math="(3/2)/(z - 1)" /> と <InlineMath math="(1/2)/(z + 1)" />）と <InlineMath math="\infty" /> である。<InlineMath math="g(w) = f(1/w) = 2/w + (2/w + 1)/(1/w^2 - 1) = 2/w + w(2 + w)/(1 - w^2)" /> であり、第2項は <InlineMath math="w = 0" /> で正則なので、<InlineMath math="\infty" /> は単純極で主要部に対応する多項式は <InlineMath math="Q(z) = 2z" /> である。Theorem 6.3-2 の分解 <InlineMath math="f = C + 2z + (3/2)/(z - 1) + (1/2)/(z + 1)" /> で、定数は <InlineMath math="C = 0" /> である。</p>

            </ContentBox>

            <p className="leading-relaxed">無限遠点を含めて考えると、特異点が極だけの関数は有理関数に限られることがわかりました。関数の大域的な形が、特異点の情報だけで決まるのです。次の章では、特異点での情報を使って積分を計算します。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>拡張複素平面 <InlineMath math="\hat{\mathbb{C}} = \mathbb{C} \cup \{\infty\}" /> は、立体射影により単位球面（リーマン球面）と同一視される。</li>
                    <li><InlineMath math="\infty" /> での特異点の種類は、<InlineMath math="g(w) = f(1/w)" /> の <InlineMath math="w = 0" /> での種類で定める。</li>
                    <li>整関数は、<InlineMath math="\infty" /> が除去可能なら定数、<InlineMath math="m" /> 位の極なら <InlineMath math="m" /> 次多項式であり、それ以外では <InlineMath math="\infty" /> は真性特異点である。</li>
                    <li><InlineMath math="\infty" /> を含めて極しかもたない関数は有理関数であり、各極の主要部の和で表される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
