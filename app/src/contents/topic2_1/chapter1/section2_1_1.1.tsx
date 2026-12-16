import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function VectorSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                線形代数学の初歩では、行ベクトルや列ベクトルといった「数ベクトル」とその演算、そして行列を通じた操作が中心になります。
                この科目では、これらをより抽象化し、「ベクトル全体の集まり」としての空間そのものの性質を調べることから始めます。
                これにより、多項式や関数といった一見ベクトルには見えないものも「ベクトル」として統一的に扱うことができるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 ベクトル空間の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル空間の公理</h2>

            <p>
                ある集合が「ベクトル空間」と呼ばれるためには、和とスカラー倍の演算が定義されており、それらが特定の規則（公理）を満たす必要があります。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 （ベクトル空間 / Vector Space）">
                <p>
                    集合 <InlineMath math="V" /> と、スカラーの集合（体） <InlineMath math="K" /> （通常は実数体 <InlineMath math="\mathbb{R}" /> または複素数体 <InlineMath math="\mathbb{C}" />）について、
                    <InlineMath math="V" /> の任意の元 <InlineMath math="\boldsymbol{u}, \boldsymbol{v}, \boldsymbol{w}" /> に対する和 <InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in V" /> と、任意の <InlineMath math="c \in K" /> に対するスカラー倍 <InlineMath math="c\boldsymbol{u} \in V" /> が定義されており、
                    以下の8つの公理を満たすとき、<InlineMath math="V" /> を <InlineMath math="K" /> 上の<b>ベクトル空間（線形空間）</b>といい、その元を<b>ベクトル</b>と呼ぶ。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
                    <div>
                        <p className="font-bold">【和に関する公理】</p>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li><b>結合法則：</b> <InlineMath math="(\boldsymbol{u} + \boldsymbol{v}) + \boldsymbol{w} = \boldsymbol{u} + (\boldsymbol{v} + \boldsymbol{w})" /></li>
                            <li><b>交換法則：</b> <InlineMath math="\boldsymbol{u} + \boldsymbol{v} = \boldsymbol{v} + \boldsymbol{u}" /></li>
                            <li><b>零ベクトルの存在：</b> ある <InlineMath math="\boldsymbol{0} \in V" /> が存在して、すべての <InlineMath math="\boldsymbol{u}" /> に対して <InlineMath math="\boldsymbol{u} + \boldsymbol{0} = \boldsymbol{u}" /></li>
                            <li><b>逆ベクトルの存在：</b> 各 <InlineMath math="\boldsymbol{u}" /> に対して、<InlineMath math="\boldsymbol{u} + (-\boldsymbol{u}) = \boldsymbol{0}" /> となる <InlineMath math="-\boldsymbol{u} \in V" /> が存在する</li>
                        </ol>
                    </div>
                    <div>
                        <p className="font-bold mt-2 md:mt-0">【スカラー倍に関する公理】</p>
                        <ol className="list-decimal pl-5 space-y-1" start={5}>
                            <li><b>スカラー乗法の結合法則：</b> <InlineMath math="c(d\boldsymbol{u}) = (cd)\boldsymbol{u}" /></li>
                            <li><b>分配法則 1：</b> <InlineMath math="c(\boldsymbol{u} + \boldsymbol{v}) = c\boldsymbol{u} + c\boldsymbol{v}" /></li>
                            <li><b>分配法則 2：</b> <InlineMath math="(c + d)\boldsymbol{u} = c\boldsymbol{u} + d\boldsymbol{u}" /></li>
                            <li><b>単位元の作用：</b> <InlineMath math="1\boldsymbol{u} = \boldsymbol{u}" /> （1は <InlineMath math="K" /> の乗法単位元）</li>
                        </ol>
                    </div>
                </div>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.1-1 （<InlineMath math="\mathbb{R}^2" />における公理の確認）</span>}>
                <p><InlineMath math="\mathbb{R}^2" /> に成分ごとの和とスカラー倍を入れた空間で、公理を具体的なベクトルで確かめる。<InlineMath math="\boldsymbol{u}=(1,2)" />、<InlineMath math="\boldsymbol{v}=(3,-1)" />、<InlineMath math="\boldsymbol{w}=(0,4)" />、<InlineMath math="c=2" /> とする。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>結合法則：<InlineMath math="(\boldsymbol{u}+\boldsymbol{v})+\boldsymbol{w}=(4,1)+(0,4)=(4,5)" />、<InlineMath math="\boldsymbol{u}+(\boldsymbol{v}+\boldsymbol{w})=(1,2)+(3,3)=(4,5)" /> となり一致する。</li>
                    <li>分配法則 1：<InlineMath math="c(\boldsymbol{u}+\boldsymbol{v})=2(4,1)=(8,2)" />、<InlineMath math="c\boldsymbol{u}+c\boldsymbol{v}=(2,4)+(6,-2)=(8,2)" /> となり一致する。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 （公理を満たさない例（逆ベクトルの欠如））">
                <p><InlineMath math="\mathbb{R}^2" /> の第1象限 <InlineMath math="S=\{(x,y)\mid x\geq 0,\ y\geq 0\}" /> に通常の和とスカラー倍を考える。和と非負のスカラー倍については <InlineMath math="S" /> の中で閉じている。しかし <InlineMath math="(1,1)\in S" /> に対し、<InlineMath math="(1,1)+\boldsymbol{w}=(0,0)" /> となるベクトルは <InlineMath math="\boldsymbol{w}=(-1,-1)" /> のみであり、これは <InlineMath math="S" /> に属さない。したがって逆ベクトルの存在（公理4）が成り立たず、<InlineMath math="S" /> はベクトル空間ではない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 （公理を満たさない例（分配法則の破れ））">
                <p><InlineMath math="\mathbb{R}^2" /> に通常の和と、<InlineMath math="c(a,b)=(ca,\,b)" /> というスカラー倍を定める。このとき <InlineMath math="(1+1)(1,1)=2(1,1)=(2,1)" /> であるのに対し、<InlineMath math="1(1,1)+1(1,1)=(1,1)+(1,1)=(2,2)" /> である。<InlineMath math="(2,1)\neq(2,2)" /> より分配法則 <InlineMath math="(c+d)\boldsymbol{u}=c\boldsymbol{u}+d\boldsymbol{u}" />（公理7）が成り立たないので、この演算ではベクトル空間にならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基本的な性質
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な性質</h2>

            <ContentBox type="proposition" title="Proposition 1.1-1 （ベクトル空間の基本性質）">
                <p>
                    任意のベクトル空間 <InlineMath math="V" /> において、以下の性質が成り立つ。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><strong>零ベクトルの一意性：</strong> 条件を満たす <InlineMath math="\boldsymbol{0}" /> は、空間内にただ1つ存在する。</li>
                    <li><strong>逆元の一意性：</strong> 任意の <InlineMath math="\boldsymbol{u}" /> に対し、逆元 <InlineMath math="-\boldsymbol{u}" /> はただ1つ存在する。</li>
                    <li><strong>零スカラー・零ベクトルの性質：</strong><BlockMath math="0\boldsymbol{u} = \boldsymbol{0}, \quad c\boldsymbol{0} = \boldsymbol{0}" />が成り立つ（左辺の <InlineMath math="0" /> はスカラー、右辺の <InlineMath math="\boldsymbol{0}" /> は零ベクトル）。</li>
                    <li><BlockMath math="(-1)\boldsymbol{u} = -\boldsymbol{u}" />が成り立つ。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 1.1-1 は、零ベクトルや逆ベクトルが一意に定まること、<InlineMath math="0\boldsymbol{u}=\boldsymbol{0}" /> であることなど、数ベクトルでは自然に使ってきた性質が、8つの公理だけから導けることを保証します。以降の議論では断りなくこれらを使うので、ここで公理だけを根拠にして丁寧に証明しておきます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>まず補助的な事実として、<InlineMath math="V" /> の元 <InlineMath math="\boldsymbol{x}" /> が <InlineMath math="\boldsymbol{x}+\boldsymbol{x}=\boldsymbol{x}" /> を満たすならば <InlineMath math="\boldsymbol{x}=\boldsymbol{0}" /> であることを示す。両辺に <InlineMath math="-\boldsymbol{x}" /> を加えて、結合法則と逆ベクトルの公理から <InlineMath math="\boldsymbol{x}+\boldsymbol{x}+(-\boldsymbol{x})=\boldsymbol{x}+(-\boldsymbol{x})" />、すなわち <InlineMath math="\boldsymbol{x}+\boldsymbol{0}=\boldsymbol{0}" /> を得る。零ベクトルの公理より左辺は <InlineMath math="\boldsymbol{x}" /> であるから、<InlineMath math="\boldsymbol{x}=\boldsymbol{0}" /> である。</p>
                <p className="mt-2"><strong>性質 1（零ベクトルの一意性）</strong>：<InlineMath math="\boldsymbol{0}_1,\boldsymbol{0}_2" /> をともに零ベクトルの条件を満たすベクトルとする。<InlineMath math="\boldsymbol{0}_1" /> が零ベクトルであることから <InlineMath math="\boldsymbol{0}_2+\boldsymbol{0}_1=\boldsymbol{0}_2" />、<InlineMath math="\boldsymbol{0}_2" /> が零ベクトルであることから <InlineMath math="\boldsymbol{0}_1+\boldsymbol{0}_2=\boldsymbol{0}_1" /> である。交換法則より左辺どうしは等しいので、<InlineMath math="\boldsymbol{0}_1=\boldsymbol{0}_2" /> である。</p>
                <p className="mt-2"><strong>性質 2（逆元の一意性）</strong>：<InlineMath math="\boldsymbol{u}" /> の逆元を <InlineMath math="\boldsymbol{a},\boldsymbol{b}" /> とする（<InlineMath math="\boldsymbol{u}+\boldsymbol{a}=\boldsymbol{u}+\boldsymbol{b}=\boldsymbol{0}" />）。交換法則により <InlineMath math="\boldsymbol{a}+\boldsymbol{u}=\boldsymbol{0}" /> でもあるから</p>
                <BlockMath math="\boldsymbol{a}=\boldsymbol{a}+\boldsymbol{0}=\boldsymbol{a}+(\boldsymbol{u}+\boldsymbol{b})=(\boldsymbol{a}+\boldsymbol{u})+\boldsymbol{b}=\boldsymbol{0}+\boldsymbol{b}=\boldsymbol{b}" />
                <p className="mt-2">となり、逆元はただ1つである。</p>
                <p className="mt-2"><strong>性質 3（<InlineMath math="0\boldsymbol{u}=\boldsymbol{0}" /> と <InlineMath math="c\boldsymbol{0}=\boldsymbol{0}" />）</strong>：分配法則 2 より <InlineMath math="0\boldsymbol{u}=(0+0)\boldsymbol{u}=0\boldsymbol{u}+0\boldsymbol{u}" /> であるから、補助的な事実により <InlineMath math="0\boldsymbol{u}=\boldsymbol{0}" /> である。同様に、分配法則 1 より <InlineMath math="c\boldsymbol{0}=c(\boldsymbol{0}+\boldsymbol{0})=c\boldsymbol{0}+c\boldsymbol{0}" /> であるから、<InlineMath math="c\boldsymbol{0}=\boldsymbol{0}" /> である。</p>
                <p className="mt-2"><strong>性質 4（<InlineMath math="(-1)\boldsymbol{u}=-\boldsymbol{u}" />）</strong>：分配法則 2、単位元の作用、性質 3 より <InlineMath math="\boldsymbol{u}+(-1)\boldsymbol{u}=1\boldsymbol{u}+(-1)\boldsymbol{u}=(1+(-1))\boldsymbol{u}=0\boldsymbol{u}=\boldsymbol{0}" /> である。よって <InlineMath math="(-1)\boldsymbol{u}" /> は <InlineMath math="\boldsymbol{u}" /> の逆元であり、性質 2 から <InlineMath math="-\boldsymbol{u}" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                証明した性質を、多項式空間の具体的な元で確かめてみましょう。
            </p>


            <ContentBox type="example" title="Example 1.1-4 （多項式空間での確認）">
                <p>2次以下の実数係数多項式全体の集合を <InlineMath math="\mathbb{R}[x]_{\leq 2}" /> と書く（多項式の和と実数倍でベクトル空間になることは、§1.2 で改めて扱う）。その元 <InlineMath math="p(x)=x^2+3x-2" /> を考える。<InlineMath math="(-1)p(x)=-x^2-3x+2" /> であり、<InlineMath math="p(x)+(-1)p(x)=0" />（零多項式）となるので、<InlineMath math="(-1)p(x)" /> が <InlineMath math="p(x)" /> の逆元である（Proposition 1.1-1 の性質 4）。また <InlineMath math="0\cdot p(x)=0\cdot x^2+0\cdot x+0=0" /> であり、零スカラーと <InlineMath math="p" /> の積が零多項式になること（性質 3）が確認できる。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">スカラー体の役割</h2>
            <ContentBox type="remark" title={<span>スカラー体の役割（<InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{C}" />）</span>}>
                <p>
                    ベクトル空間は「どの数（スカラー）の集合の上で考えるか」によって性質が変わります。<br />
                    実数体 <InlineMath math="\mathbb{R}" /> 上で考える場合（実ベクトル空間）と、複素数体 <InlineMath math="\mathbb{C}" /> 上で考える場合（複素ベクトル空間）が代表的です。
                    特に固有値を扱う際には、実行列であっても複素数の範囲で考える（<InlineMath math="\mathbb{C}" /> 上のベクトル空間とみなす）ことが不可欠になります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、スカラー体の取り方によって何が変わるのかを、複素数全体の集合を例にして見てみましょう。
            </p>


            <ContentBox type="example" title="Example 1.1-5 （スカラー体による性質の違い）">
                <p>複素数全体 <InlineMath math="\mathbb{C}" /> を <InlineMath math="\mathbb{C}" /> 上のベクトル空間とみると、任意の <InlineMath math="a+bi" /> は <InlineMath math="(a+bi)\cdot 1" /> と書けるので、<InlineMath math="1" /> ひとつですべての元を表せる。一方 <InlineMath math="\mathbb{C}" /> を <InlineMath math="\mathbb{R}" /> 上のベクトル空間とみると、<InlineMath math="a+bi=a\cdot 1+b\cdot i" /> のように、実数係数では <InlineMath math="1" /> と <InlineMath math="i" /> の2つが必要になる。同じ集合でも、スカラー体の選び方によってベクトル空間としての構造が変わる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                以上で「ベクトル空間の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「ベクトル空間の例」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ベクトル空間</strong>とは、和とスカラー倍が定義され、8つの公理を満たす集合のことである（Definition 1.1-1）。</li>
                    <li>数ベクトル空間（<InlineMath math="\mathbb{R}^n" />）は、公理を成分ごとの計算で確かめられる最も基本的なベクトル空間である（Example 1.1-1）。公理を1つでも満たさない集合はベクトル空間ではない（Example 1.1-2、Example 1.1-3）。</li>
                    <li>ベクトル空間の公理から、零ベクトルや逆元の一意性など、演算の基本的な性質が論理的に導かれる（Proposition 1.1-1）。</li>
                    <li>公理を1つでも満たさない集合はベクトル空間にならない。逆ベクトルが存在しない第1象限や、分配法則が破れる演算は反例である（Example 1.1-2、Example 1.1-3）。</li>
                    <li>スカラー体が <InlineMath math="\mathbb{R}" /> か <InlineMath math="\mathbb{C}" /> かで、同じ集合でも必要なベクトルの個数が変わる（Example 1.1-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
