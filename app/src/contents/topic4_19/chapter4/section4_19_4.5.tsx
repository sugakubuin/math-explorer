import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SDEDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">常微分方程式は、現在の状態が変化の速さを決めるという法則を表します。そこに偶然の揺らぎを加えたものが確率微分方程式です。価格の変動、生物の個体数、電子回路の雑音など、多くの現象がこの形で表されます。</p>

            <p className="leading-relaxed">ただし「解」という言葉には注意が必要です。雑音を先に与えて解を作るのか、解と雑音の組を一緒に作るのかで、存在する範囲が変わります。この節ではこの区別を明確にし、両者が実際に異なる例を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の定義</h2>

            <p className="leading-relaxed">係数 <InlineMath math="b(t,x)" /> はドリフト（平均的な変化の速さ）、<InlineMath math="\sigma(t,x)" /> は拡散係数（揺らぎの大きさ）と呼ばれます。</p>

            <ContentBox type="definition" title="Definition 4.5-1 (強解と弱解)">
                <p>次の形の方程式を<b>確率微分方程式</b>（SDE、stochastic differential equation）という。</p>
                <BlockMath math="dX_t = b(t, X_t) \, dt + \sigma(t, X_t) \, dB_t" />
                <p className="mt-2">与えられたブラウン運動 <InlineMath math="B" /> と初期値に対して、<InlineMath math="B" /> と初期値の情報系に適合し、積分の形の方程式を満たす <InlineMath math="X" /> を<b>強解</b>（strong solution）という。ある確率空間、情報系、ブラウン運動 <InlineMath math="B" />、適合過程 <InlineMath math="X" /> の組で方程式を満たすものがあるとき、その組を<b>弱解</b>（weak solution）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (雑音だけの方程式)">
                <p><InlineMath math="dX_t = dB_t" />、<InlineMath math="X_0 = x" /> の強解は <InlineMath math="X_t = x + B_t" /> である。<InlineMath math="dX_t = 2t \, dt + dB_t" /> の解は <InlineMath math="x + t^2 + B_t" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">一意性にも、道ごとのものと分布のものの2種類があります。</p>

            <ContentBox type="definition" title="Definition 4.5-2 (2つの一意性)">
                <p>同じ確率空間で同じ <InlineMath math="B" /> と初期値をもつ2つの解がつねに区別できないとき、<b>道ごとの一意性</b>が成り立つという。初期分布が同じ弱解の <InlineMath math="X" /> がつねに同じ分布をもつとき、<b>分布の一意性</b>が成り立つという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (常微分方程式の非一意性)">
                <p><InlineMath math="\sigma = 0" />、<InlineMath math="b(x) = 3 |x|^{2/3}" />、<InlineMath math="X_0 = 0" /> では、<InlineMath math="X_t = 0" /> と <InlineMath math="X_t = t^3" /> がどちらも解である。道ごとの一意性は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">雑音がある場合にも、一意性が崩れることがあります。次がその代表的な例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">田中の例</h2>

            <p className="leading-relaxed">符号関数を <InlineMath math="\mathrm{sgn}(x) = 1" />（<InlineMath math="x \geq 0" />）、<InlineMath math="-1" />（<InlineMath math="x < 0" />）と定めます。</p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (田中の方程式)">
                <p>方程式 <InlineMath math="dX_t = \mathrm{sgn}(X_t) \, dB_t" />、<InlineMath math="X_0 = 0" /> は弱解をもち、分布の一意性が成り立つが、道ごとの一意性は成り立たない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> を任意のブラウン運動とし、<InlineMath math="\displaystyle B = \int \mathrm{sgn}(X) \, dX" /> とおく。Theorem 4.3-1 より <InlineMath math="B" /> はブラウン運動で、<InlineMath math="\mathrm{sgn}(X) \, dB = \mathrm{sgn}(X)^2 \, dX = dX" /> だから弱解である。逆に、どの解もレヴィの特徴づけよりブラウン運動だから、分布は一意である。</p>
                <p className="mt-2">一方、<InlineMath math="X_s = 0" /> となる時間の集合は、各 <InlineMath math="s" /> で <InlineMath math="P(X_s = 0) = 0" /> だから、ほとんど確実に測度 <InlineMath math="0" /> である。したがって <InlineMath math="\mathrm{sgn}(-X) \, dB = -\mathrm{sgn}(X) \, dB" /> が成り立ち、<InlineMath math="-X" /> も同じ <InlineMath math="B" /> に対する解になる。<InlineMath math="X" /> と <InlineMath math="-X" /> は区別できるので、道ごとの一意性は成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この例では、解 <InlineMath math="X" /> を雑音 <InlineMath math="B" /> だけから復元することもできないことが知られています。つまり弱解はあっても強解はありません。次に、測度変換を使うと、不連続なドリフトでも弱解が作れることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (ドリフトの変換による弱解)">
                <p><InlineMath math="b : \mathbb{R} \to \mathbb{R}" /> を有界なボレル関数とする。<InlineMath math="dX_t = b(X_t) \, dt + dW_t" />、<InlineMath math="X_0 = x" /> は、<InlineMath math="[0,T]" /> 上で弱解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B" /> をブラウン運動、<InlineMath math="X = x + B" /> とし、<InlineMath math="\theta_t = b(X_t)" /> とする。<InlineMath math="\theta" /> は有界だからノヴィコフの条件を満たす。ギルサノフの定理より、<InlineMath math="Q" /> のもとで <InlineMath math="\displaystyle W = B - \int b(X) \, ds" /> はブラウン運動である。定義から <InlineMath math="\displaystyle X_t = x + \int_0^t b(X_s) \, ds + W_t" /> が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、係数に連続性を仮定していない点に特徴があります。</p>

            <ContentBox type="example" title="Example 4.5-3 (原点へ引き戻すドリフト)">
                <p><InlineMath math="b(x) = -\mathrm{sgn}(x)" /> は不連続だが有界である。定理より <InlineMath math="dX = -\mathrm{sgn}(X) \, dt + dW" /> は弱解をもつ。原点から離れると一定の強さで引き戻される運動を表す。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの解の概念は、目的によって使い分けます。</p>

            <ContentBox type="remark" title="解の概念の使い分け">
                <p>雑音が外から与えられる入力である場合には強解が、過程の分布だけが問題の場合には弱解が自然です。道ごとの一意性と弱解の存在があれば強解も存在するという、山田と渡辺の定理が知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、強解がつねに存在するための十分条件を与えます。</p>

            <p className="leading-relaxed">解の概念を区別することは、技術的な問題に見えるかもしれません。しかし、観測される量から雑音を復元できるかどうか、という実際的な問いと直接に結びついています。田中の例では、解の符号という情報が、雑音からは読み取れないのです。</p>

            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強解は与えられた雑音から作り、弱解は雑音と解を組で作る。</li>
                    <li>田中の方程式は、弱解をもつが道ごとの一意性がない。</li>
                    <li>有界なドリフトは、測度変換で弱解が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
