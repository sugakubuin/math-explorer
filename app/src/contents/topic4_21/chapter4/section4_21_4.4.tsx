import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421s } from '../figures/Figures';

export default function Ultraproducts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">コンパクト性定理は、完全性定理を経由して示されたので、モデルが具体的にどう作られるかは見えにくいものでした。超積は、有限個のモデルたちを直接貼り合わせて、極限のモデルを作る代数的な方法です。</p>

            <p className="leading-relaxed">考え方は、無限個の構造の直積を作り、「ほとんどすべての添字で一致する」元を同一視する、というものです。「ほとんどすべて」の意味を定めるのが超フィルターです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超フィルター</h2>

            <p className="leading-relaxed">位相空間の収束にも現れた超フィルターを、添字の集合の上で考えます。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (超フィルター)">
                <p>集合 <InlineMath math="I" /> の部分集合の族 <InlineMath math="\mathcal{F}" /> が、<InlineMath math="I \in \mathcal{F}" />、<InlineMath math="\emptyset \notin \mathcal{F}" />、上に閉じ、有限個の共通部分で閉じるとき、<InlineMath math="I" /> 上の<b>フィルター</b>という。さらに任意の <InlineMath math="X \subseteq I" /> について <InlineMath math="X" /> か <InlineMath math="I \setminus X" /> の一方が属するとき、<b>超フィルター</b>（ultrafilter、極大フィルター）という。1点 <InlineMath math="i" /> を含む集合の全体である超フィルターを<b>単項</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (フレシェフィルター)">
                <p>無限集合 <InlineMath math="I" /> の補集合が有限な部分集合の全体は、フィルターであるが超フィルターではない。<InlineMath math="\mathbb{N}" /> の偶数全体も奇数全体も属さないからである。このフィルターを含む超フィルターは単項ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">次の命題は、単項でない超フィルターが実際にあることを保証します。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (超フィルターの存在)">
                <p><InlineMath math="I" /> 上のフィルターは、ある超フィルターに含まれる。とくに、無限集合上には単項でない超フィルターがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>フィルター <InlineMath math="\mathcal{F}" /> を含むフィルター全体を包含で順序づける。鎖の合併はまたフィルターなので、ツォルンの補題により極大元 <InlineMath math="\mathcal{U}" /> がある。<InlineMath math="X \notin \mathcal{U}" /> とする。<InlineMath math="\mathcal{U}" /> の元との共通部分がすべて空でないなら、<InlineMath math="X" /> を含むより大きいフィルターが作れて極大性に反する。よってある <InlineMath math="Y \in \mathcal{U}" /> で <InlineMath math="Y \cap X = \emptyset" /> だから <InlineMath math="Y \subseteq I \setminus X" /> であり、<InlineMath math="I \setminus X \in \mathcal{U}" /> となる。フレシェフィルターを含む超フィルターは、単項ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単項でない超フィルターの特徴を押さえておきます。</p>

            <ContentBox type="example" title="Example 4.4-2 (単項でない超フィルターの性質)">
                <p>単項でない超フィルターは有限集合を含まない。含めば、有限個の1点集合の和なので、超フィルターの性質からどれか1点集合を含み、単項になるからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超積とウォシュの定理</h2>

            <p className="leading-relaxed">添字の集合 <InlineMath math="I" /> の各 <InlineMath math="i" /> に、構造 <InlineMath math="\mathcal{M}_i" /> があるとします。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (超積)">
                <p><InlineMath math="\mathcal{U}" /> を <InlineMath math="I" /> 上の超フィルターとする。直積 <InlineMath math="\displaystyle \prod M_i" /> の元 <InlineMath math="f, g" /> を、<InlineMath math="\{ i : f(i) = g(i) \} \in \mathcal{U}" /> のとき同値と定める。同値類の全体を台とし、関数は成分ごとに、関係は「成り立つ添字の集合が <InlineMath math="\mathcal{U}" /> に属する」ことで定めた構造を、<InlineMath math="\mathcal{M}_i" /> の<b>超積</b>（ultraproduct）といい、<InlineMath math="\displaystyle \prod \mathcal{M}_i / \mathcal{U}" /> と書く。すべて同じ構造のときは<b>超冪</b>（ultrapower）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (自然数の超冪)">
                <p><InlineMath math="I = \mathbb{N}" />、<InlineMath math="\mathcal{U}" /> を単項でない超フィルターとし、<InlineMath math="\mathcal{M}_i = (\mathbb{N}, \lt)" /> とする。列 <InlineMath math="f(i) = i" /> の類は、どの定数列 <InlineMath math="n" /> の類よりも大きい。<InlineMath math="\{ i : i \gt n \}" /> の補集合が有限だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">超積の真偽は、添字ごとの真偽の「多数決」で決まります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ウォシュの定理)">
                <p>任意の論理式 <InlineMath math="\varphi(x_1, \dots, x_n)" /> と元の類 <InlineMath math="[f_1], \dots, [f_n]" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\prod \mathcal{M}_i / \mathcal{U} \models \varphi([\bar{f}]) \\ &\iff \{ i : \mathcal{M}_i \models \varphi(\bar{f}(i)) \} \in \mathcal{U} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>項の値は成分ごとなので、原子式は定義による。<InlineMath math="\neg \psi" /> は、<InlineMath math="\mathcal{U}" /> が <InlineMath math="X" /> と補集合の一方をちょうど含むことに対応する。<InlineMath math="\psi \land \chi" /> は、共通部分で閉じ、上に閉じることに対応する。<InlineMath math="\exists y \, \psi" /> を考える。超積で真なら、ある類 <InlineMath math="[g]" /> が証人で、帰納法の仮定により <InlineMath math="\psi(\bar{f}(i), g(i))" /> が成り立つ <InlineMath math="i" /> の集合が <InlineMath math="\mathcal{U}" /> に属する。この集合は <InlineMath math="\exists y \, \psi" /> が成り立つ <InlineMath math="i" /> の集合に含まれる。逆に、後者の集合が <InlineMath math="\mathcal{U}" /> に属するなら、各 <InlineMath math="i" /> で可能なら証人 <InlineMath math="g(i)" /> を選ぶ（選択公理）。すると <InlineMath math="[g]" /> が超積の証人になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を超冪に使うと、初等埋め込みが得られます。</p>

            <ContentBox type="example" title="Example 4.4-4 (超冪の初等性)">
                <p>定数列への対応 <InlineMath math="a \mapsto [a]" /> について、<InlineMath math="\varphi([\bar{a}])" /> が超冪で真であることは、ウォシュの定理により <InlineMath math="\{ i : \mathcal{M} \models \varphi(\bar{a}) \}" /> が <InlineMath math="\mathcal{U}" /> に属すること、すなわち <InlineMath math="\mathcal{M} \models \varphi(\bar{a})" /> と同値である。よって初等埋め込みになる。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>超積。添字ごとの構造の列から、超フィルターが定める同値類を作る</>}>
                <Fig421s />
            </Figure>

            <p className="leading-relaxed">超積は、コンパクト性定理の直接の証明を与えます。</p>

            <ContentBox type="corollary" title="Corollary 4.4-1 (コンパクト性の超積による証明)">
                <p>理論 <InlineMath math="T" /> のすべての有限部分がモデルをもつならば、<InlineMath math="T" /> はモデルをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> を <InlineMath math="T" /> の有限部分集合の全体とし、各 <InlineMath math="\Delta \in I" /> のモデル <InlineMath math="\mathcal{M}_\Delta" /> をとる。<InlineMath math="\sigma \in T" /> に対し <InlineMath math="X_\sigma = \{ \Delta : \sigma \in \Delta \}" /> とする。有限個の <InlineMath math="X_\sigma" /> の共通部分は、それらを含む <InlineMath math="\Delta" /> を元にもつので空でない。よって <InlineMath math="\{ X_\sigma \}" /> を含む超フィルター <InlineMath math="\mathcal{U}" /> がある。<InlineMath math="\Delta \in X_\sigma" /> なら <InlineMath math="\mathcal{M}_\Delta \models \sigma" /> なので、ウォシュの定理により超積は <InlineMath math="\sigma" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">体の超積では、標数の情報が超フィルターで混ざります。</p>

            <ContentBox type="example" title="Example 4.4-5 (標数の超積)">
                <p><InlineMath math="\mathcal{M}_p" /> を素数 <InlineMath math="p" /> 元の体とし、<InlineMath math="\mathcal{U}" /> を素数の上の単項でない超フィルターとする。超積は体である。<InlineMath math="1 + \dots + 1 = 0" />（<InlineMath math="q" /> 個）が成り立つ添字は <InlineMath math="p = q" /> だけなので、超積の標数は <InlineMath math="0" /> になる。このような有限体の超積は疑有限体と呼ばれ、モデル理論で詳しく研究されている。</p>
            </ContentBox>

            <p className="leading-relaxed">超冪は、解析学にも使えます。</p>

            <ContentBox type="remark" title="非標準解析への道">
                <p>実数体の超冪は、前々節の超実数体の具体的な実現です。無限小を使う解析学の議論は、超冪の中で厳密に行えます。第6章の展望の節で、この方向をもう一度取り上げます。</p>
            </ContentBox>

            <p className="leading-relaxed">超積は、モデルを直接組み立てる道具でした。要点をまとめます。</p>

            <p className="leading-relaxed">超積は、選択公理から来る超フィルターに依存するので、具体的な元の姿は分かりません。それでもウォシュの定理により、超積で何が真かは完全に分かります。この「中身は分からないが性質は分かる」という特徴が、モデル理論らしい道具の使い方です。</p>

            <p className="leading-relaxed">超積の元は関数の同値類なので、個々の元を書き下すより、どの添字の集合で性質が成り立つかを追うほうが見通しよく扱えます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>超フィルターは、添字の大きい部分集合を指定する族で、ツォルンの補題により作れる。</li>
                    <li>ウォシュの定理により、超積の真偽は超フィルターによる多数で決まる。</li>
                    <li>超積は、超冪の初等性とコンパクト性定理の直接の証明を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
