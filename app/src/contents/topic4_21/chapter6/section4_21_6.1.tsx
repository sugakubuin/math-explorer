import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421aa } from '../figures/Figures';

export default function SequentCalculus() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">これまでの章では、「証明できる」という事実の有無を主に問題にしてきました。最後の章では、証明そのものの形を調べます。証明を変形して、遠回りのない形にできるかどうか。それが分かれば、体系の無矛盾性や決定可能性について、深い情報が得られます。</p>

            <p className="leading-relaxed">ヒルベルト流の体系は、公理が多くて推論規則がモーダス・ポネンスだけなので、証明の形を調べるには不向きです。ゲンツェンは、仮定と結論を1つの式にまとめて扱う体系を考えました。以下の2つの節では、言語は等号をもたない一階の言語（関数記号はあってよい）とし、結合子 <InlineMath math="\neg, \land, \lor, \to" /> と量化記号 <InlineMath math="\forall, \exists" /> をすべて基本記号にします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シーケントと推論規則</h2>

            <p className="leading-relaxed">仮定の列と結論の列を矢印で並べたものを基本の単位にします。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (シーケントと体系LK)">
                <p>論理式の有限列 <InlineMath math="\Gamma, \Delta" /> の組 <InlineMath math="\Gamma \Rightarrow \Delta" /> を<b>シーケント</b>（sequent）という。意味は「<InlineMath math="\Gamma" /> のすべてが成り立てば、<InlineMath math="\Delta" /> のどれかが成り立つ」である。体系 <b>LK</b> は、始シーケント <InlineMath math="A \Rightarrow A" /> から次の規則で作る。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>構造の規則：左右の式の追加（弱化）、同じ式の2つを1つにする（縮約）、順序の交換</li>
                    <li>カット：<InlineMath math="\Gamma \Rightarrow \Delta, A" /> と <InlineMath math="A, \Pi \Rightarrow \Sigma" /> から <InlineMath math="\Gamma, \Pi \Rightarrow \Delta, \Sigma" /> を得る</li>
                    <li>結合子の規則：<InlineMath math="\neg, \land, \lor, \to" /> の左と右の規則</li>
                    <li>量化の規則：<InlineMath math="\forall, \exists" /> の左と右の規則</li>
                </ul>
                <p className="mt-2">代表的な規則は次のとおりである。</p>
                <BlockMath math="\frac{\Gamma \Rightarrow \Delta, A}{\neg A, \Gamma \Rightarrow \Delta} \quad \frac{A, \Gamma \Rightarrow \Delta}{\Gamma \Rightarrow \Delta, \neg A}" />
                <BlockMath math="\frac{A[t/x], \Gamma \Rightarrow \Delta}{\forall x A, \Gamma \Rightarrow \Delta}" />
                <BlockMath math="\frac{\Gamma \Rightarrow \Delta, A[y/x]}{\Gamma \Rightarrow \Delta, \forall x A}" />
                <p className="mt-2">最後の規則と <InlineMath math="\exists" /> の左の規則では、<InlineMath math="y" /> は結論のシーケントに自由に現れない（固有変数条件）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (排中律の証明)">
                <p>始シーケント <InlineMath math="A \Rightarrow A" /> に <InlineMath math="\neg" /> の右の規則を使うと <InlineMath math="\Rightarrow A, \neg A" /> となる。<InlineMath math="\lor" /> の右の規則を2回と縮約を使うと <InlineMath math="\Rightarrow A \lor \neg A" /> が得られる。右辺に2つの式を同時に置けることが、この証明の鍵である。</p>
            </ContentBox>

            <p className="leading-relaxed">右辺を高々1個に制限すると、直観主義論理の体系になります。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (体系LJ)">
                <p>LK の規則を、すべてのシーケントの右辺が高々1個の式となる形に制限した体系を <b>LJ</b> という。右の縮約と交換は現れない。LJ で証明できる論理を<b>直観主義論理</b>（intuitionistic logic）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (直観主義でも導ける式)">
                <p><InlineMath math="A \Rightarrow A" /> に <InlineMath math="\neg" /> の左の規則を使うと <InlineMath math="\neg A, A \Rightarrow" /> となる。順序を入れ替えて <InlineMath math="\neg" /> の右の規則を使うと <InlineMath math="A \Rightarrow \neg \neg A" /> である。各段階で右辺は高々1個なので LJ の証明になる。逆の <InlineMath math="\neg \neg A \Rightarrow A" /> は LJ では導けない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">他の体系との対応</h2>

            <p className="leading-relaxed">LK が、古典的な述語論理の体系と同じ定理をもつことを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (LKの健全性と完全性)">
                <p>有限列 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="A_1, \dots, A_m" /> について、<InlineMath math="\Gamma \Rightarrow A_1, \dots, A_m" /> が LK で証明できることと、<InlineMath math="\Gamma \vdash A_1 \lor \dots \lor A_m" /> がヒルベルト流の体系で成り立つことは同値である。<InlineMath math="m = 0" /> のときは、選言を矛盾式と読む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各規則は、前提のシーケントがすべて構造で正しければ結論も正しくなることを保つ（固有変数条件により量化の規則でも保たれる）。よって LK で証明できるシーケントは論理的帰結を表し、完全性定理によりヒルベルト流の体系で導ける。</p>
                <p className="mt-2">逆に、ヒルベルト流の論理公理はすべて LK で直接証明できる。モーダス・ポネンスは、<InlineMath math="\Rightarrow A" /> と <InlineMath math="\Rightarrow A \to B" /> から、<InlineMath math="A \to B, A \Rightarrow B" />（<InlineMath math="\to" /> の左の規則で導ける）とのカットを2回使えば再現できる。仮定 <InlineMath math="\Gamma" /> は左辺に残る。よって LK で模倣できる。右辺の式の並びと1個の選言の形とは、<InlineMath math="\lor" /> の規則とカットで相互に移れる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、カットの役割を例で確認しておきます。</p>

            <ContentBox type="example" title="Example 6.1-3 (カットの役割)">
                <p><InlineMath math="\Gamma \Rightarrow A" /> と <InlineMath math="A, \Pi \Rightarrow B" /> があるとき、カットは中間の式 <InlineMath math="A" /> を消して <InlineMath math="\Gamma, \Pi \Rightarrow B" /> を与える。数学で補題を使って定理を示すことに対応する。</p>
            </ContentBox>

            <Figure label="Figure 6.1-1" caption={<>シーケント計算の証明は木の形をしている。葉が始シーケント、根が結論</>}>
                <Fig421aa />
            </Figure>

            <p className="leading-relaxed">自然演繹との対応も自然です。LJ の右の規則は導入規則に、左の規則は除去規則に対応します。LK に対応する自然演繹は、二重否定除去を含む体系です。</p>

            <ContentBox type="remark" title="規則の対称性">
                <p>LK の規則は、左右を入れ替えて <InlineMath math="\land" /> と <InlineMath math="\lor" />、<InlineMath math="\forall" /> と <InlineMath math="\exists" /> を取り替えると、自分自身に戻ります。この対称性は古典論理の特徴で、右辺を制限した LJ では失われます。カット除去の証明が見通しよくなるのも、この対称性のおかげです。</p>
            </ContentBox>

            <p className="leading-relaxed">シーケント計算の利点は、証明を下から上へ、結論を分解する形で探せることです。この性質がカット除去と合わさると、命題論理では探索が必ず終了し、決定手続きが得られます。述語論理では項の選び方に無限の自由があり、決定はできません。</p>

            <p className="leading-relaxed">次の節の議論は、この規則の形に大きく依存します。</p>

            <p className="leading-relaxed">体系の定義と対応を確認しました。次の節でカットを取り除きます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シーケント計算は、仮定と結論の列を対象にする体系で、LK は古典論理、LJ は直観主義論理を表す。</li>
                    <li>LK で証明できるシーケントは、ヒルベルト流の体系の定理と一致する。</li>
                    <li>カットは、補題を使う推論に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
