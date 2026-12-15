import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421ee } from '../figures/Figures';

export default function KripkeSemantics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">古典論理では、真と偽の2つの値で式の意味が決まりました。直観主義論理は、「証明できる」ことを真理とみなすので、この意味では扱えません。また、「必然的に」「可能である」といった様相の言葉も、2つの値では表せません。</p>

            <p className="leading-relaxed">クリプキは、複数の「状況」とその間の到達関係を考えることで、2種類の論理にきれいな意味を与えました。この節では命題論理に限って扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直観主義論理のクリプキモデル</h2>

            <p className="leading-relaxed">状況は、知識の段階だと考えます。先に進むと知っていることは増えますが、減りません。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (直観主義のクリプキモデル)">
                <p>空でない半順序集合 <InlineMath math="(W, \leq)" /> と、各命題記号 <InlineMath math="p" /> に対する上に閉じた集合 <InlineMath math="V(p) \subseteq W" /> の組を<b>クリプキモデル</b>（Kripke model）という。<InlineMath math="w \Vdash A" /> を次で定める。<InlineMath math="w \Vdash p" /> は <InlineMath math="w \in V(p)" />。<InlineMath math="\land, \lor" /> は通常どおり。<InlineMath math="w \Vdash A \to B" /> は、すべての <InlineMath math="v \geq w" /> で <InlineMath math="v \Vdash A" /> ならば <InlineMath math="v \Vdash B" />。<InlineMath math="w \Vdash \neg A" /> は、すべての <InlineMath math="v \geq w" /> で <InlineMath math="v \Vdash A" /> でないこと。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-1 (排中律の反例)">
                <p><InlineMath math="W = \{ w_0 \lt w_1 \}" />、<InlineMath math="V(p) = \{ w_1 \}" /> とする。<InlineMath math="w_0 \Vdash p" /> ではない。また <InlineMath math="w_1 \Vdash p" /> なので <InlineMath math="w_0 \Vdash \neg p" /> でもない。よって <InlineMath math="w_0" /> では <InlineMath math="p \lor \neg p" /> が成り立たない。</p>
            </ContentBox>

            <Figure label="Figure 6.5-1" caption={<>排中律の反例モデル。知識が進むと <InlineMath math="p" /> が分かるが、今は分からない</>}>
                <Fig421ee />
            </Figure>

            <p className="leading-relaxed">下の定理が、この意味論と LJ の一致を述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (直観主義論理の健全性と完全性)">
                <p>命題論理の式 <InlineMath math="A" /> について、<InlineMath math="\Rightarrow A" /> が LJ で証明できることと、すべてのクリプキモデルのすべての点で <InlineMath math="A" /> が成り立つことは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>健全性は、<InlineMath math="w" /> で左辺がすべて成り立てば右辺が成り立つ、という性質が各規則で保たれることを、充足関係の単調性を使って確かめる。</p>
                <p className="mt-2">完全性を示す。LJ で有限個の仮定から導ける式で閉じ、すべての式を含むことはなく、<InlineMath math="B \lor C" /> を含めば <InlineMath math="B" /> か <InlineMath math="C" /> を含む式の集合を<b>素な理論</b>という。<InlineMath math="A" /> が証明できないとき、リンデンバウムの補題と同様に、式を順に調べて加えることで、<InlineMath math="A" /> を含まない素な理論 <InlineMath math="\Gamma_0" /> が作れる。素な理論の全体を包含で順序づけ、<InlineMath math="V(p) = \{ \Gamma : p \in \Gamma \}" /> とする。<InlineMath math="\Gamma \Vdash B \iff B \in \Gamma" /> を式の構造の帰納法で示す。<InlineMath math="\to" /> の場合、<InlineMath math="B \to C \notin \Gamma" /> なら <InlineMath math="\Gamma \cup \{ B \}" /> から <InlineMath math="C" /> は導けないので、同じ構成で <InlineMath math="B" /> を含み <InlineMath math="C" /> を含まない素な理論 <InlineMath math="\Delta \supseteq \Gamma" /> がある。<InlineMath math="\neg" /> も同様である。よって <InlineMath math="\Gamma_0" /> で <InlineMath math="A" /> は成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">完全性を使うと、選言性質が模型の作り方からも分かります。</p>

            <ContentBox type="example" title="Example 6.5-2 (選言性質の意味論的な証明)">
                <p><InlineMath math="A" /> も <InlineMath math="B" /> も証明できないとき、各反例モデルの下に新しい根を置く。根では、単調性により <InlineMath math="A" /> も <InlineMath math="B" /> も成り立たないので、<InlineMath math="A \lor B" /> は成り立たない。これは前々節の選言性質の別証明である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">様相論理のクリプキモデル</h2>

            <p className="leading-relaxed">次に、必然性を表す記号 <InlineMath math="\Box" /> を考えます。</p>

            <ContentBox type="definition" title="Definition 6.5-2 (様相論理の意味論)">
                <p>命題論理の言語に、<InlineMath math="\Box" />（必然）を加え、<InlineMath math="\Diamond A = \neg \Box \neg A" /> とする。空でない集合 <InlineMath math="W" />、関係 <InlineMath math="R \subseteq W^2" />、命題記号の解釈 <InlineMath math="V" /> の組を<b>様相のクリプキモデル</b>という。結合子は古典論理の通常の意味で、<InlineMath math="\Box" /> は次で定める。</p>
                <BlockMath math="w \Vdash \Box A \iff \forall v \, (w R v \to v \Vdash A)" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-3 (到達関係と公理)">
                <p>すべての <InlineMath math="w" /> で <InlineMath math="wRw" /> なら、<InlineMath math="\Box A \to A" /> はどの点でも真である。<InlineMath math="R" /> が反射的でない点 <InlineMath math="w" /> で、<InlineMath math="p" /> が <InlineMath math="w" /> 以外で真なら、<InlineMath math="\Box p" /> は真で <InlineMath math="p" /> は偽になりうる。公理の形と関係の性質が対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">意味論に対応する証明の体系も用意します。</p>

            <ContentBox type="definition" title="Definition 6.5-3 (体系K)">
                <p>命題論理の恒真式と公理 <InlineMath math="\Box (A \to B) \to (\Box A \to \Box B)" /> を公理とし、モーダス・ポネンスと必然化（<InlineMath math="A" /> から <InlineMath math="\Box A" />）を規則とする体系を <b>K</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.5-4 (Kの定理)">
                <p><InlineMath math="\Box (A \land B) \to \Box A" /> は K で証明できる。<InlineMath math="(A \land B) \to A" /> の必然化と分配の公理を使えばよい。</p>
            </ContentBox>

            <p className="leading-relaxed">この体系とモデルが一致することが、基本の定理です。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (Kの健全性と完全性)">
                <p>様相の式 <InlineMath math="A" /> について、K で証明できることと、すべてのクリプキモデルのすべての点で真であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>健全性は、公理がすべての点で真であり、規則が「すべてのモデルのすべての点で真」を保つことによる。</p>
                <p className="mt-2">完全性を示す。<InlineMath math="A" /> が証明できないとすると <InlineMath math="\{ \neg A \}" /> は K で無矛盾である。<InlineMath math="W" /> を極大無矛盾集合の全体とし、<InlineMath math="wRv" /> を「<InlineMath math="\Box B \in w" /> なら <InlineMath math="B \in v" />」、<InlineMath math="V(p) = \{ w : p \in w \}" /> とする。<InlineMath math="w \Vdash B \iff B \in w" /> を帰納法で示す。<InlineMath math="\Box B \notin w" /> の場合が要点で、<InlineMath math="\{ C : \Box C \in w \} \cup \{ \neg B \}" /> は無矛盾である。矛盾すれば、<InlineMath math="C_1 \land \dots \land C_k \to B" /> が定理となり、必然化と分配により <InlineMath math="\Box B \in w" /> となるからである。これを含む極大無矛盾集合 <InlineMath math="v" /> で <InlineMath math="wRv" /> かつ <InlineMath math="B \notin v" /> である。<InlineMath math="\neg A" /> を含む <InlineMath math="w" /> では <InlineMath math="A" /> が偽になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公理を足すと、到達関係の性質が変わります。</p>

            <ContentBox type="example" title="Example 6.5-5 (到達関係と推移性)">
                <p>公理 <InlineMath math="\Box A \to \Box \Box A" /> を K に加えると、推移的な関係のモデルに対応する。反射的な関係と合わせた体系は <b>S4</b> と呼ばれる。</p>
            </ContentBox>

            <p className="leading-relaxed">様相論理は、証明可能性の研究にもつながります。</p>

            <ContentBox type="remark" title="証明可能性の論理">
                <p><InlineMath math="\Box" /> を「PA で証明できる」と読むと、可導性条件は様相論理の公理になります。レープの定理を公理にした体系 GL は、この解釈に対してちょうど完全であることがソロヴェイにより示されています。直観主義論理は、S4 に埋め込めることも知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの論理の意味論をまとめます。</p>

            <p className="leading-relaxed">この節で扱ったモデルは、点と矢印の図で表せるので、反例を手で作れます。命題の体系では、反例モデルは有限の大きさにとれることが知られていて、証明できるかどうかの判定ができます。述語論理の場合の意味論は、点ごとに対象の領域をもつ形に拡張されます。古典論理との違いは、知識の段階を区別するところにあります。</p>

            <p className="leading-relaxed">様相の言葉は、計算機科学でも時間や知識を表すために広く使われています。関係の性質を変えるだけで、用途に合った論理が作れるのが特徴です。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>直観主義論理のクリプキモデルは、知識が増える順序の上の充足関係で、LJ と健全かつ完全である。</li>
                    <li>様相論理は、到達可能性の関係で必然性を解釈し、体系 K は健全かつ完全である。</li>
                    <li>完全性は、素な理論や極大無矛盾集合を点にした標準モデルで示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
