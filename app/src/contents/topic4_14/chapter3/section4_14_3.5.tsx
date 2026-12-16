import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_3_5() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">スピン群は、<InlineMath math="SO(n)" /> を通さずに直接作用する空間をもちます。それがスピノールの空間です。その空間では <InlineMath math="-1" /> が <InlineMath math="-1" /> 倍として作用するので、この作用は回転群の作用には落ちません。スピノールは、ベクトルやテンソルでは表せない、新しい種類の量なのです。</p>

            <p className="leading-relaxed">構成の手がかりは、第2.6節の分類です。複素クリフォード代数は行列環だったので、それが作用するベクトル空間があるはずです。この節ではその空間を、外積代数を使って具体的に作ります。</p>

            <p className="leading-relaxed">以下、<InlineMath math="V = \mathbb{C}^n" /> に標準の非退化な二次形式を入れ、<InlineMath math="\mathrm{Cl}_n(\mathbb{C})" /> を考えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">偶数次元のスピノール</h2>

            <p className="leading-relaxed">まず <InlineMath math="n = 2m" /> とします。正規直交基底 <InlineMath math="e_1, \ldots, e_{2m}" /> から</p>

            <BlockMath math="\begin{aligned} w_j &= \frac{e_{2j-1} + i e_{2j}}{2}, \\ w'_j &= \frac{e_{2j-1} - i e_{2j}}{2} \end{aligned}" />

            <p className="leading-relaxed">を作ります。<InlineMath math="W = \langle w_j \rangle" /> と <InlineMath math="W' = \langle w'_j \rangle" /> の上で <InlineMath math="q" /> は恒等的に <InlineMath math="0" /> で、<InlineMath math="B(w_j, w'_k) = \delta_{jk} / 2" /> となります。このような <InlineMath math="q" /> が消える部分空間を<b>全等方的部分空間</b>（totally isotropic subspace）といいます。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (スピノール空間)">
                <p><InlineMath math="S = \Lambda(W)" /> を<b>スピノール空間</b>（space of spinors）といい、その元を<b>スピノール</b>（spinor）という。<InlineMath math="w \in W" />、<InlineMath math="w' \in W'" /> に対し、<InlineMath math="c(w + w') \in \mathrm{End}(S)" /> を</p>
                <BlockMath math="c(w + w') = \varepsilon_w + \iota_{w'}" />
                <p className="mt-2">で定める。ここで <InlineMath math="\varepsilon_w" /> は左からの外積で、<InlineMath math="\iota_{w'}" /> は第2.3節の内部積と同じ形の式で、<InlineMath math="B(w', w_j)" /> の代わりに <InlineMath math="2 B(w', w_j)" /> を使ったものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (2次元のスピノール)">
                <p><InlineMath math="m = 1" /> とすると <InlineMath math="S" /> は <InlineMath math="1, w_1" /> を基底とする2次元の空間である。<InlineMath math="e_1 = w_1 + w'_1" />、<InlineMath math="e_2 = -i (w_1 - w'_1)" /> だから、この基底に関して</p>
                <BlockMath math="c(e_1) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad c(e_2) = \begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}" />
                <p className="mt-2">となる。どちらも2乗は単位行列で、互いに反可換である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="c" /> がクリフォード代数の表現に延長されることと、それがすべての行列を実現することを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (スピノール表現の同型)">
                <p><InlineMath math="c" /> は代数同型</p>
                <BlockMath math="\mathrm{Cl}_{2m}(\mathbb{C}) \cong \mathrm{End}(\Lambda(W))" />
                <p className="mt-2">に延長される。特に <InlineMath math="\dim S = 2^m" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon_w^2 = 0" />、<InlineMath math="\iota_{w'}^2 = 0" /> で、第2.3節と同じ計算により <InlineMath math="\iota_{w'} \varepsilon_w + \varepsilon_w \iota_{w'} = 2 B(w', w)" /> である。したがって</p>
                <BlockMath math="c(w + w')^2 = 2 B(w, w') = q(w + w')" />
                <p className="mt-2">となり、普遍性から <InlineMath math="c" /> は代数準同型に延長される。<InlineMath math="\mathrm{Cl}_{2m}(\mathbb{C}) \cong M_{2^m}(\mathbb{C})" /> は単純環（3-9 環論 の Example 12.3-1）で、<InlineMath math="c \neq 0" /> だから単射である。両辺の次元は <InlineMath math="4^m" /> なので同型になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、スピン群の作用を考えます。実のスピン群 <InlineMath math="\mathrm{Spin}(n)" /> は、実クリフォード代数 <InlineMath math="\mathrm{Cl}_{n,0}" /> の中にあり、これは <InlineMath math="\mathrm{Cl}_n(\mathbb{C})" /> に含まれます。そこで <InlineMath math="c" /> を <InlineMath math="\mathrm{Spin}(n)" /> に制限すると、群の表現 <InlineMath math="\mathrm{Spin}(n) \to GL(S)" /> が得られます。これを<b>スピノール表現</b>（spin representation）といいます。<InlineMath math="c(-1) = -\mathrm{id}" /> なので、この表現は <InlineMath math="SO(n)" /> の表現にはなりません。</p>

            <p className="leading-relaxed">偶元は <InlineMath math="\Lambda(W)" /> の偶奇を保ちます。そこで偶数次の部分 <InlineMath math="S^{+}" /> と奇数次の部分 <InlineMath math="S^{-}" /> が、それぞれ不変部分空間になります。これらを<b>半スピノール</b>（half-spinor）の空間といいます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (半スピノールの既約性)">
                <p><InlineMath math="S^{+}" /> と <InlineMath math="S^{-}" /> は、<InlineMath math="\mathrm{Spin}(2m)" /> の次元 <InlineMath math="2^{m-1}" /> の既約表現である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理の同型で <InlineMath math="\mathrm{Cl}^0" /> は <InlineMath math="S^{+}" /> と <InlineMath math="S^{-}" /> を保つ準同型に移り、単射で、次元は <InlineMath math="2^{2m-1} = 2 \cdot (2^{m-1})^2" /> である。よって <InlineMath math="\mathrm{Cl}^0 \cong \mathrm{End}(S^{+}) \times \mathrm{End}(S^{-})" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathrm{Spin}(2m)" /> は単位ベクトルの偶数個の積 <InlineMath math="e_I" /> を含むので、<InlineMath math="\mathrm{Cl}^0" /> を張る。よって <InlineMath math="\mathrm{Spin}" /> で不変な部分空間は <InlineMath math="\mathrm{Cl}^0" /> でも不変である。<InlineMath math="\mathrm{End}(S^{\pm})" /> の作用で不変な部分空間は、<InlineMath math="0" /> と全体だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">奇数次元のスピノール</h2>

            <p className="leading-relaxed">次に <InlineMath math="n = 2m+1" /> とします。偶数次元の分解に、<InlineMath math="q(u) = 1" /> を満たし <InlineMath math="W \oplus W'" /> に直交する直線を加えて、<InlineMath math="V = W \oplus W' \oplus \mathbb{C} u" /> と書けます。同じ <InlineMath math="S = \Lambda(W)" /> の上で、<InlineMath math="u" /> は「偶数次の元では <InlineMath math="1" /> 倍、奇数次の元では <InlineMath math="-1" /> 倍」する写像 <InlineMath math="P" /> として作用させます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-2 (奇数次元のスピノール表現)">
                <p><InlineMath math="c(u) = P" /> とおくと <InlineMath math="c" /> は <InlineMath math="\mathrm{Cl}_{2m+1}(\mathbb{C})" /> の <InlineMath math="S" /> 上の表現に延長され、<InlineMath math="S" /> は <InlineMath math="\mathrm{Spin}(2m+1)" /> の次元 <InlineMath math="2^m" /> の既約表現になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon_w" /> と <InlineMath math="\iota_{w'}" /> は偶奇を入れ替えるので、<InlineMath math="P" /> と反可換である。<InlineMath math="P^2 = \mathrm{id}" /> と合わせて、普遍性の条件が満たされる。</p>
                <p className="mt-2"><InlineMath math="v \in W \oplus W'" /> に対し <InlineMath math="(i v u)^2 = q(v)" /> だから、<InlineMath math="v \mapsto i v u" /> は代数準同型 <InlineMath math="\mathrm{Cl}_{2m}(\mathbb{C}) \to \mathrm{Cl}^0_{2m+1}(\mathbb{C})" /> を与える。合成 <InlineMath math="\mathrm{Cl}_{2m}(\mathbb{C}) \to \mathrm{End}(S)" /> は、単純環からの <InlineMath math="0" /> でない準同型なので単射であり、次元がともに <InlineMath math="4^m" /> なので全射である。<InlineMath math="\mathrm{Spin}(2m+1)" /> は <InlineMath math="\mathrm{Cl}^0" /> を張るので、不変部分空間は <InlineMath math="0" /> と <InlineMath math="S" /> だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3次元の場合を、行列で確かめます。</p>

            <ContentBox type="example" title="Example 3.5-2 (3次元のスピノールとパウリ行列)">
                <p><InlineMath math="m = 1" /> のとき、<InlineMath math="u = e_3" /> は <InlineMath math="1" /> を <InlineMath math="1" /> 倍、<InlineMath math="w_1" /> を <InlineMath math="-1" /> 倍するので</p>
                <BlockMath math="c(e_3) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}" />
                <p className="mt-2">である。<InlineMath math="c(e_1), c(e_2), c(e_3)" /> は符号の違いを除いてパウリ行列であり、<InlineMath math="S = \mathbb{C}^2" /> 上の表現は、<InlineMath math="SU(2)" /> の行列としての自然な作用に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">2次元の場合に戻って、回転角との関係を確かめます。<InlineMath math="\gamma(t) = \cos t - \sin t \, e_1 e_2" /> の像は、対角行列で成分が <InlineMath math="e^{it}" /> と <InlineMath math="e^{-it}" /> になります。ベクトルは角 <InlineMath math="2t" /> だけ回るのに、スピノールは角 <InlineMath math="t" /> だけしか回りません。スピノールが「半分の回転角をもつ量」といわれるのは、このためです。</p>

            <ContentBox type="remark" title="物理のスピン">
                <p>量子力学では、電子のスピンの状態は <InlineMath math="2" /> 次元の複素ベクトルで表されます。これは <InlineMath math="\mathrm{Spin}(3) \cong SU(2)" /> の2次元表現にほかなりません。空間を一周回転させると状態の符号が反転し、二周させるともとに戻る、という不思議な性質は、二重被覆の性質がそのまま現れたものです。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、スピノールの上の微分作用素を通して、この理論の先にある話題を紹介します。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S = \Lambda(W)" /> に、<InlineMath math="W" /> は外積、<InlineMath math="W'" /> は内部積として作用する。</li>
                    <li><InlineMath math="\mathrm{Cl}_{2m}(\mathbb{C}) \cong \mathrm{End}(S)" /> で、<InlineMath math="\dim S = 2^m" /> である。</li>
                    <li><InlineMath math="S^{+}" /> と <InlineMath math="S^{-}" /> は <InlineMath math="\mathrm{Spin}(2m)" /> の既約表現である。</li>
                    <li>スピノール表現では <InlineMath math="-1" /> が <InlineMath math="-1" /> 倍で作用し、回転角は半分になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
