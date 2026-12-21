import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function CylindricalAlgebraicDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、量化子消去の存在を示しました。その証明は、場合分けが多く、そのままでは計算に向きません。実際に量化子消去を行う標準的な方法が、円筒代数分解です。これは、実数空間を、有限個の「細胞」に分割して、各細胞の上で、与えられた多項式の符号が変わらないようにします。細胞が、座標の方向に積み重なる、円筒の形をしているので、この名前があります。</p>

            <p className="leading-relaxed">この節では、円筒代数分解を定義し、射影と持ち上げで構成する方法を調べます。分割の点は、多項式の判別式と終結式の零点で決まります。最後に、量化子消去が、各細胞の標本点で式の真偽を調べることで行えることを見ます。以下、実数体 <InlineMath math="\mathbb{R}" /> を考えます（実閉体でも同様です）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円筒代数分解</h2>

            <p className="leading-relaxed">1 次元の分解は、有限個の点で、実数直線を、点と開区間に分けるものです。高次元の分解は、これを、1 次元ずつ重ねて作ります。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (円筒代数分解)">
                <p><InlineMath math="\mathbb{R}" /> の<b>分解</b>とは、有限個の点 <InlineMath math="a_1 < \cdots < a_k" /> による、<InlineMath math="k" /> 個の点と <InlineMath math="k + 1" /> 個の開区間への分割である。<InlineMath math="\mathbb{R}^n" /> の<b>円筒代数分解（cylindrical algebraic decomposition、CAD）</b>とは、<InlineMath math="\mathbb{R}^{n-1}" /> の円筒代数分解と、その各細胞 <InlineMath math="C" /> に対する、次の分割の組である。<InlineMath math="C" /> 上の連続な関数 <InlineMath math="\zeta_1 < \cdots < \zeta_r" />（<InlineMath math="C" /> の各点で値が異なる）があり、<InlineMath math="C" /> の上の細胞は、グラフ <InlineMath math="\{ (x, \zeta_i(x)) : x \in C \}" /> と、それらの間（および上下）の領域である。与えられた多項式 <InlineMath math="f_1, \ldots, f_s" /> の、各細胞の上での符号（正、負、零）が一定であるとき、この分解は <InlineMath math="f_1, \ldots, f_s" /> について<b>符号不変</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (単位円の円筒代数分解)">
                <p><InlineMath math="f = x^2 + y^2 - 1" /> について、<InlineMath math="\mathbb{R}^2" /> の符号不変な円筒代数分解を作る。<InlineMath math="x" /> 軸は、<InlineMath math="x = -1, 1" /> の 2 点で分け、<InlineMath math="x < -1" />、<InlineMath math="x = -1" />、<InlineMath math="-1 < x < 1" />、<InlineMath math="x = 1" />、<InlineMath math="x > 1" /> の 5 つの細胞にする。各細胞の上で、<InlineMath math="f = 0" /> の根 <InlineMath math="y" /> の個数は一定である。</p>
                <p className="mt-2"><InlineMath math="x < -1" /> と <InlineMath math="x > 1" /> では根がなく、上の細胞は 1 つずつ。<InlineMath math="x = \pm 1" /> では根 <InlineMath math="y = 0" /> が 1 つで、上の細胞は <InlineMath math="y < 0" />、<InlineMath math="y = 0" />、<InlineMath math="y > 0" /> の 3 つずつ。<InlineMath math="-1 < x < 1" /> では、根 <InlineMath math="y = \pm \sqrt{1 - x^2}" /> が 2 つで、上の細胞は 5 つである。細胞の総数は、次のとおり 13 個である。</p>
                <BlockMath math="1 + 3 + 5 + 3 + 1 = 13" />
            </ContentBox>

            <p className="leading-relaxed">この 13 個の細胞を、図に描きます。</p>

            <Figure label="Figure 6.2-1" caption={<>単位円 <InlineMath math="x^2 + y^2 = 1" /> に対する <InlineMath math="\mathbb{R}^2" /> の円筒代数分解。5 本の縦線（<InlineMath math="x" /> 軸の分割）と、各縦線の上の細胞で、合計 13 個の細胞に分かれる（Example 6.2-1）。</>}>
                <Fig6_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影と持ち上げ</h2>

            <p className="leading-relaxed">円筒代数分解を作るには、まず、最後の変数を消した（射影した）空間で分割を作り、次に、その分割の各細胞の上に、細胞を持ち上げます。射影するときに、どの多項式の零点で分割すればよいかを決めるのが、次の射影集合です。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (多項式の集合の射影)">
                <p>多項式の集合 <InlineMath math="F \subset \mathbb{R}[x_1, \ldots, x_n]" /> を、最後の変数 <InlineMath math="x_n" /> の多項式と見るとき、<InlineMath math="F" /> の<b>射影（projection）</b><InlineMath math="\mathrm{proj}(F) \subset \mathbb{R}[x_1, \ldots, x_{n-1}]" /> を、次の多項式全体とする。</p>
                <p>(1) <InlineMath math="f \in F" /> の最高次の係数（<InlineMath math="x_n" /> の多項式としての）。</p>
                <p className="mt-2">(2) <InlineMath math="f \in F" /> の判別式 <InlineMath math="\mathrm{Res}_{x_n}(f, \partial f / \partial x_n)" /> の定数倍（次数が 2 以上のとき）。</p>
                <p className="mt-2">(3) 相異なる <InlineMath math="f, g \in F" /> の終結式 <InlineMath math="\mathrm{Res}_{x_n}(f, g)" />。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (単位円の射影)">
                <p><InlineMath math="F = \{x^2 + y^2 - 1\}" /> を、<InlineMath math="y" /> の多項式 <InlineMath math="y^2 + (x^2 - 1)" /> と見る。最高次の係数は 1 で、判別式は <InlineMath math="0^2 - 4 \cdot 1 \cdot (x^2 - 1) = 4 - 4x^2" /> である。判別式の根 <InlineMath math="x = \pm 1" /> が、<InlineMath math="x" /> 軸の分割点になり、Example 6.2-1 の 5 つの細胞に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">射影した多項式が 0 にならない範囲の上では、根の個数と並び方が一定になります。この性質が、持ち上げが正しく働く理由です。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (射影と根の連続性)">
                <p><InlineMath math="C \subset \mathbb{R}^{n-1}" /> を連結な集合で、<InlineMath math="C" /> の上で、<InlineMath math="\mathrm{proj}(F)" /> のどの多項式も 0 にならないとする。このとき、<InlineMath math="f \in F" /> の <InlineMath math="x_n" /> に関する実根の個数は <InlineMath math="C" /> の上で一定で、根は <InlineMath math="C" /> 上の連続な関数として動き、異なる <InlineMath math="f, g \in F" /> の根が重なることはない。したがって、<InlineMath math="C" /> の上の細胞は、根の全体を昇順に並べたものから定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）最高次の係数が 0 にならないので、<InlineMath math="f" /> の <InlineMath math="x_n" /> に関する次数は <InlineMath math="C" /> の上で一定である。判別式が 0 にならないので、複素数の根はすべて単根で、<InlineMath math="C" /> の点を動かしたとき、根は連続に動く（陰関数定理）。実根が複素根に変わる（またはその逆）ためには、2 つの根が衝突する必要があるが、判別式が 0 にならないので、衝突は起こらない。したがって、実根の個数は一定である。終結式が 0 にならないので、<InlineMath math="f" /> と <InlineMath math="g" /> の根が一致することはなく、実根の並び順も変わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化子消去への応用</h2>

            <p className="leading-relaxed">円筒代数分解ができると、論理式の真偽は、各細胞の標本点（細胞から選んだ 1 点）での真偽と一致します。これを使って、量化子を消せます。</p>

            <ContentBox type="example" title="Example 6.2-3 (標本点による量化子消去)">
                <p><InlineMath math="\exists y\,(x^2 + y^2 \le 1 \land y > 1/2)" /> を考える。<InlineMath math="p = x^2 + y^2 - 1" /> と <InlineMath math="q = y - 1/2" /> に対し、射影は、<InlineMath math="p" /> の判別式 <InlineMath math="4 - 4x^2" />（根 <InlineMath math="\pm 1" />）と、終結式 <InlineMath math="\mathrm{Res}_y(p, q) = p|_{y = 1/2} = x^2 - 3/4" />（根 <InlineMath math="\pm \sqrt{3}/2" />）を含む。分割点は <InlineMath math="-1, -\sqrt{3}/2, \sqrt{3}/2, 1" /> の 4 点で、<InlineMath math="x" /> 軸は 9 個の細胞に分かれる。</p>
                <p className="mt-2">各細胞の標本点で、<InlineMath math="y" /> の存在を調べる。<InlineMath math="x = -2" /> では <InlineMath math="4 + y^2 \le 1" /> が不可能で偽。<InlineMath math="x = -1" /> では <InlineMath math="y^2 \le 0" /> から <InlineMath math="y = 0" /> で、<InlineMath math="y > 1/2" /> に反し偽。<InlineMath math="x = -0.9" /> では <InlineMath math="y^2 \le 0.19" />、<InlineMath math="|y| \le 0.436" /> で偽。<InlineMath math="x = -\sqrt{3}/2" /> では <InlineMath math="y^2 \le 1/4" /> で <InlineMath math="y \le 1/2" /> となり偽。<InlineMath math="x = 0" /> では <InlineMath math="y = 0.9" /> が条件を満たして真。残りは対称で、真になるのは中央の細胞 <InlineMath math="-\sqrt{3}/2 < x < \sqrt{3}/2" /> だけである。したがって、次を得る。</p>
                <BlockMath math="\exists y\,(x^2 + y^2 \le 1 \land y > 1/2) \iff x^2 < \frac{3}{4}" />
            </ContentBox>

            <p className="leading-relaxed">一般の場合に、この方法が正しいことと、計算量の様子を、次の定理にまとめます。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (円筒代数分解による量化子消去)">
                <p>実閉体上の 1 階の論理式から出る多項式の集合 <InlineMath math="F" /> に対し、<InlineMath math="F" /> について符号不変な円筒代数分解が構成でき、論理式の真偽は、各細胞の標本点での真偽で決まるので、量化子を消去できる。細胞の個数は、変数の個数 <InlineMath math="n" /> について、二重指数的に増える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）<InlineMath math="F" /> から、射影を繰り返して、各次元の多項式の集合を作り、1 次元から順に分解を持ち上げて、<InlineMath math="F" /> について符号不変な分解を得る。符号不変なので、<InlineMath math="F" /> の多項式の符号だけで決まる原子論理式は、各細胞の上で、真偽が一定である。したがって、量化子を含まない式の真偽は、各細胞の標本点で決まる。量化子 <InlineMath math="\exists x_n" /> は、<InlineMath math="x_n" /> を除いた座標の細胞の上に、真になる細胞があるかどうかで決まるので、真になる細胞の底の細胞を集めれば、量化子を消した式の定義域が得られる。射影で多項式の個数と次数は、<InlineMath math="x_n" /> を 1 つ消すたびに、2 乗程度になるので、二重指数的に増える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この方法の実用上の改良を、次の備考にまとめます。</p>

            <ContentBox type="remark" title="Remark (円筒代数分解の改良)">
                <p>円筒代数分解は、細胞の個数が爆発的に増えるため、実用上は、必要な部分だけを作る工夫がされます。たとえば、部分的円筒代数分解は、論理式の真偽が、すでに決まった細胞を、それ以上分割しません。また、ラザールの射影は、射影する多項式の個数を減らします。ここで述べた射影集合は、単純化したもので、実際のコリンズの射影には、部分終結式の主係数なども含まれ、より一般の多項式について、正しい結果を与えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を、次にまとめます。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円筒代数分解は、空間を細胞に分割し、与えられた多項式の符号が各細胞で一定になるようにするものである。</li>
                    <li>射影（最高次の係数、判別式、終結式）が 0 にならない範囲では、根の個数と並びが一定で、持ち上げができる。</li>
                    <li>量化子消去は、各細胞の標本点で式の真偽を調べて行える。</li>
                    <li>細胞の個数は、変数の個数について二重指数的に増える。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
