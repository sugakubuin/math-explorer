import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function CategoryAxioms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">群と群準同型、位相空間と連続写像、ベクトル空間と線形写像。数学の多くの分野は、「対象」と「対象の間の構造を保つ写像」の組で成り立っています。<b>圏論（category theory）</b>は、この共通の形だけを取り出して調べる理論です。本節では、その出発点である圏の公理を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">圏の定義</h2>
            <p className="leading-relaxed">写像の合成について私たちが繰り返し使うのは、結合法則と、恒等写像が何も変えないことの2つです。元や写像であることを忘れて、この2つだけを公理にします。</p>

            <ContentBox type="definition" title="Definition 1.1-1 (圏)">
                <p><b>圏（category）</b> <InlineMath math="\mathcal{C}" /> は、次のデータからなる。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><b>対象（object）</b>の集まり <InlineMath math="\mathrm{Ob}(\mathcal{C})" /></li>
                    <li>対象 <InlineMath math="A, B" /> ごとの<b>射（morphism、arrow）</b>の集合 <InlineMath math="\mathrm{Hom}_{\mathcal{C}}(A, B)" />（<InlineMath math="\mathrm{Hom}(A, B)" />、<InlineMath math="\mathcal{C}(A, B)" /> とも書く）</li>
                    <li>対象 <InlineMath math="A, B, C" /> ごとの<b>合成（composition）</b>。射 <InlineMath math="f \in \mathrm{Hom}(A, B)" />、<InlineMath math="g \in \mathrm{Hom}(B, C)" /> に射 <InlineMath math="g \circ f \in \mathrm{Hom}(A, C)" />（<InlineMath math="gf" /> とも書く）を対応させる</li>
                    <li>対象 <InlineMath math="A" /> ごとの<b>恒等射（identity morphism）</b> <InlineMath math="\mathrm{id}_A \in \mathrm{Hom}(A, A)" />（<InlineMath math="1_A" /> とも書く）</li>
                </ul>
                <p>射 <InlineMath math="f \in \mathrm{Hom}(A, B)" /> を <InlineMath math="f \colon A \to B" /> と書き、<InlineMath math="A" /> を<b>始域（domain、source）</b>、<InlineMath math="B" /> を<b>終域（codomain、target）</b>という。異なる組 <InlineMath math="(A, B)" /> の射の集合は交わらないとする。これらは次の2つの公理を満たす。</p>
                <p>(1) <b>結合律</b>：合成できる任意の射 <InlineMath math="f, g, h" /> について次が成り立つ。</p>
                <BlockMath math="(h \circ g) \circ f = h \circ (g \circ f)" />
                <p>(2) <b>単位律</b>：任意の射 <InlineMath math="f \colon A \to B" /> について次が成り立つ。</p>
                <BlockMath math="\mathrm{id}_B \circ f = f = f \circ \mathrm{id}_A" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (集合の圏)">
                <p>すべての集合を対象とし、写像を射とし、写像の合成と恒等写像を用いると圏になる。これを<b>集合の圏（category of sets）</b> <InlineMath math="\mathbf{Set}" /> という。<InlineMath math="f \colon A \to B" />、<InlineMath math="g \colon B \to C" />、<InlineMath math="h \colon C \to D" /> と <InlineMath math="a \in A" /> について、<InlineMath math="((h \circ g) \circ f)(a)" /> と <InlineMath math="(h \circ (g \circ f))(a)" /> はともに <InlineMath math="h(g(f(a)))" /> である。単位律は <InlineMath math="\mathrm{id}_B(f(a)) = f(a) = f(\mathrm{id}_A(a))" /> から従う。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (モノイドは対象が1つの圏)">
                <p><b>モノイド（monoid）</b>とは、結合法則を満たす演算と単位元をもつ集合である。モノイド <InlineMath math="M" /> に対し、対象をただ1つの記号 <InlineMath math="\ast" />、射の集合を <InlineMath math="\mathrm{Hom}(\ast, \ast) = M" />、合成を <InlineMath math="M" /> の演算、恒等射を単位元とすると圏になる。圏の公理は、モノイドの公理そのものである。この圏を <InlineMath math="\mathbf{B}M" /> と書く。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>圏の射と合成。一般の場合を示した。</>}>
                <Fig1_1_1 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="\mathbf{B}M" /> の射は、写像ではありません。圏の射は「始域と終域をもち、合成できる何か」であれば十分で、元の対応である必要はないのです。矢印を並べた図で、どの道をたどって合成しても同じ射になるとき、その図は<b>可換（commutative）</b>であるといい、図そのものを<b>可換図式（commutative diagram）</b>と呼びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">恒等射の一意性と圏の大きさ</h2>
            <p className="leading-relaxed">公理だけから導ける最初の性質は、恒等射が合成の振る舞いで特徴づけられることです。</p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (恒等射の一意性)">
                <p>対象 <InlineMath math="A" /> の射 <InlineMath math="e \colon A \to A" /> が、任意の射 <InlineMath math="f \colon A \to B" /> について <InlineMath math="f \circ e = f" /> を満たすならば、次が成り立つ。</p>
                <BlockMath math="e = \mathrm{id}_A" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B = A" />、<InlineMath math="f = \mathrm{id}_A" /> とすると <InlineMath math="\mathrm{id}_A \circ e = \mathrm{id}_A" /> である。一方、単位律により <InlineMath math="\mathrm{id}_A \circ e = e" /> である。よって <InlineMath math="e = \mathrm{id}_A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この命題により、恒等射は圏のデータというより、合成から定まるものだといえます。次に、対象や射の「個数」に関する注意を述べます。すべての集合の集まりは集合ではありません（素朴集合論のラッセルのパラドックス）。そこで次の区別をします。</p>

            <ContentBox type="definition" title="Definition 1.1-2 (小圏)">
                <p>対象の全体 <InlineMath math="\mathrm{Ob}(\mathcal{C})" /> が集合である圏を<b>小圏（small category）</b>という。小圏でない圏を<b>大きな圏（large category）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-3 (小圏と大きな圏)">
                <p><InlineMath math="\mathbf{B}M" /> は対象が1つなので小圏である。<InlineMath math="\mathbf{Set}" /> は、対象の全体が集合でないので大きな圏である。ただし、集合 <InlineMath math="A, B" /> の間の写像の全体は集合なので、Definition 1.1-1 の要請は満たしている。</p>
            </ContentBox>
            <p className="leading-relaxed">大きな圏を扱うときの「集まり」は、集合論でいう<b>クラス（class）</b>です。本コースの議論は、この区別に注意すれば素朴に進められます。</p>

            <ContentBox type="remark" title="局所小圏という言い方">
                <p>文献によっては、射の全体 <InlineMath math="\mathrm{Hom}(A, B)" /> が集合でない場合も圏と呼び、集合になるものを<b>局所小圏（locally small category）</b>と呼びます。本コースの Definition 1.1-1 では <InlineMath math="\mathrm{Hom}(A, B)" /> が集合であることを要請しているので、単に圏といえば局所小圏のことです。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、既知の数学的構造がどのように圏になるかを見ていきます。</p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>圏は、対象、射、合成、恒等射からなり、結合律と単位律を満たす。</li>
                    <li>射は写像とは限らない。モノイドは対象が1つの圏である。</li>
                    <li>恒等射は合成の性質から一意に定まる。</li>
                    <li>対象全体が集合である圏を小圏という。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
