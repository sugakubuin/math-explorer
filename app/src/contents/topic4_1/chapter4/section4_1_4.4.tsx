import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OpenMappingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">方程式 <InlineMath math="Tx = y" /> がすべての <InlineMath math="y" /> で解けるとき、<InlineMath math="y" /> が小さければ小さい解がとれるでしょうか。開写像定理は、バナッハ空間の間ではこれが自動的に成り立つことを保証します。解の安定性を述べる定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">開写像定理</h2>
            <p className="leading-relaxed">写像が開集合を開集合に写すとき、行き先で少し動かした点も、出発点の近くの点の像になります。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (開写像)">
                <p>位相空間の間の写像 <InlineMath math="T : X \to Y" /> が、すべての開集合 <InlineMath math="U \subset X" /> に対して <InlineMath math="T(U)" /> が開となるとき、<b>開写像（open map）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (開写像とそうでない写像)">
                <p>射影 <InlineMath math="\mathbb{R}^2 \to \mathbb{R}" />、<InlineMath math="(x_1, x_2) \mapsto x_1" /> は開写像である。<InlineMath math="\mathbb{R} \to \mathbb{R}" />、<InlineMath math="x \mapsto x^2" /> は開区間 <InlineMath math="(-1,1)" /> を <InlineMath math="[0,1)" /> に写すので開写像でない。</p>
            </ContentBox>
            <p className="leading-relaxed">証明の中心は、完備性を2回使うことです。まずベールの定理で像の閉包が球を含むことを示し、次に級数を使って閉包を取り除きます。<InlineMath math="B_X(r)" /> で <InlineMath math="X" /> の半径 <InlineMath math="r" /> の原点中心の開球を表します。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (閉包を取り除く補題)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="Y" /> をノルム空間、<InlineMath math="T \in B(X,Y)" /> とする。ある <InlineMath math="\delta > 0" /> で <InlineMath math="B_Y(\delta) \subset \overline{T(B_X(1))}" /> ならば、</p>
                <BlockMath math="B_Y(\delta) \subset T(B_X(1))" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in B_Y(\delta)" /> をとり、<InlineMath math="0 < \varepsilon < 1" /> を <InlineMath math="\|y\| < (1 - \varepsilon)\delta" /> に選ぶ。<InlineMath math="z = y/(1-\varepsilon)" /> は <InlineMath math="B_Y(\delta)" /> に属する。仮定と線形性より、任意の <InlineMath math="r > 0" /> で <InlineMath math="B_Y(r\delta) \subset \overline{T(B_X(r))}" /> である。まず <InlineMath math="x_1 \in B_X(1)" /> を <InlineMath math="\|z - Tx_1\| < \varepsilon\delta" /> にとる。次に <InlineMath math="x_2 \in B_X(\varepsilon)" /> を <InlineMath math="\|z - Tx_1 - Tx_2\| < \varepsilon^2\delta" /> にとる。これを続けて <InlineMath math="x_n \in B_X(\varepsilon^{n-1})" /> を</p>
                <BlockMath math="\Bigl\| z - \sum_{k=1}^n Tx_k \Bigr\| < \varepsilon^n \delta" />
                <p>となるようにとる。<InlineMath math="\displaystyle \sum \|x_n\| < 1/(1-\varepsilon)" /> なので、完備性より <InlineMath math="\displaystyle x = \sum x_n" /> が収束し、<InlineMath math="\|x\| < 1/(1-\varepsilon)" /> である。<InlineMath math="T" /> の連続性から <InlineMath math="Tx = z" /> となる。よって <InlineMath math="y = T((1-\varepsilon)x)" /> で <InlineMath math="(1-\varepsilon)x \in B_X(1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使って、定理を証明します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (開写像定理)">
                <p><InlineMath math="X, Y" /> をバナッハ空間とする。全射な <InlineMath math="T \in B(X,Y)" /> は開写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> は全射なので <InlineMath math="\displaystyle Y = \bigcup_n \overline{T(B_X(n))}" /> である。<InlineMath math="Y" /> は完備だから、ベールの定理より、ある <InlineMath math="\overline{T(B_X(n))}" /> が球 <InlineMath math="B_Y(y_0, r)" /> を含む。この閉包は凸で原点対称なので、<InlineMath math="\|y\| < r" /> に対し <InlineMath math="y = \frac12\bigl((y_0 + y) - (y_0 - y)\bigr)" /> もそれに属する。すなわち <InlineMath math="B_Y(r) \subset \overline{T(B_X(n))}" /> である。線形性より <InlineMath math="B_Y(r/n) \subset \overline{T(B_X(1))}" /> となり、Lemma 4.4-1 より <InlineMath math="B_Y(\delta) \subset T(B_X(1))" />（<InlineMath math="\delta = r/n" />）を得る。</p>
                <p><InlineMath math="U" /> を開集合、<InlineMath math="y = Tx \in T(U)" /> とする。<InlineMath math="B(x, s) \subset U" /> をとると <InlineMath math="T(U) \supset Tx + sT(B_X(1)) \supset B_Y(y, s\delta)" /> なので、<InlineMath math="T(U)" /> は開である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">帰結と仮定の必要性</h2>
            <p className="leading-relaxed">開写像定理を「解の大きさの評価」の形に言い換えると、応用しやすくなります。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (解の評価)">
                <p><InlineMath math="X, Y" /> をバナッハ空間、<InlineMath math="T \in B(X,Y)" /> を全射とする。定数 <InlineMath math="C" /> があって、任意の <InlineMath math="y \in Y" /> に対し、次を満たす <InlineMath math="x \in X" /> が存在する。</p>
                <BlockMath math="Tx = y, \qquad \|x\| \le C\|y\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.4-1 より <InlineMath math="T(B_X(1))" /> は原点のまわりの球 <InlineMath math="B_Y(\delta)" /> を含む。<InlineMath math="y \ne 0" /> に対し <InlineMath math="y' = \delta y/(2\|y\|)" /> は <InlineMath math="B_Y(\delta)" /> に属するので <InlineMath math="Tx' = y'" />、<InlineMath math="\|x'\| < 1" /> となる <InlineMath math="x'" /> がある。<InlineMath math="x = (2\|y\|/\delta)x'" /> は <InlineMath math="Tx = y" /> と <InlineMath math="\|x\| \le (2/\delta)\|y\|" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分方程式の例で、この評価の意味を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-2 (微分方程式の解の安定性)">
                <p><InlineMath math="X = \{u \in C^1[0,1] \mid u(0) = 0\}" /> に <InlineMath math="C^1" /> ノルム、<InlineMath math="Y = C[0,1]" />、<InlineMath math="Tu = u' + u" /> とする。<InlineMath math="X, Y" /> はバナッハ空間で、<InlineMath math="T" /> は有界かつ全射である（1階線形方程式は常に解ける）。実際 <InlineMath math="\displaystyle u(t) = e^{-t}\int_0^t e^s f(s)\,ds" /> であり、<InlineMath math="\|u\|_{C^1} \le 3\|f\|_\infty" /> が直接確かめられる。Corollary 4.4-1 は、このような評価が存在することを、解の公式なしに保証する。</p>
            </ContentBox>
            <p className="leading-relaxed">値域の空間の完備性を外すと、定理は成り立ちません。</p>

            <ContentBox type="example" title="Example 4.4-3 (完備性が必要な例)">
                <p><InlineMath math="Y = c_{00}" />（一様ノルム）、<InlineMath math="X = c_{00}" /> に同じノルムを与え、<InlineMath math="Tx = (x_n / n)" /> とする。<InlineMath math="T" /> は有界な全単射だが、<InlineMath math="T^{-1}y = (n y_n)" /> は有界でないので、<InlineMath math="T" /> は開写像でない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="シャウダー基底の部分和">
                <p>2.4 節で予告した事実は開写像定理から従います。基底 <InlineMath math="(e_n)" /> をもつバナッハ空間に、新しいノルム <InlineMath math="\displaystyle \sup_N \|\sum_{n \le N}\alpha_n e_n\|" /> を与えると完備になり、もとのノルムより大きくなります。次節の逆作用素定理により2つのノルムは同値なので、部分和の作用素は一様に有界です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>バナッハ空間の間の全射な有界線形作用素は開写像である（Theorem 4.4-1）。</li>
                    <li>証明はベールの定理と、級数による近似の積み上げ（Lemma 4.4-1）による。</li>
                    <li>方程式 <InlineMath math="Tx = y" /> は <InlineMath math="\|x\| \le C\|y\|" /> を満たす解をもつ（Corollary 4.4-1）。</li>
                    <li>完備性の仮定は外せない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
