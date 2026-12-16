import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4197 } from '../figures/Figures';

export default function UniformlyIntegrableMartingales() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の倍々の賭けは、ほとんど確実には <InlineMath math="0" /> に収束するのに、平均は <InlineMath math="1" /> のままでした。過去の値が、未来の極限の予測値になっていないのです。</p>

            <p className="leading-relaxed">どのようなマルチンゲールであれば、<InlineMath math="M_n = E[M_\infty \mid \mathcal{F}_n]" /> と、最終的な値の予測として表せるでしょうか。答えは一様可積分性です。この条件のもとでは、停止時刻に有界性を仮定しなくても任意抽出定理が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉じたマルチンゲール</h2>

            <p className="leading-relaxed">一様可積分性は、大きな値の部分の平均が、族全体で一様に小さいという条件でした。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (閉じたマルチンゲール)">
                <p>可積分な確率変数 <InlineMath math="Z" /> があって <InlineMath math="M_n = E[Z \mid \mathcal{F}_n]" /> と書けるとき、マルチンゲール <InlineMath math="M" /> は <InlineMath math="Z" /> で<b>閉じている</b>（閉マルチンゲール、closed martingale）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (区間の細分)">
                <p><InlineMath math="\Omega = [0,1)" /> にルベーグ測度を考え、<InlineMath math="\mathcal{F}_n" /> を長さ <InlineMath math="2^{-n}" /> の2進区間が生成する族とする。可積分な <InlineMath math="f" /> に対して <InlineMath math="E[f \mid \mathcal{F}_n]" /> は、各区間の上で <InlineMath math="f" /> の平均値をとる階段関数である。これは <InlineMath math="f" /> で閉じたマルチンゲールである。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では関数が最初に与えられていました。一般のマルチンゲールがいつこの形になるかを述べるのが、次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (一様可積分マルチンゲール)">
                <p>マルチンゲール <InlineMath math="M" /> について、次の3条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="\{ M_n \}" /> は一様可積分である。</p>
                <p className="mt-2">(2) <InlineMath math="M_n" /> は <InlineMath math="L^1" /> 収束する。</p>
                <p className="mt-2">(3) <InlineMath math="M" /> はある可積分な確率変数で閉じている。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば <InlineMath math="E|M_n|" /> は有界で、収束定理より概収束し、ヴィタリの収束定理より <InlineMath math="L^1" /> 収束する。</p>
                <p className="mt-2">(2) ならば極限を <InlineMath math="M_\infty" /> とする。<InlineMath math="m > n" /> で <InlineMath math="M_n = E[M_m \mid \mathcal{F}_n]" /> である。条件付き期待値は <InlineMath math="L^1" /> の距離を大きくしないので、<InlineMath math="m \to \infty" /> として <InlineMath math="M_n = E[M_\infty \mid \mathcal{F}_n]" /> を得る。これが (3) である。</p>
                <p className="mt-2">(3) ならば Lemma 2.3-1 より (1) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>2進区間の細分。各段階の平均値の階段関数が、もとの関数に近づいていく。</>}>
                <Fig4197 />
            </Figure>

            <p className="leading-relaxed">閉じているときの極限が何かは、情報の行き着く先で決まります。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (レヴィの収束定理)">
                <p><InlineMath math="Z" /> を可積分とし、<InlineMath math="\displaystyle \mathcal{F}_\infty = \sigma(\bigcup_n \mathcal{F}_n)" /> とする。このとき <InlineMath math="E[Z \mid \mathcal{F}_n]" /> は <InlineMath math="E[Z \mid \mathcal{F}_\infty]" /> に、概収束かつ <InlineMath math="L^1" /> 収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理より極限 <InlineMath math="M_\infty" /> が存在し、<InlineMath math="\mathcal{F}_\infty" /> 可測にとれる。<InlineMath math="A \in \mathcal{F}_n" /> ならば <InlineMath math="E[M_\infty 1_A] = E[M_n 1_A] = E[Z 1_A]" /> である。この等式が成り立つ <InlineMath math="A" /> の全体はディンキン族で、共通部分で閉じた族 <InlineMath math="\displaystyle \bigcup \mathcal{F}_n" /> を含むので、<InlineMath math="\mathcal{F}_\infty" /> 全体で成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">レヴィの定理を、独立な確率変数の列に適用してみます。</p>

            <ContentBox type="corollary" title="Corollary 2.5-2 (コルモゴロフの0-1法則)">
                <p><InlineMath math="\xi_1, \xi_2, \ldots" /> を独立な確率変数とし、<InlineMath math="A" /> を、どの <InlineMath math="n" /> についても <InlineMath math="\xi_{n+1}, \xi_{n+2}, \ldots" /> だけで定まる事象とする。このとき <InlineMath math="P(A)" /> は <InlineMath math="0" /> か <InlineMath math="1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathcal{F}_n = \sigma(\xi_1, \ldots, \xi_n)" /> とする。<InlineMath math="A" /> は <InlineMath math="\mathcal{F}_n" /> と独立だから <InlineMath math="E[1_A \mid \mathcal{F}_n] = P(A)" /> である。一方 <InlineMath math="A \in \mathcal{F}_\infty" /> なので、左辺は <InlineMath math="1_A" /> に収束する。よって <InlineMath math="1_A = P(A)" /> a.s. となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">レヴィの定理は、情報が増えれば予測は正しい値に近づく、という直感を定式化したものです。</p>

            <ContentBox type="example" title="Example 2.5-2 (級数の収束の確率)">
                <p>独立な <InlineMath math="\xi_k" /> について、級数 <InlineMath math="\displaystyle \sum \xi_k" /> が収束するという事象は、最初の有限個の項を変えても変わらない。したがって確率は <InlineMath math="0" /> か <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">収束するかどうかは偶然ではなく、分布の列だけで決まるということです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界でない停止時刻</h2>

            <p className="leading-relaxed">一様可積分ならば、停止時刻が無限大をとってもかまいません。<InlineMath math="\tau = \infty" /> では <InlineMath math="M_\tau = M_\infty" /> と定めます。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (一様可積分な場合の任意抽出定理)">
                <p><InlineMath math="M" /> を一様可積分なマルチンゲール、<InlineMath math="\sigma \leq \tau" /> を停止時刻とする。このとき次が成り立つ。</p>
                <BlockMath math="E[M_\tau \mid \mathcal{F}_\sigma] = M_\sigma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有界な場合の定理より <InlineMath math="M_{\min(\tau, N)} = E[M_\infty \mid \mathcal{F}_{\min(\tau, N)}]" /> である。右辺の族は一様可積分だから、<InlineMath math="M_{\min(\tau, N)}" /> は <InlineMath math="M_\tau" /> に <InlineMath math="L^1" /> 収束し、<InlineMath math="M_\tau" /> は可積分である。<InlineMath math="A \in \mathcal{F}_\tau" /> について <InlineMath math="A \cap \{ \tau \leq N \} \in \mathcal{F}_{\min(\tau, N)}" /> だから</p>
                <BlockMath math="E[M_\infty 1_{A \cap \{ \tau \leq N \}}] = E[M_\tau 1_{A \cap \{ \tau \leq N \}}]" />
                <p className="mt-2">となる。<InlineMath math="N \to \infty" /> とし、<InlineMath math="\tau = \infty" /> の部分では <InlineMath math="M_\tau = M_\infty" /> を使うと、<InlineMath math="M_\tau = E[M_\infty \mid \mathcal{F}_\tau]" /> を得る。<InlineMath math="\sigma" /> についても同じ式が成り立つので、タワー性を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系として、停止時刻 <InlineMath math="\tau" /> について <InlineMath math="E[M_\tau] = E[M_0]" /> が成り立ちます。</p>

            <ContentBox type="example" title="Example 2.5-3 (有界なマルチンゲール)">
                <p>破産問題の停止した過程 <InlineMath math="S_{\min(n, \tau)}" /> は区間 <InlineMath math="[-a, b]" /> に値をとるので一様可積分である。したがって <InlineMath math="E S_\tau = 0" /> は定理からただちに従う。</p>
            </ContentBox>

            <p className="leading-relaxed">実際の計算では、停止した過程が有界か、<InlineMath math="2" /> 乗の平均が有界であることを確かめて、一様可積分性を得ることがよくあります。</p>

            <ContentBox type="remark" title="密度の近似としての見方">
                <p>区間の細分の例は、測度の密度を区間ごとの比で近似することに当たります。測度が絶対連続ならば比は密度に収束し、絶対連続でなければ一様可積分性が崩れます。第4章の測度変換では、密度の過程がマルチンゲールになります。</p>
            </ContentBox>

            <p className="leading-relaxed">一様可積分性は、極限と期待値を交換してよいかどうかの判定条件です。</p>

            <p className="leading-relaxed">この節で、マルチンゲールの理論がひととおりそろいました。実際の計算では、まず有界な停止時刻で等式を立て、次に一様可積分性や有界収束定理で極限をとる、という2段階の手順が基本になります。以後の章でも、この手順を繰り返し使います。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>一様可積分性、<InlineMath math="L^1" /> 収束、閉じていることは同値である。</li>
                    <li>情報が増えると、条件付き期待値は収束する。</li>
                    <li>一様可積分ならば、任意の停止時刻で任意抽出定理が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
