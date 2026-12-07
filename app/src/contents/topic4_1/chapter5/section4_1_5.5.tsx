import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DualOperatorAndClosedRange() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">行列の理論では、連立1次方程式 <InlineMath math="Ax = b" /> が解けるかどうかは、転置行列の核を調べればわかりました。本節では、この関係をバナッハ空間の作用素に広げます。鍵になるのは、値域が閉であるという条件です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対作用素</h2>
            <p className="leading-relaxed">作用素 <InlineMath math="T : X \to Y" /> は、<InlineMath math="Y" /> の汎関数を <InlineMath math="X" /> の汎関数に引き戻します。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (双対作用素)">
                <p><InlineMath math="T \in B(X,Y)" /> に対し、<InlineMath math="T^* : Y^* \to X^*" /> を</p>
                <BlockMath math="(T^* g)(x) = g(Tx) \qquad (g \in Y^*, \, x \in X)" />
                <p>で定め、<InlineMath math="T" /> の<b>双対作用素（dual operator）</b>、または<b>共役作用素</b>という。<InlineMath math="T'" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (シフトの双対)">
                <p><InlineMath math="\ell^p" />（<InlineMath math="p<\infty" />）の右シフト <InlineMath math="S_r" /> に対し、<InlineMath math="a \in \ell^q = (\ell^p)^*" /> をとると</p>
                <BlockMath math="f_a(S_r x) = \sum_{n \ge 1} a_{n+1} x_n" />
                <p>なので <InlineMath math="S_r^* a = (a_2, a_3, \ldots)" />、すなわち左シフトである。行列の場合の <InlineMath math="T^*" /> は転置行列にあたる。</p>
            </ContentBox>
            <p className="leading-relaxed">双対作用素は、もとの作用素と同じ大きさをもちます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (双対作用素の基本性質)">
                <p><InlineMath math="T \in B(X,Y)" /> に対し <InlineMath math="T^* \in B(Y^*, X^*)" /> で、次が成り立つ。</p>
                <BlockMath math="\|T^*\| = \|T\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|(T^*g)(x)| \le \|g\|\,\|T\|\,\|x\|" /> より <InlineMath math="\|T^*\| \le \|T\|" /> である。<InlineMath math="x" /> に対し Corollary 4.2-1 (2) を使うと</p>
                <BlockMath math="\|Tx\| = \max_{\|g\| \le 1} |(T^*g)(x)| \le \|T^*\|\,\|x\|" />
                <p>となるので <InlineMath math="\|T\| \le \|T^*\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">核と値域の間には、行列の場合と同じ直交の関係があります。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (核と値域の関係)">
                <p><InlineMath math="T \in B(X,Y)" /> に対して、次が成り立つ。</p>
                <p>(1) 次の2つの等式がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Ker}\, T^* &= (\mathrm{Ran}\, T)^\perp, \\ \mathrm{Ker}\, T &= {}^\perp(\mathrm{Ran}\, T^*) \end{aligned}" />
                <p>(2) 値域の閉包は次で与えられる。</p>
                <BlockMath math="\overline{\mathrm{Ran}\, T} = {}^\perp(\mathrm{Ker}\, T^*)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="T^*g = 0" /> は、すべての <InlineMath math="x" /> で <InlineMath math="g(Tx) = 0" /> と同値である。<InlineMath math="Tx = 0" /> は、すべての <InlineMath math="g" /> で <InlineMath math="(T^*g)(x) = g(Tx) = 0" /> と同値である（Corollary 4.2-1 (3)）。</p>
                <p>(2) (1) の第1式と Proposition 5.1-1 より <InlineMath math="{}^\perp(\mathrm{Ker}\,T^*) = {}^\perp((\mathrm{Ran}\,T)^\perp) = \overline{\mathrm{Ran}\,T}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(2) から、方程式 <InlineMath math="Tx = y" /> の解の存在には <InlineMath math="y \in {}^\perp(\mathrm{Ker}\,T^*)" /> が必要です。これが十分でもあるのは、値域が閉のときです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉値域定理</h2>
            <p className="leading-relaxed">値域が閉であることは、双対の側にもそのまま移ります。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (閉値域定理)">
                <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T \in B(X,Y)" /> とする。次は同値である。</p>
                <p>(1) <InlineMath math="\mathrm{Ran}\, T" /> は閉である。</p>
                <p>(2) <InlineMath math="\mathrm{Ran}\, T^*" /> は閉である。</p>
                <p>(3)</p>
                <BlockMath math="\mathrm{Ran}\, T = {}^\perp(\mathrm{Ker}\, T^*)" />
                <p>が成り立つ。</p>
                <p>(4)</p>
                <BlockMath math="\mathrm{Ran}\, T^* = (\mathrm{Ker}\, T)^\perp" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (3) の同値は Proposition 5.5-1 (2) である。(4) ならば (2) は、零化空間が閉であることによる。</p>
                <p>(1) ならば (4)：<InlineMath math="\mathrm{Ran}\,T^* \subset (\mathrm{Ker}\,T)^\perp" /> は常に成り立つ。<InlineMath math="f \in (\mathrm{Ker}\,T)^\perp" /> とし、<InlineMath math="Z = \mathrm{Ran}\,T" /> 上で <InlineMath math="h(Tx) = f(x)" /> と定める。<InlineMath math="f" /> が核で <InlineMath math="0" /> なので well-defined である。<InlineMath math="Z" /> はバナッハ空間なので、Corollary 4.4-1 より <InlineMath math="y \in Z" /> に対し <InlineMath math="Tx = y" />、<InlineMath math="\|x\| \le C\|y\|" /> となる <InlineMath math="x" /> がとれ、<InlineMath math="|h(y)| \le \|f\|C\|y\|" /> となる。<InlineMath math="h" /> を <InlineMath math="g \in Y^*" /> に延長すれば <InlineMath math="T^*g = f" /> である。</p>
                <p>(2) ならば (1)：<InlineMath math="Z = \overline{\mathrm{Ran}\,T}" /> とし、<InlineMath math="S : X \to Z" /> を <InlineMath math="Sx = Tx" /> とする。Theorem 4.1-2 より <InlineMath math="Z^*" /> の元は <InlineMath math="Y^*" /> の元の制限なので、<InlineMath math="\mathrm{Ran}\,S^* = \mathrm{Ran}\,T^*" /> は閉である。<InlineMath math="S" /> の値域は稠密なので <InlineMath math="S^*" /> は単射である。逆作用素定理より、<InlineMath math="c > 0" /> があって <InlineMath math="\|S^*h\| \ge c\|h\|" /> となる。</p>
                <p>次に <InlineMath math="\|z\| < c" /> の <InlineMath math="z \in Z" /> が <InlineMath math="K = \overline{S(B_X)}" />（<InlineMath math="B_X" /> は閉単位球）に属することを示す。<InlineMath math="z \notin K" /> とする。<InlineMath math="K" /> は閉凸集合で、絶対値 <InlineMath math="1" /> の数を掛けても不変である。分離定理（Theorem 4.2-2 (2)）より <InlineMath math="h \in Z^*" /> で <InlineMath math="\displaystyle |h(z)| > \sup_{w \in K}|h(w)|" /> となるものがある。右辺は <InlineMath math="\|S^*h\|" /> 以上なので <InlineMath math="|h(z)| > \|S^*h\| \ge c\|h\|" /> となり、<InlineMath math="\|z\| \ge c" /> である。よって <InlineMath math="\{\|z\| < c\} \subset K" /> が示された。Lemma 4.4-1 を適用すると <InlineMath math="S" /> は全射となり、<InlineMath math="\mathrm{Ran}\,T = Z" /> は閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">簡単な例で、4つの条件の意味を確かめます。</p>

            <ContentBox type="example" title="Example 5.5-2 (値域が閉の場合の可解条件)">
                <p><InlineMath math="\ell^2" /> の右シフト <InlineMath math="T = S_r" /> を考える。値域は <InlineMath math="\{y \mid y_1 = 0\}" /> で閉である。<InlineMath math="T^* = S_l" /> の核は <InlineMath math="\mathbb{K}e_1" /> なので、可解条件「<InlineMath math="y" /> が <InlineMath math="\mathrm{Ker}\,T^*" /> で消える」は <InlineMath math="y_1 = 0" /> となり、(3) と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">値域が閉でないと、直交条件を満たしても解がないことがあります。</p>

            <ContentBox type="example" title="Example 5.5-3 (値域が閉でない場合)">
                <p><InlineMath math="\ell^2" /> の <InlineMath math="Tx = (x_n/n)" /> は単射で、<InlineMath math="T^* = T" /> も単射である。直交条件は何も課さないが、<InlineMath math="y = (1/n) \in \ell^2" /> には <InlineMath math="x = (1,1,\ldots) \notin \ell^2" /> が対応するので解がない。値域は稠密だが閉でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="事前評価と解の存在">
                <p>閉値域定理から、<InlineMath math="T" /> が全射であることと、<InlineMath math="\|T^*g\| \ge c\|g\|" /> が成り立つことは同値です。つまり、双対方程式の解の「事前評価」を示せば、もとの方程式の解の存在が従います。偏微分方程式の解の存在証明で広く使われる方法です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>双対作用素は <InlineMath math="(T^*g)(x) = g(Tx)" /> で定まり、ノルムを保つ（Theorem 5.5-1）。</li>
                    <li><InlineMath math="\mathrm{Ker}\,T^* = (\mathrm{Ran}\,T)^\perp" /> である（Proposition 5.5-1）。</li>
                    <li><InlineMath math="T" /> の値域が閉であることと <InlineMath math="T^*" /> の値域が閉であることは同値で、このとき可解条件は直交条件になる（Theorem 5.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
