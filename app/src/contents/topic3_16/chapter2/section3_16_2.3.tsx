import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FaithfulFullEssentiallySurjective() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関手は、圏の情報を別の圏へ運びます。その際、射が区別されなくなったり、行き先の射や対象に取りこぼしが出たりします。本節では、取りこぼしの有無を表す3つの性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">忠実・充満・本質的全射</h2>
            <p className="leading-relaxed">関手 <InlineMath math="F" /> は、対象の組 <InlineMath math="A, B" /> ごとに射の集合の間の写像を定めます。これを <InlineMath math="F_{A, B}" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (忠実・充満)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> の定める次の写像を考える。</p>
                <BlockMath math="F_{A, B} \colon \mathrm{Hom}_{\mathcal{C}}(A, B) \to \mathrm{Hom}_{\mathcal{D}}(FA, FB)" />
                <p>すべての <InlineMath math="A, B" /> で <InlineMath math="F_{A, B}" /> が単射であるとき <InlineMath math="F" /> は<b>忠実（faithful）</b>、全射であるとき<b>充満（full）</b>であるという。忠実かつ充満な関手を<b>充満忠実（fully faithful）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (忠実だが充満でない関手)">
                <p>忘却関手 <InlineMath math="U \colon \mathbf{Grp} \to \mathbf{Set}" /> は忠実である。2つの準同型が写像として等しければ、準同型として等しい。しかし充満ではない。たとえば <InlineMath math="\mathbb{Z}" /> の写像 <InlineMath math="x \mapsto x + 1" /> は準同型でない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-2 (充満だが忠実でない関手)">
                <p>連続写像をそのホモトピー類に送る関手 <InlineMath math="\mathbf{Top} \to \mathbf{hTop}" /> は充満である。しかし、<InlineMath math="[0, 1]" /> から自分自身への恒等写像と定数写像はホモトピックなので、忠実ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">忠実性は「対象の上で単射」を意味しないことに注意します。対象についての性質は、同型を使って述べます。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (本質的全射)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が<b>本質的全射（essentially surjective）</b>であるとは、<InlineMath math="\mathcal{D}" /> の任意の対象 <InlineMath math="D" /> に対し、<InlineMath math="F A \cong D" /> となる <InlineMath math="\mathcal{C}" /> の対象 <InlineMath math="A" /> が存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (行列の圏からベクトル空間の圏へ)">
                <p><InlineMath math="F \colon \mathbf{Mat}_k \to \mathbf{FinVect}_k" /> を、<InlineMath math="n" /> を <InlineMath math="k^n" /> に、行列をその定める線形写像に送る関手とする。線形写像 <InlineMath math="k^n \to k^m" /> は表現行列とちょうど対応するので、<InlineMath math="F" /> は充満忠実である。任意の有限次元空間はある <InlineMath math="k^n" /> と同型なので、<InlineMath math="F" /> は本質的全射である。ただし、すべての空間が <InlineMath math="k^n" /> の形をしているわけではない。</p>
            </ContentBox>
            <p className="leading-relaxed">充満忠実な関手は、対象の同型類を区別する力をもちます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (充満忠実関手は同型を反映する)">
                <p><InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> を充満忠実とする。次が成り立つ。</p>
                <p>(1) <InlineMath math="F f" /> が同型射ならば、<InlineMath math="f \colon A \to B" /> は同型射である。</p>
                <p>(2) <InlineMath math="F A \cong F B" /> ならば、<InlineMath math="A \cong B" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 充満性により <InlineMath math="F g = (F f)^{-1}" /> となる <InlineMath math="g \colon B \to A" /> がある。<InlineMath math="F(g f) = F g\, F f = F(\mathrm{id}_A)" /> なので、忠実性により <InlineMath math="g f = \mathrm{id}_A" /> である。同様に <InlineMath math="f g = \mathrm{id}_B" /> である。</p>
                <p>(2) 同型射 <InlineMath math="u \colon FA \to FB" /> に対し、充満性により <InlineMath math="F f = u" /> となる <InlineMath math="f" /> がある。(1) により <InlineMath math="f" /> は同型射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">圏の同型と充満部分圏</h2>
            <p className="leading-relaxed">2つの圏が「同じ」であることの最も厳しい意味は、互いに逆な関手があることです。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (圏の同型)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が<b>圏の同型（isomorphism of categories）</b>であるとは、<InlineMath math="G F = \mathrm{Id}_{\mathcal{C}}" /> かつ <InlineMath math="F G = \mathrm{Id}_{\mathcal{D}}" /> となる関手 <InlineMath math="G" /> が存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (アーベル群と整数環上の加群)">
                <p>アーベル群には、<InlineMath math="n x" />（<InlineMath math="x" /> の <InlineMath math="n" /> 個の和と、その逆元）により、<InlineMath math="\mathbb{Z}" /> 加群の構造がただ一通りに入る。群準同型は自動的に <InlineMath math="\mathbb{Z}" /> 線形である。よって、構造を忘れる関手 <InlineMath math="\mathbb{Z}\text{-}\mathbf{Mod} \to \mathbf{Ab}" /> は圏の同型である。</p>
            </ContentBox>
            <p className="leading-relaxed">圏の同型は、射と対象の両方の全単射として判定できます。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (圏の同型の判定)">
                <p>関手 <InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が圏の同型であるための必要十分条件は、<InlineMath math="F" /> が充満忠実で、対象の上で全単射であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>逆関手 <InlineMath math="G" /> があれば、<InlineMath math="G" /> は対象の対応の逆を与え、<InlineMath math="g \mapsto G g" /> が <InlineMath math="F_{A, B}" /> の逆写像を与える。逆に条件を仮定する。<InlineMath math="G D" /> を <InlineMath math="F A = D" /> となるただ一つの <InlineMath math="A" /> とし、<InlineMath math="g \colon D \to D'" /> に対して <InlineMath math="G g = F_{GD, GD'}^{-1}(g)" /> とする。<InlineMath math="F(G g\, G g') = g g'" /> と忠実性により、<InlineMath math="G" /> は合成を保つ。恒等射も同様である。作り方から <InlineMath math="G" /> は <InlineMath math="F" /> の逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">充満忠実性は、部分圏への埋め込みとして理解できます。<InlineMath math="F" /> が充満忠実ならば、<InlineMath math="F" /> は <InlineMath math="\mathcal{C}" /> の射を、像の対象からなる <InlineMath math="\mathcal{D}" /> の充満部分圏の射と、過不足なく対応させます。ただし、異なる対象が同じ対象に移ることはあります。</p>

            <ContentBox type="example" title="Example 2.3-5 (同型でないが本質的に同じ圏)">
                <p>2つの対象 <InlineMath math="a, b" /> と、どの順序対の間にも射がちょうど1つある圏 <InlineMath math="\mathcal{E}" /> を考える。唯一の関手 <InlineMath math="\mathcal{E} \to \mathbf{1}" /> は充満忠実かつ本質的全射である。しかし対象の個数が違うので、圏の同型ではない。<InlineMath math="\mathcal{E}" /> の中で <InlineMath math="a" /> と <InlineMath math="b" /> は同型なので、区別する意味がないのである。</p>
            </ContentBox>
            <p className="leading-relaxed">Example 2.3-3 と Example 2.3-5 は、圏の同型が厳しすぎる基準であることを示しています。</p>

            <ContentBox type="remark" title="圏同値への準備">
                <p>充満忠実かつ本質的全射な関手がある2つの圏は、同型な対象を重複して数えているかどうかを除けば、同じ圏です。この関係は圏同値と呼ばれます。正確な定義には、関手と関手の間の対応である自然変換が必要です。Chapter 3 で自然変換を導入したのち、§3.3 で圏同値を定義し、ここで述べた2つの性質で特徴づけます。</p>
            </ContentBox>
            <p className="leading-relaxed">次章では、その自然変換を学びます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>忠実・充満は、射の集合の対応の単射性・全射性である。</li>
                    <li>本質的全射は、同型を除いた対象の全射性である。</li>
                    <li>充満忠実な関手は同型を反映する。</li>
                    <li>圏の同型は、充満忠実で対象の上で全単射な関手である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
