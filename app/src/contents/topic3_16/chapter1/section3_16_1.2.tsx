import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfCategories() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、これまで学んだ構造を圏として整理し、あわせて写像を射としない圏も紹介します。ここで挙げる圏は、以後の章で繰り返し使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">構造をもつ集合の圏</h2>
            <p className="leading-relaxed">代数や位相で扱う対象は、多くの場合「集合に構造を加えたもの」であり、射は「構造を保つ写像」です。この場合、確認すべきことは2つだけです。恒等写像が構造を保つことと、構造を保つ写像の合成が構造を保つことです。結合律と単位律は、写像の性質から自動的に従います。</p>

            <ContentBox type="example" title="Example 1.2-1 (代数系の圏)">
                <p>次はすべて圏である。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbf{Grp}" />：群と群準同型</li>
                    <li><InlineMath math="\mathbf{Ab}" />：アーベル群と群準同型</li>
                    <li><InlineMath math="\mathbf{Ring}" />：単位元をもつ環と、単位元を保つ環準同型</li>
                    <li><InlineMath math="\mathbf{CRing}" />：可換環と環準同型</li>
                    <li><InlineMath math="R\text{-}\mathbf{Mod}" />：環 <InlineMath math="R" /> 上の左加群と加群準同型</li>
                    <li><InlineMath math="\mathbf{Vect}_k" />：体 <InlineMath math="k" /> 上のベクトル空間と線形写像</li>
                </ul>
                <p>たとえば群準同型 <InlineMath math="f \colon G \to H" />、<InlineMath math="g \colon H \to K" /> について、<InlineMath math="g(f(xy)) = g(f(x)) g(f(y))" /> なので <InlineMath math="g \circ f" /> も群準同型である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (位相空間の圏)">
                <p>位相空間と連続写像は圏 <InlineMath math="\mathbf{Top}" /> をなす。連続写像の合成と恒等写像は連続だからである。位相空間 <InlineMath math="X" /> と点 <InlineMath math="x_0 \in X" /> の組を<b>基点付き空間（pointed space）</b>という。基点付き空間と、基点を基点に送る連続写像は、圏 <InlineMath math="\mathbf{Top}_{\ast}" /> をなす。</p>
            </ContentBox>
            <p className="leading-relaxed">ある圏の対象や射の一部だけを取り出して、再び圏になることがあります。上の <InlineMath math="\mathbf{Ab}" /> と <InlineMath math="\mathbf{Grp}" /> の関係がその例です。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (部分圏)">
                <p>圏 <InlineMath math="\mathcal{C}" /> の対象の一部と射の一部からなり、恒等射と合成について閉じているものを <InlineMath math="\mathcal{C}" /> の<b>部分圏（subcategory）</b>という。部分圏 <InlineMath math="\mathcal{D}" /> が、その任意の対象 <InlineMath math="A, B" /> について次を満たすとき、<b>充満部分圏（full subcategory）</b>という。</p>
                <BlockMath math="\mathrm{Hom}_{\mathcal{D}}(A, B) = \mathrm{Hom}_{\mathcal{C}}(A, B)" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (充満な部分圏と充満でない部分圏)">
                <p><InlineMath math="\mathbf{Ab}" /> は <InlineMath math="\mathbf{Grp}" /> の充満部分圏である。有限次元ベクトル空間の全体は <InlineMath math="\mathbf{Vect}_k" /> の充満部分圏 <InlineMath math="\mathbf{FinVect}_k" /> をなす。一方、集合を対象とし単射だけを射とする圏は <InlineMath math="\mathbf{Set}" /> の部分圏だが、充満ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">充満部分圏は、対象を指定するだけで定まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">写像を射としない圏</h2>
            <p className="leading-relaxed">圏の射が写像でなくてもよいことは、扱える範囲を大きく広げます。まず、順序の構造が圏になります。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (前順序集合の圏)">
                <p>反射律と推移律を満たす関係 <InlineMath math="\leq" /> をもつ集合 <InlineMath math="P" /> を<b>前順序集合（preordered set）</b>という。<InlineMath math="P" /> の元を対象とし、<InlineMath math="a \leq b" /> のときに限って射 <InlineMath math="a \to b" /> がちょうど1つあると定めた圏を、<InlineMath math="P" /> の定める圏という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-4 (小さな圏)">
                <p>順序集合 <InlineMath math="\{0\}" />、<InlineMath math="\{0 \leq 1\}" /> の定める圏をそれぞれ <InlineMath math="\mathbf{1}" />、<InlineMath math="\mathbf{2}" /> と書く。<InlineMath math="\mathbf{2}" /> は2つの恒等射と1本の射 <InlineMath math="0 \to 1" /> をもつ。推移律が合成を、反射律が恒等射を与える。また、対象のほかには恒等射しかもたない圏を<b>離散圏（discrete category）</b>という。対象のない圏 <InlineMath math="\mathbf{0}" /> も離散圏である。</p>
            </ContentBox>
            <p className="leading-relaxed">次の2つの例は、後の章で重要になります。</p>

            <ContentBox type="example" title="Example 1.2-5 (行列の圏)">
                <p>体 <InlineMath math="k" /> をとる。自然数 <InlineMath math="n \geq 0" /> を対象とし、射 <InlineMath math="n \to m" /> を <InlineMath math="m \times n" /> 行列、合成を行列の積、恒等射を単位行列とすると、圏 <InlineMath math="\mathbf{Mat}_k" /> ができる。結合律は行列の積の結合法則である。<InlineMath math="n = 0" /> または <InlineMath math="m = 0" /> のとき、射は空の行列1つだけとする。</p>
            </ContentBox>
            <p className="leading-relaxed">もう一つの例は、3-13 位相幾何学で学んだホモトピーから生じます。連続写像 <InlineMath math="f" /> のホモトピー類を <InlineMath math="[f]" /> と書きます。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (ホモトピー圏)">
                <p>位相空間を対象とし、連続写像のホモトピー類を射とすると、次の合成により圏 <InlineMath math="\mathbf{hTop}" /> が定まる。</p>
                <BlockMath math="[g] \circ [f] = [g \circ f]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成が代表元によらないことを示す。<InlineMath math="H" /> を <InlineMath math="f" /> から <InlineMath math="f'" /> へのホモトピー、<InlineMath math="K" /> を <InlineMath math="g" /> から <InlineMath math="g'" /> へのホモトピーとする。写像 <InlineMath math="(x, t) \mapsto K(H(x, t), t)" /> は連続で、<InlineMath math="t = 0" /> で <InlineMath math="g \circ f" />、<InlineMath math="t = 1" /> で <InlineMath math="g' \circ f'" /> に一致する。よって <InlineMath math="[g \circ f] = [g' \circ f']" /> である。結合律と単位律は、代表元の合成についての等式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathbf{hTop}" /> の射は写像の集まりであり、「点をどこに送るか」は定まりません。それでも圏としての議論はすべて適用できます。</p>

            <ContentBox type="remark" title="対象の中身を見ない視点">
                <p>圏の言葉では、対象の「元」を直接語ることができません。使えるのは射とその合成だけです。これは不便に見えますが、元をもたない対象にも同じ議論が通用するという利点があります。Chapter 4 の米田の補題は、対象が射との関係だけで決まることを保証します。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、単射や全射といった概念を、射の合成だけで言い表します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>構造をもつ集合と構造を保つ写像は圏をなす。</li>
                    <li>対象を制限し、射をすべて残した部分圏が充満部分圏である。</li>
                    <li>前順序集合、モノイド、行列も圏とみなせる。</li>
                    <li>連続写像のホモトピー類を射とする圏 <InlineMath math="\mathbf{hTop}" /> がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
