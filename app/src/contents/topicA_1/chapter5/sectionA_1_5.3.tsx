import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigA1u } from '../figures/Figures';

export default function DirectedEulerTrails() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一方通行の道をすべて1回ずつ通る巡回路を考えます。今度は、頂点に入った回数と出た回数がつり合う必要があります。</p>

            <p className="leading-relaxed">無向グラフでは次数の偶奇が条件でしたが、有向グラフでは入次数と出次数が等しいことが条件になります。</p>

            <p className="leading-relaxed">この節ではこの条件を証明し、長さ <InlineMath math="k" /> の 0 と 1 の列をすべて含む短い列を作る問題に使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有向オイラー閉路の判定</h2>

            <p className="leading-relaxed">定義は無向の場合と同じで、弧の向きに沿ってたどります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (有向グラフのオイラーの定理)">
                <p>弧を持つ弱連結な有向多重グラフ <InlineMath math="D" /> が、すべての弧を向きに沿って1回ずつ通る閉じた歩道（有向オイラー閉路）を持つことと、すべての頂点で次が成り立つことは同値である。</p>
                <BlockMath math="\deg^+(v) = \deg^-(v)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は、閉路が頂点を通過するたびに入る弧と出る弧を1本ずつ使うことから従う。</p>
                <p className="mt-2">十分性を弧の本数の帰納法で示す。ある頂点から未使用の弧をたどると、入次数と出次数が等しいので、行き止まりになるのは出発点だけである。こうして閉じた有向の小道 <InlineMath math="W" /> が得られる。<InlineMath math="W" /> の弧を除いても各頂点の条件は保たれる。残りの各弱連結成分でも条件が成り立つので帰納法が使え、成分ごとに有向オイラー閉路がある。<InlineMath math="D" /> は弱連結なので各成分は <InlineMath math="W" /> と頂点を共有し、そこで差し込めば <InlineMath math="D" /> の有向オイラー閉路になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の条件を、両向きの弧を持つ小さなグラフで確かめます。</p>

            <ContentBox type="example" title="Example 5.3-1 (両向きの完全グラフ)">
                <p>3頂点 <InlineMath math="1, 2, 3" /> のすべての順序対を弧とすると、各頂点で <InlineMath math="\deg^+ = \deg^- = 2" /> である。<InlineMath math="1 2 3 1 3 2 1" /> は、6本の弧をすべて1回ずつ通る有向オイラー閉路である。</p>
            </ContentBox>

            <p className="leading-relaxed">閉じていないオイラー路の条件は、端点でつり合いが1だけずれることです。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (有向オイラー路)">
                <p>弧を持つ弱連結な有向多重グラフが、閉じていない有向オイラー路を持つことと、次の条件は同値である。ある頂点 <InlineMath math="s" /> で <InlineMath math="\deg^+ = \deg^- + 1" />、別の頂点 <InlineMath math="t" /> で <InlineMath math="\deg^- = \deg^+ + 1" />、他の頂点で <InlineMath math="\deg^+ = \deg^-" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は、路の始点は出る回数が1多く、終点は入る回数が1多いことから分かる。十分性は、弧 <InlineMath math="(t, s)" /> を加えると定理の条件がみたされるので有向オイラー閉路があり、加えた弧を除けば <InlineMath math="s" /> から <InlineMath math="t" /> へのオイラー路になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ド・ブライン列への応用</h2>

            <p className="leading-relaxed">長さ <InlineMath math="3" /> の 0 と 1 の列は <InlineMath math="8" /> 通りあります。これをすべて部分列に含む、できるだけ短い環状の列を作ります。</p>

            <ContentBox type="example" title="Example 5.3-2 (ド・ブラインのグラフ)">
                <p>長さ <InlineMath math="2" /> の列 <InlineMath math="00, 01, 10, 11" /> を頂点とし、列 <InlineMath math="ab" /> から列 <InlineMath math="bc" /> へ弧を引く。この弧は長さ <InlineMath math="3" /> の列 <InlineMath math="abc" /> を表す。弧は <InlineMath math="8" /> 本あり、どの頂点も入次数と出次数が <InlineMath math="2" /> で、弱連結である。よって有向オイラー閉路がある。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<>長さ <InlineMath math="2" /> の列のド・ブラインのグラフ。弧は長さ <InlineMath math="3" /> の列に対応し、<InlineMath math="8" /> 本ある</>}>
                <FigA1u />
            </Figure>

            <ContentBox type="example" title="Example 5.3-3 (ド・ブライン列の取り出し)">
                <p>オイラー閉路 <InlineMath math="00, 00, 01, 10, 01, 11, 11, 10, 00" /> で、各弧の行き先の最後の文字を順に並べると <InlineMath math="0, 1, 0, 1, 1, 1, 0, 0" /> となる。この長さ <InlineMath math="8" /> の列を環状に読むと、<InlineMath math="000" /> から <InlineMath math="111" /> までの <InlineMath math="8" /> 通りがちょうど1回ずつ現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">一般に、長さ <InlineMath math="k" /> のすべての列を含む環状の列は、長さが <InlineMath math="2^k" /> で作れます。このような列を<b>ド・ブライン列</b>（de Bruijn sequence）といいます。</p>

            <ContentBox type="remark" title="ゲノムの読み取り">
                <p>DNA の配列は短い断片に分けて読み取られます。断片の重なりをド・ブラインのグラフで表すと、元の配列を復元する問題が、有向オイラー路を見つける問題になります。</p>
            </ContentBox>

            <p className="leading-relaxed">無向の場合との違いは、条件が偶奇ではなく等式になった点です。入った分だけ出ていくという、流れの保存の条件と同じ形をしています。この見方は、ネットワークフローの章で再び現れます。</p>

            <p className="leading-relaxed">ド・ブライン列の構成では、列を頂点ではなく弧に対応させたことが鍵でした。もし長さ3の列を頂点にすると、すべての頂点を通る閉路、つまりハミルトン閉路の問題になり、ずっと難しくなります。問題の立て方を変えることで、易しい問題に移せたのです。</p>

            <p className="leading-relaxed">同じ方法は、文字の種類が増えても使えます。0、1、2の3種類の文字で長さ2の列をすべて含む環状の列は、長さ9で作れます。</p>

            <p className="leading-relaxed">次の節では、辺ではなく頂点をもれなく通る問題を考えます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弱連結で全頂点の入次数と出次数が等しければ、有向オイラー閉路がある</li>
                    <li>閉じていないオイラー路は、始点と終点で差が1になる</li>
                    <li>ド・ブライン列は、有向オイラー閉路から作れる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
