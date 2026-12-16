import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421bb } from '../figures/Figures';

export default function CutElimination() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">カットは数学の実践で欠かせない規則ですが、証明を調べる側にとっては厄介です。カットで消える式は、結論に現れないので、結論を見ても証明の中でどんな式が使われたか分かりません。</p>

            <p className="leading-relaxed">ゲンツェンの基本定理は、カットは使わなくても済む、と述べます。証明は長くなるかもしれませんが、遠回りのない証明が必ずあるのです。この節では、まず意味論を使った短い証明を与え、次にゲンツェン自身の方法の考え方を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カット除去定理</h2>

            <p className="leading-relaxed">まず、カットのない体系だけで、正しいシーケントがすべて導けることを示します。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (カットなしの完全性)">
                <p><InlineMath math="\Gamma \Rightarrow \Delta" /> がすべての構造と割り当てで正しい（<InlineMath math="\Gamma" /> がすべて真なら <InlineMath math="\Delta" /> のどれかが真）ならば、カットを使わない LK で証明できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>言語は可算とする。<InlineMath math="\Gamma \Rightarrow \Delta" /> のカットなしの証明がないとする。規則を下から上へ順に適用して、式を分解していく。分解する式は消さずに残し、<InlineMath math="\forall" /> の左と <InlineMath math="\exists" /> の右はすべての項を順に使い、<InlineMath math="\forall" /> の右と <InlineMath math="\exists" /> の左は新しい変数を使う。どの式もいずれ処理されるように順番を決める。</p>
                <p className="mt-2">各段で、証明できない前提が少なくとも1つある（そうでなければ結論が証明できる）ので、それを選んで進むと、無限に続く枝が得られる。枝に現れる左の式の全体を <InlineMath math="\Gamma^{\ast}" />、右の式の全体を <InlineMath math="\Delta^{\ast}" /> とする。同じ原子式が両方に現れることはない（現れれば始シーケントと弱化で証明できてしまう）。</p>
                <p className="mt-2">台をすべての項の集合とし、関係 <InlineMath math="R(\bar{t})" /> は <InlineMath math="R(\bar{t}) \in \Gamma^{\ast}" /> のとき真と定める。各変数にはその変数自身を割り当てる。式の構造の帰納法により、<InlineMath math="\Gamma^{\ast}" /> の式はすべて真、<InlineMath math="\Delta^{\ast}" /> の式はすべて偽である。分解の手順が各結合子と量化記号の意味に対応しているからである。よって <InlineMath math="\Gamma \Rightarrow \Delta" /> は正しくない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">健全性と合わせると、古典論理のカット除去がすぐに従います。</p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (LKのカット除去)">
                <p>LK で証明できるシーケントは、カットを使わない LK で証明できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>LK の規則はカットを含めて健全なので、証明できるシーケントはすべての構造で正しい。定理により、カットなしの証明がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カットのない証明の形を、排中律で見てみます。</p>

            <ContentBox type="example" title="Example 6.2-1 (排中律のカットなし証明)">
                <p><InlineMath math="\Rightarrow A \lor \neg A" /> の証明は、前節のとおりカットを使わない。下から分解すると、<InlineMath math="\Rightarrow A \lor \neg A" />、<InlineMath math="\Rightarrow A, \neg A" />、<InlineMath math="A \Rightarrow A" /> と一直線に進み、始シーケントに到達する。</p>
            </ContentBox>

            <p className="leading-relaxed">上の証明は短いですが、与えられた証明からカットなしの証明を作る手順は示しません。ゲンツェンは構成的な方法を与えました。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (ゲンツェンの基本定理)">
                <p>LK と LJ のどちらでも、証明できるシーケントは、カットなしで証明できる。さらに、与えられた証明からカットなしの証明を機械的に構成できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>いちばん上にあるカットを1つずつ除去する。カット式の結合子の個数を<b>次数</b>、左右の証明でカット式が現れる部分の長さを<b>高さ</b>とする。カット式が左右の両方で、直前の規則で作られたばかりの場合は、より小さい式についてのカットに分解でき、次数が下がる。そうでない場合は、カットを直前の規則より上に移せて、高さが下がる。始シーケントとのカットは、そのまま消せる。次数と高さの辞書式順序に関する帰納法で手順は終了する。縮約があるため、実際には同じ式を一度にまとめて消すカット（ミックス）を用いる。規則の組合せを1つずつ確かめる詳細は長いので省く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例は、カット式が小さくなる場面を示します。</p>

            <ContentBox type="example" title="Example 6.2-2 (次数が下がる場合)">
                <p>カット式が <InlineMath math="A \land B" /> で、左の証明が <InlineMath math="\land" /> の右の規則で、右の証明が <InlineMath math="\land" /> の左の規則（<InlineMath math="A" /> を取り出す）で終わるとする。このとき <InlineMath math="\Gamma \Rightarrow \Delta, A" /> と <InlineMath math="A, \Pi \Rightarrow \Sigma" /> を使う <InlineMath math="A" /> のカットに置き換えられる。次数は下がる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分式性質とその帰結</h2>

            <p className="leading-relaxed">カットがない証明では、結論に現れる式の部品しか使われません。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (部分式性質)">
                <p>カットなしの LK の証明に現れる式は、すべて結論のシーケントの式の部分式の代入例である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>カット以外のすべての規則で、前提に現れる式は、結論の式そのものか、結論の式の結合子や量化記号を外した部分式（量化子では項や変数を代入した例）である。証明の根から葉へ帰納法で示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">部分式性質の意味を、簡単なシーケントで確かめます。</p>

            <ContentBox type="example" title="Example 6.2-3 (述語記号のない証明)">
                <p><InlineMath math="\Rightarrow P \to P" /> のカットなしの証明には、<InlineMath math="P" /> とその部分式以外は現れない。特定の命題記号 <InlineMath math="Q" /> を経由する必要はない。</p>
            </ContentBox>

            <p className="leading-relaxed">カットがないことから、無矛盾性と直観主義の特徴が読み取れます。</p>

            <ContentBox type="corollary" title="Corollary 6.2-2 (無矛盾性と選言性質)">
                <p>(1) LK と LJ では、空のシーケント <InlineMath math="\Rightarrow" /> は証明できない。</p>
                <p className="mt-2">(2) LJ で <InlineMath math="\Rightarrow A \lor B" /> が証明できるならば、<InlineMath math="\Rightarrow A" /> か <InlineMath math="\Rightarrow B" /> が証明できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) カットなしの証明の最後の規則の結論が空になることはない。どの規則の結論にも式があるからである。(2) カットなしの LJ の証明で <InlineMath math="\Rightarrow A \lor B" /> を結論にする最後の規則は、左辺が空なので、右の規則しかない。右の弱化なら前提が <InlineMath math="\Rightarrow" /> となり (1) に反する。よって <InlineMath math="\lor" /> の右の規則で、前提は <InlineMath math="\Rightarrow A" /> か <InlineMath math="\Rightarrow B" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">古典論理では同じことが成り立たないことを確認します。</p>

            <ContentBox type="example" title="Example 6.2-4 (古典論理では成り立たない)">
                <p><InlineMath math="\Rightarrow A \lor \neg A" /> は LK で証明できるが、<InlineMath math="A" /> が命題記号なら <InlineMath math="\Rightarrow A" /> も <InlineMath math="\Rightarrow \neg A" /> も証明できない。古典論理は選言性質をもたない。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<>カット除去の考え方。カットのある証明は、同じ結論をもつカットのない証明に変形できる</>}>
                <Fig421bb />
            </Figure>

            <ContentBox type="remark" title="長さの代償">
                <p>カットを除くと、証明の長さは指数の塔のように急激に増えることがあります。補題を使うことは、本質的に証明を短くする工夫なのです。一方、自動定理証明では、探索の範囲が部分式に限られるカットなしの体系が役に立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">カット除去の内容と帰結をまとめます。</p>

            <p className="leading-relaxed">カット除去は、体系の無矛盾性を有限的な議論で示す手本です。算術の公理を加えると、帰納法の規則があるためにカットが消せなくなり、順序数が必要になります。</p>

            <p className="leading-relaxed">この節の結果は、証明の探索を機械に任せるときの理論的な根拠にもなります。探索の範囲を、結論の部分式に限ってよいからです。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>カットのない LK だけで、すべての正しいシーケントが証明できる。</li>
                    <li>ゲンツェンの基本定理により、LK と LJ のカットは機械的に除去できる。</li>
                    <li>部分式性質から、体系の無矛盾性と、直観主義論理の選言性質が従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
