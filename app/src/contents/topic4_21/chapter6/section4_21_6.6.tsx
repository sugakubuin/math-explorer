import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421ff } from '../figures/Figures';

export default function CurryHowardAndOutlook() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">直観主義論理の証明には、プログラムと同じ形をもつという不思議な性質があります。「<InlineMath math="A" /> ならば <InlineMath math="B" />」の証明は、「<InlineMath math="A" /> の証明を受け取って <InlineMath math="B" /> の証明を返す手続き」と読めるからです。この対応を整えると、論理の式は型に、証明はプログラムになります。</p>

            <p className="leading-relaxed">最後の節では、この対応を含意の場合に示し、証明の簡約がプログラムの実行にあたることを確かめます。あわせて、本科目の道具が生きる他の分野を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カリー＝ハワード対応</h2>

            <p className="leading-relaxed">型の付いた関数の記法を用意します。</p>

            <ContentBox type="definition" title="Definition 6.6-1 (単純型付きラムダ計算)">
                <p>型は、基本型と、型 <InlineMath math="A, B" /> から作る関数型 <InlineMath math="A \to B" /> とする。項は変数、抽象 <InlineMath math="\lambda x^{A}. M" />、適用 <InlineMath math="M N" /> とする。仮定の型 <InlineMath math="\Gamma" /> のもとで項 <InlineMath math="M" /> が型 <InlineMath math="A" /> をもつことを <InlineMath math="\Gamma \vdash M : A" /> と書き、次の規則で定める。変数はその型をもつ。<InlineMath math="\Gamma, x : A \vdash M : B" /> なら <InlineMath math="\lambda x^{A}. M : A \to B" />。<InlineMath math="M : A \to B" /> かつ <InlineMath math="N : A" /> なら <InlineMath math="MN : B" />。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.6-1 (恒等関数と定数関数)">
                <p><InlineMath math="\lambda x^{A}. x" /> は型 <InlineMath math="A \to A" /> をもつ。<InlineMath math="\lambda x^{A}. \lambda y^{B}. x" /> は型 <InlineMath math="A \to (B \to A)" /> をもつ。どちらも含意の恒真式である。</p>
            </ContentBox>

            <p className="leading-relaxed">型付けの規則は、含意の導入と除去にそっくりです。</p>

            <ContentBox type="theorem" title="Theorem 6.6-1 (カリー＝ハワード対応)">
                <p>型 <InlineMath math="A_1, \dots, A_n" /> の仮定のもとで型 <InlineMath math="B" /> の項があることと、含意だけの直観主義の自然演繹で <InlineMath math="A_1, \dots, A_n" /> から <InlineMath math="B" /> が導けることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>型付けの導出の帰納法で、変数の規則を仮定に、抽象を含意の導入に、適用を含意の除去（モーダス・ポネンス）に置き換えれば、自然演繹の証明が得られる。逆に、証明の帰納法で、仮定に変数、導入に抽象、除去に適用を割り当てれば、項が作れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対応の具体的な使い方を、推移律で確かめます。</p>

            <ContentBox type="example" title="Example 6.6-2 (合成の項)">
                <p><InlineMath math="A \to B" /> の <InlineMath math="f" /> と <InlineMath math="B \to C" /> の <InlineMath math="g" /> に対して、<InlineMath math="\lambda x^{A}. g (f x)" /> は型 <InlineMath math="A \to C" /> をもつ。含意の推移律の証明は、関数の合成そのものである。</p>
            </ContentBox>

            <p className="leading-relaxed">簡約は、項 <InlineMath math="(\lambda x. M) N" /> を <InlineMath math="M[N/x]" /> に置き換える操作です。論理の側では、導入した直後に除去する遠回りの証明を取り除くことに対応し、カット除去と同じ働きをします。</p>

            <ContentBox type="proposition" title="Proposition 6.6-1 (正規化)">
                <p>単純型付きラムダ計算の項は、ある順序で簡約を続けると、有限回で簡約できない形（正規形）になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>簡約できる部分 <InlineMath math="(\lambda x. M) N" /> の<b>次数</b>を、<InlineMath math="\lambda x. M" /> の型の矢印の個数とする。最大の次数の簡約部分の中で、引数の中に最大次数の簡約部分を含まないものを簡約する。<InlineMath math="M" /> に <InlineMath math="N" /> を代入して新しくできる簡約部分の次数は、<InlineMath math="x" /> や <InlineMath math="M" /> の型の次数で、元より小さい。選び方から、複写される引数には最大次数の簡約部分はない。よって、最大次数の簡約部分の個数が1つ減る。組（最大次数、その個数）の辞書式順序は整列順序なので、有限回で終わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">簡約がどのように進むかを、例で追います。</p>

            <ContentBox type="example" title="Example 6.6-3 (恒等関数の適用)">
                <p><InlineMath math="(\lambda x^{A}. x) N" /> は <InlineMath math="N" /> に簡約される。<InlineMath math="(\lambda f. \lambda x. f (f x)) (\lambda y. y) a" /> は、順に簡約して <InlineMath math="a" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 6.6-1" caption={<>対応の表。型は命題に、項は証明に、簡約は証明の簡略化に当たる</>}>
                <Fig421ff />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超準解析と関連分野</h2>

            <p className="leading-relaxed">モデル理論の道具は、解析にも使えます。前の章の超冪で作る超実数体では、無限小が意味をもちます。以下、実数の順序体を、すべての実関数を記号に加えた言語で考え、その超冪を <InlineMath math="{}^{\ast}\mathbb{R}" /> とします。</p>

            <ContentBox type="definition" title="Definition 6.6-2 (無限に近いことと標準部分)">
                <p><InlineMath math="{}^{\ast}\mathbb{R}" /> の元 <InlineMath math="x, y" /> について、すべての正の実数 <InlineMath math="\epsilon" /> で <InlineMath math="|x - y| \lt \epsilon" /> のとき <b>無限に近い</b> といい、<InlineMath math="x \approx y" /> と書く。ある実数 <InlineMath math="r" /> で <InlineMath math="|x| \lt r" /> となる元を<b>有限</b>といい、<InlineMath math="x" /> に無限に近い実数を <InlineMath math="x" /> の<b>標準部分</b> <InlineMath math="\mathrm{st}(x)" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.6-4 (標準部分の計算)">
                <p>無限小 <InlineMath math="h \neq 0" /> について <InlineMath math="\mathrm{st}(\frac{(a+h)^2 - a^2}{h}) = \mathrm{st}(2a + h) = 2a" /> である。微分係数が、差商の標準部分として得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の命題は、無限小を使う解析の基本です。</p>

            <ContentBox type="proposition" title="Proposition 6.6-2 (標準部分と連続性)">
                <p>(1) 有限な元には、標準部分がただ1つある。</p>
                <p className="mt-2">(2) 関数 <InlineMath math="f : \mathbb{R} \to \mathbb{R}" /> が実数 <InlineMath math="a" /> で連続であることと、<InlineMath math="x \approx a" /> をみたすすべての <InlineMath math="x \in {}^{\ast}\mathbb{R}" /> で <InlineMath math="{}^{\ast}f(x) \approx f(a)" /> となることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x" /> より小さい実数の全体は空でなく上に有界なので、上限 <InlineMath math="r" /> がある。どの正の実数 <InlineMath math="\epsilon" /> についても <InlineMath math="r - \epsilon \lt x \leq r + \epsilon" /> となるので <InlineMath math="x \approx r" /> である。2つの実数が無限に近ければ等しいので、一意である。</p>
                <p className="mt-2">(2) <InlineMath math="f" /> が連続なら、正の実数 <InlineMath math="\epsilon" /> に対して <InlineMath math="\delta \gt 0" /> があり、<InlineMath math="\forall x \, (|x - a| \lt \delta \to |f(x) - f(a)| \lt \epsilon)" /> が <InlineMath math="\mathbb{R}" /> で真である。超冪は初等拡大なので <InlineMath math="{}^{\ast}\mathbb{R}" /> でも真で、<InlineMath math="x \approx a" /> なら <InlineMath math="|x - a| \lt \delta" /> だから結論が従う。</p>
                <p className="mt-2">逆に <InlineMath math="f" /> が連続でなければ、ある <InlineMath math="\epsilon \gt 0" /> があって、すべての <InlineMath math="n" /> に <InlineMath math="|x_n - a| \lt 1/n" />、<InlineMath math="|f(x_n) - f(a)| \geq \epsilon" /> の実数 <InlineMath math="x_n" /> がある。超冪の元 <InlineMath math="x = [(x_n)]" /> は <InlineMath math="x \approx a" /> だが、ウォシュの定理により <InlineMath math="|{}^{\ast}f(x) - f(a)| \geq \epsilon" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特徴づけを使うと、不連続点の検出も簡単です。</p>

            <ContentBox type="example" title="Example 6.6-5 (不連続な関数)">
                <p><InlineMath math="f(x)" /> を <InlineMath math="x \gt 0" /> で <InlineMath math="1" />、<InlineMath math="x \leq 0" /> で <InlineMath math="0" /> とする。正の無限小 <InlineMath math="h" /> では <InlineMath math="{}^{\ast}f(h) = 1" /> で <InlineMath math="f(0) = 0" /> に無限に近くない。よって原点で不連続である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで紹介した対応や方法は、広い分野で使われています。</p>

            <ContentBox type="remark" title="発展分野への道">
                <p>カリー＝ハワードの対応は、命題を型にする依存型理論へ拡張され、定理証明支援系の基礎になっています。モデル理論は数論幾何に、証明論はプログラムの正しさの保証に応用されています。数理論理学は、数学と計算機科学を結ぶ分野として広がり続けています。</p>
            </ContentBox>

            <p className="leading-relaxed">本科目の締めくくりとして、要点をまとめます。</p>

            <p className="leading-relaxed">この科目では、計算の限界、証明の限界、構造の分類、証明の形の4つの面から論理を調べました。これらは独立した分野ですが、コンパクト性、対角線論法、順序数のような同じ道具が繰り返し現れます。</p>

            <ContentBox type="note" title="§6.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>型付きの項と含意の直観主義の証明は一対一に対応し、簡約は証明の簡略化にあたる。</li>
                    <li>単純型付きの項は正規形に到達できる。</li>
                    <li>超準解析では、連続性を「無限に近い点は無限に近い値に移る」と表せる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
