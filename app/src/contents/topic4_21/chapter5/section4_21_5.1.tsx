import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421v } from '../figures/Figures';

export default function TypeSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の章では、理論全体が満たす文を調べました。この章では、理論のモデルの中に「どんな種類の元があるか」を調べます。ある元について、言語の式で言えることをすべて集めたものが、その元の型です。</p>

            <p className="leading-relaxed">型は、元そのものがなくても考えられます。無矛盾な条件の集まりであれば、適当な初等拡大の中に実現する元が現れます。どのモデルにどの型が実現されるかが、モデルの違いを測る尺度になります。以下、<InlineMath math="T" /> は無限モデルをもつ完全な理論とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">型の定義</h2>

            <p className="leading-relaxed">元の組が満たす条件の全体を取り出します。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (型)">
                <p><InlineMath math="\mathcal{M}" /> を <InlineMath math="T" /> のモデル、<InlineMath math="A \subseteq M" /> とする。<InlineMath math="A" /> の元を定数に加えた式 <InlineMath math="\varphi(x_1, \dots, x_n)" /> の集合 <InlineMath math="p" /> で、<InlineMath math="\mathrm{Th}(\mathcal{M}, A)" /> と合わせて無矛盾なものを、<InlineMath math="A" /> 上の <b><InlineMath math="n" /> 型</b>（<InlineMath math="n" />-type）という。どの式 <InlineMath math="\varphi" /> についても <InlineMath math="\varphi" /> か <InlineMath math="\neg \varphi" /> が <InlineMath math="p" /> に属するとき<b>完全型</b>（complete type）という。完全な <InlineMath math="n" /> 型の全体を <InlineMath math="S_n^{\mathcal{M}}(A)" /> と書き、<InlineMath math="A = \emptyset" /> のときは <InlineMath math="S_n(T)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (元の型)">
                <p><InlineMath math="\bar{b} \in N^n" /> を <InlineMath math="\mathcal{M}" /> の初等拡大 <InlineMath math="\mathcal{N}" /> の元とするとき、次の集合は <InlineMath math="A" /> 上の完全型である。</p>
                <BlockMath math="\mathrm{tp}(\bar{b} / A) = \{ \varphi(\bar{x}) : \mathcal{N} \models \varphi(\bar{b}) \}" />
            </ContentBox>

            <p className="leading-relaxed">型を元が<b>実現する</b>とは、型のすべての式を元が満たすことです。どんな型もどこかで実現されます。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (型の実現)">
                <p><InlineMath math="p \in S_n^{\mathcal{M}}(A)" /> は、<InlineMath math="\mathcal{M}" /> のある初等拡大の元の型になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{M}" /> の初等図式に、新しい定数 <InlineMath math="\bar{c}" /> と <InlineMath math="p" /> の式 <InlineMath math="\varphi(\bar{c})" /> を加える。有限部分は、図式の有限個の式と <InlineMath math="p" /> の有限個の式 <InlineMath math="\varphi_1, \dots, \varphi_k" /> からなる。<InlineMath math="p" /> は <InlineMath math="\mathrm{Th}(\mathcal{M}, A)" /> と無矛盾なので <InlineMath math="\exists \bar{x} \, \bigwedge \varphi_i" /> は <InlineMath math="\mathcal{M}" /> で真であり、<InlineMath math="\bar{c}" /> をその証人に解釈すれば <InlineMath math="\mathcal{M}" /> がモデルになる。コンパクト性によりモデルがあり、これは <InlineMath math="\mathcal{M}" /> の初等拡大で、<InlineMath math="\bar{c}" /> が <InlineMath math="p" /> を実現する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">量化子消去を使うと、型の形が具体的に書けます。</p>

            <ContentBox type="example" title="Example 5.1-2 (稠密な順序の型)">
                <p><InlineMath math="T = " /> DLO、<InlineMath math="A = \mathbb{Q}" /> とする。量化子消去により、1型は <InlineMath math="x" /> と各有理数の大小関係で決まる。<InlineMath math="x = a" /> の型、<InlineMath math="x" /> がすべての有理数より大きい型、有理数を2つに分ける切断に対応する型がある。<InlineMath math="\sqrt{2}" /> の切断は <InlineMath math="\mathbb{Q}" /> では実現されないが、<InlineMath math="\mathbb{R}" /> で実現される。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (代数閉体の型)">
                <p><InlineMath math="T = \mathrm{ACF}_0" />、<InlineMath math="K" /> を部分体とする。<InlineMath math="x" /> の <InlineMath math="K" /> 上の完全型は、量化子消去により、<InlineMath math="K" /> 係数の多項式のうち <InlineMath math="0" /> になるものの全体で決まる。これは、<InlineMath math="K" /> 上代数的なら最小多項式の型、超越的なら「どの多項式の根でもない」型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">型空間の位相</h2>

            <p className="leading-relaxed">型の全体には、式を開集合とする自然な位相が入ります。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (型空間)">
                <p>式 <InlineMath math="\varphi" /> に対して <InlineMath math="[\varphi] = \{ p \in S_n^{\mathcal{M}}(A) : \varphi \in p \}" /> とする。これらを開集合の基とする位相を入れた空間を<b>型空間</b>（type space、ストーン空間）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (開かつ閉の集合)">
                <p><InlineMath math="p" /> は完全型なので <InlineMath math="p \notin [\varphi]" /> と <InlineMath math="p \in [\neg \varphi]" /> は同値である。よって <InlineMath math="[\varphi]" /> の補集合は <InlineMath math="[\neg \varphi]" /> で、<InlineMath math="[\varphi]" /> は開かつ閉である。</p>
            </ContentBox>

            <p className="leading-relaxed">この位相の性質は、コンパクト性定理の幾何学的な言い換えです。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (型空間のコンパクト性)">
                <p><InlineMath math="S_n^{\mathcal{M}}(A)" /> は、コンパクトで、完全不連結なハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>異なる型 <InlineMath math="p, q" /> には、<InlineMath math="\varphi \in p" />、<InlineMath math="\neg \varphi \in q" /> となる式があり、<InlineMath math="[\varphi]" /> と <InlineMath math="[\neg \varphi]" /> が分離する。基が開かつ閉なので、連結成分は1点である。コンパクト性を示すには、有限交叉性をもつ閉集合族の共通部分が空でないことを、基本の閉集合 <InlineMath math="[\varphi_i]" /> について示せばよい。有限交叉性は <InlineMath math="\{ \varphi_i \}" /> の有限部分が <InlineMath math="\mathrm{Th}(\mathcal{M}, A)" /> と無矛盾であることを意味する。コンパクト性定理により全体も無矛盾で、<InlineMath math="\{ \varphi_i \}" /> を含む完全型に拡張できる。それが共通部分の点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例では、開かつ閉の集合が1点になる型に注目します。</p>

            <ContentBox type="example" title="Example 5.1-5 (孤立点)">
                <p><InlineMath math="[\varphi] = \{ p \}" /> となる式 <InlineMath math="\varphi" /> があるとき、<InlineMath math="p" /> は<b>孤立型</b>（isolated type、主要型）という。DLO で <InlineMath math="A = \mathbb{Q}" /> の型 <InlineMath math="x = 1" /> は式 <InlineMath math="x = 1" /> で孤立する。<InlineMath math="\sqrt{2}" /> の切断の型は、どの式をとっても同じ式を満たす他の型があるので孤立しない。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<>DLO の有理数の上の型空間の模式図。有理数の型は孤立し、切断の型は集積する</>}>
                <Fig421v />
            </Figure>

            <ContentBox type="remark" title="代数幾何との対応">
                <p>代数閉体の型空間は、多項式環の素イデアルの全体と対応します。モデル理論の型は、代数幾何でいう「点」を一般化した概念とみなせます。位相としては、ザリスキ位相より細かい、構成的位相に対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">型空間のコンパクト性は、この章の議論の土台です。無限個の条件が同時に満たせるかどうかは、有限個ずつ確かめれば足り、条件を満たす元は大きいモデルに現れます。型がいくつあるかを数えることは、理論がどれだけ複雑な区別をできるかを測ることになります。次の節では、実現と省略の使い分けを調べます。</p>

            <p className="leading-relaxed">型を点と考える見方は、以後の節の数え方をすべて支えます。型の集まりを位相空間として扱うと、コンパクト性を幾何の言葉で使えるようになります。</p>

            <p className="leading-relaxed">型と位相の言葉がそろいました。次の節で、実現と省略を調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>型は、元の組が満たしうる無矛盾な条件の集まりで、完全型は各式の真偽を定める。</li>
                    <li>どの型も、ある初等拡大で実現される。</li>
                    <li>型空間はコンパクトで完全不連結なハウスドルフ空間であり、1つの式で決まる型を孤立型という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
