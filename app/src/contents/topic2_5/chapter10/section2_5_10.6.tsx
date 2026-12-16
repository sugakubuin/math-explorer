import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BaireCategoryTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §10.1 で定義した完備な距離空間は、単に「穴があいていない」だけでなく、空間自体が「中身が詰まっている」という強力な性質を持っています。
                この事実を定式化したものが<strong>ベールのカテゴリー定理 (Baire Category Theorem)</strong> です。
                本節では、空間を「スカスカな集合の集まり」として記述できるかという観点からこの定理を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">疎集合と圏の概念</h2>

            <p>
                空間内で「どこでもスカスカ」であるような集合を、次のように定義します。
            </p>

            <ContentBox type="definition" title="Definition 10.6-1 (疎集合・第一類・第二類)">
                <p>位相空間 <InlineMath math="X" /> の部分集合 <InlineMath math="A" /> に対して、次のように定める。</p>
                <p className="mt-2">(1) <b>疎集合（nowhere dense set）</b>：その閉包 <InlineMath math="\overline{A}" /> の内部が空である（<InlineMath math="\mathrm{Int}(\overline{A}) = \emptyset" />）集合。</p>
                <p className="mt-2">(2) <b>第一類集合（first category set、meager set）</b>：可算個の疎集合の和集合として表せる集合。</p>
                <p className="mt-2">(3) <b>第二類集合（second category set、non-meager set）</b>：第一類でない集合。</p>
            </ContentBox>

            <p className="mt-4">
                直感的には、疎集合は「面に置かれた線」や「空間に置かれた平面」のように、次元が足りず中身を持たない集合を指します。
                第一類集合は、そのような「スカスカなもの」をせいぜい可算個集めただけの、やはり脆弱な集合です。
            </p>

            <ContentBox type="example" title="Example 10.6-1 (集合の類別)">
                <ul className="list-disc list-inside mt-2 ml-4">
                    <li>実数直線 <InlineMath math="\mathbb{R}" /> において、1点集合 <InlineMath math="\{x\}" /> は疎集合である。</li>
                    <li>有理数全体 <InlineMath math="\mathbb{Q}" /> は、可算個の点（疎集合）の和集合なので、第一類集合である。</li>
                    <li>しかし、次に見る通り <InlineMath math="\mathbb{R}" /> 自体は第一類にはなれない。</li>
                </ul>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベールのカテゴリー定理</h2>

            <p>
                完備な空間（あるいは局所コンパクトハウスドルフ空間）は、決して「スカスカなものの集合」にはなり得ない、というのがベールの発見でした。
            </p>

            <ContentBox type="theorem" title="Theorem 10.6-1 (ベールのカテゴリー定理)">
                <p>
                    空でない完備距離空間 <InlineMath math="X" /> は、<strong>第二類集合</strong>である。
                </p>
                <p className="mt-4">
                    （言い換え：可算個の任意の疎な閉集合の和集合は、 <InlineMath math="X" /> 全体を覆うことはできない）
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> が第一類であると仮定する。<InlineMath math="\displaystyle X = \bigcup_{n \geq 1} A_n" />（<InlineMath math="A_n" /> は疎集合）と書けるので、<InlineMath math="F_n = \overline{A_n}" /> とおくと、<InlineMath math="F_n" /> は内部が空の閉集合で <InlineMath math="X = \bigcup F_n" /> である。</p>
                <p className="mt-2">空でない開集合 <InlineMath math="U_0 = X" /> から始める。<InlineMath math="n \geq 1" /> について、空でない開集合 <InlineMath math="U_{n-1}" /> が定まったとする。<InlineMath math="F_n" /> は内部が空の閉集合であるから <InlineMath math="U_{n-1} \not\subset F_n" /> であり、<InlineMath math="U_{n-1} \setminus F_n" /> は空でない開集合である。したがって、点 <InlineMath math="x_n \in U_{n-1} \setminus F_n" /> と <InlineMath math="0 < r_n < 1/n" /> で、閉球 <InlineMath math="\{ x \mid d(x, x_n) \leq r_n \}" /> が <InlineMath math="U_{n-1} \setminus F_n" /> に含まれるものがとれる。<InlineMath math="U_n = B(x_n; r_n)" /> とおく。</p>
                <p className="mt-2"><InlineMath math="m \geq n" /> ならば <InlineMath math="x_m \in U_{m-1} \subset U_n" /> であるから <InlineMath math="d(x_m, x_n) < r_n < 1/n" /> であり、<InlineMath math="\{x_n\}" /> はコーシー列である。<InlineMath math="X" /> は完備であるから、<InlineMath math="x_n \to x" /> となる <InlineMath math="x \in X" /> がある。各 <InlineMath math="n" /> について、<InlineMath math="m \geq n" /> で <InlineMath math="x_m \in U_n" /> であるから、<InlineMath math="x" /> は閉球 <InlineMath math="\{ y \mid d(y, x_n) \leq r_n \}" /> に属し、<InlineMath math="U_{n-1} \setminus F_n" /> に含まれる。したがって <InlineMath math="x \notin F_n" /> がすべての <InlineMath math="n" /> で成り立ち、<InlineMath math="X = \bigcup F_n" /> に反する。よって <InlineMath math="X" /> は第二類である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理は、完備な空間が持つ「稠密性」を保証する非常に強力な道具です。たとえば、実数全体が非可算であることも、次のように導けます。
            </p>

            <ContentBox type="corollary" title="Corollary 10.6-1 (実数全体は非可算)">
                <p>実数全体 <InlineMath math="\mathbb{R}" /> は非可算集合である。また、無理数全体 <InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> は第二類集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{R}" /> は完備距離空間であるから、Theorem 10.6-1 より第二類集合である。<InlineMath math="\mathbb{R}" /> が可算集合であるとすると、各一点集合 <InlineMath math="\{x\}" /> は疎集合（Example 10.6-1）であるから、<InlineMath math="\mathbb{R}" /> は可算個の疎集合の和集合として第一類となり、矛盾する。また、<InlineMath math="\mathbb{R} \setminus \mathbb{Q}" /> が第一類であるとすると、<InlineMath math="\mathbb{Q}" /> は第一類（Example 10.6-1）であるから、<InlineMath math="\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})" /> も第一類となって矛盾する（第一類集合の和集合は第一類）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                ベールのカテゴリー定理の使い方を、具体例で見ます。
            </p>
            <ContentBox type="example" title="Example 10.6-2 (可算個の疎閉集合では覆えない例)">
                <p>区間 <InlineMath math="[0, 1]" /> の可算個の閉集合 <InlineMath math="F_1, F_2, \dots" /> がいずれも内部が空であれば、<InlineMath math="\bigcup F_n \neq [0, 1]" /> である。たとえば <InlineMath math="F_n = \{ q_n \}" />（<InlineMath math="q_n" /> は有理数の列挙）の和集合は <InlineMath math="\mathbb{Q} \cap [0, 1]" /> であり、<InlineMath math="[0, 1]" /> 全体にはならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用：到る処微分不可能な関数</h2>

            <p>
                ベールのカテゴリー定理の最も有名な応用の一つは、解析学における「病的な存在」の証明です。
            </p>


            <ContentBox type="remark" title="ベールのカテゴリー定理と微分不可能な関数">
                <p>閉区間 <InlineMath math="[0, 1]" /> 上の連続関数全体の集合 <InlineMath math="C[0, 1]" /> は、一様距離に関して完備距離空間となります。ベールのカテゴリー定理を用いると、「少なくとも一点で微分可能な関数」全体の集合が <InlineMath math="C[0, 1]" /> の中で第一類集合であることが示せます（証明は割愛します）。すなわち、連続関数のほとんど全ては、どの点においても微分不可能です。具体例を作るのが難しい「到る処微分不可能な関数」（ワイエルシュトラス関数など）は、実は空間の中では典型的な存在であることを、この定理は教えてくれます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでで、この節では「ベールのカテゴリー定理」について見てきました。最後に、要点をまとめておきます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§10.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>疎集合</strong>：内部が空な閉集合のような、スカスカな集合。</li>
                    <li><strong>ベールのカテゴリー定理</strong>：完備距離空間は、可算個の疎集合だけでは決して埋め尽くせない。</li>
                    <li><strong>哲学的意味</strong>：完備性は空間に「実質的な厚み」を与え、関数の存在証明などに絶大な威力を発揮する。</li>
                    <li>完備距離空間は第二類集合であり、実数全体が非可算であることも導かれる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
