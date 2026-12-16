import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41916 } from '../figures/Figures';

export default function GirsanovTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ドリフトのあるブラウン運動は、そのままではマルチンゲールではありません。しかし確率の重みづけを変えれば、ドリフトのない過程として扱えます。道は同じままで、どの道が起こりやすいかという測度だけを取り替えるのです。</p>

            <p className="leading-relaxed">この操作は、金融における価格づけ、統計における尤度（ゆうど）の計算、まれな事象の効率的な模擬実験などで中心的な役割をもちます。問題は、重みにあたる過程の期待値が本当に <InlineMath math="1" /> になるかどうかです。この節ではその判定条件を与え、定理を証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数マルチンゲール</h2>

            <p className="leading-relaxed"><InlineMath math="\theta" /> を発展的可測で <InlineMath math="\displaystyle \int_0^T \theta_s^2 ds < \infty" /> を満たす過程とします。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (確率指数関数)">
                <p>次の過程を <InlineMath math="\theta" /> の<b>確率指数関数</b>（ドレアンの指数、stochastic exponential）という。</p>
                <BlockMath math="Z_t = \exp\Big( \int_0^t \theta \, dB - \frac{1}{2} \int_0^t \theta_s^2 \, ds \Big)" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (定数の場合)">
                <p><InlineMath math="\theta = \mu" /> ならば <InlineMath math="Z_t = e^{\mu B_t - \mu^2 t / 2}" /> である。正規分布のモーメント母関数より <InlineMath math="E Z_t = 1" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">伊藤の公式より <InlineMath math="dZ_t = \theta_t Z_t \, dB_t" /> なので、<InlineMath math="Z" /> は非負の局所マルチンゲールです。ファトゥの補題より優マルチンゲールになり、<InlineMath math="E Z_T \leq 1" /> が成り立ちます。<InlineMath math="Z" /> が <InlineMath math="[0,T]" /> でマルチンゲールであることと、<InlineMath math="E Z_T = 1" /> は同値です。これを保証する代表的な条件が次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ノヴィコフの条件)">
                <p><InlineMath math="\displaystyle E \big[ \exp \big( \frac{1}{2} \int_0^T \theta_s^2 \, ds \big) \big] < \infty" /> ならば、<InlineMath math="E Z_T = 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle M = \int \theta \, dB" />、<InlineMath math="\displaystyle V = \int \theta^2 ds" /> とする。仮定より <InlineMath math="E V_T < \infty" /> だから <InlineMath math="M" /> は2乗可積分マルチンゲールである。コーシー・シュワルツの不等式より</p>
                <BlockMath math="E[e^{M_T/2}] = E[Z_T^{1/2} e^{V_T/4}] \leq (E[e^{V_T/2}])^{1/2} < \infty" />
                <p className="mt-2">である。<InlineMath math="0 < a < 1" /> について <InlineMath math="Z^{(a)} = \exp(aM - a^2 V/2)" /> は次のように分解できる。</p>
                <BlockMath math="Z^{(a)} = Z^{a^2} \big( e^{a M / (1+a)} \big)^{1 - a^2}" />
                <p className="mt-2">停止時刻 <InlineMath math="\tau \leq T" /> と事象 <InlineMath math="A" /> にヘルダーの不等式を使うと、<InlineMath math="E Z_\tau \leq 1" /> より</p>
                <BlockMath math="E[1_A Z_\tau^{(a)}] \leq E[1_A e^{a M_\tau / (1+a)}]^{1 - a^2}" />
                <p className="mt-2">となる。<InlineMath math="a/(1+a) < 1/2" /> より右辺の中は <InlineMath math="1 + e^{M_\tau/2}" /> 以下で、凸性より <InlineMath math="e^{M_\tau/2} \leq E[e^{M_T/2} \mid \mathcal{F}_\tau]" /> である。よって <InlineMath math="Z^{(a)}_\tau" /> の族は一様可積分で、<InlineMath math="Z^{(a)}" /> はマルチンゲールである。</p>
                <p className="mt-2"><InlineMath math="E Z^{(a)}_T = 1" /> にヘルダーの不等式を使うと</p>
                <BlockMath math="1 \leq (E Z_T)^{a^2} (E[e^{a M_T / (1+a)}])^{1 - a^2}" />
                <p className="mt-2">となる。<InlineMath math="a \to 1" /> とすると第2の因子は <InlineMath math="1" /> に近づき、<InlineMath math="1 \leq E Z_T" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">とくに <InlineMath math="\theta" /> が有界ならば、条件は満たされます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ギルサノフの定理</h2>

            <p className="leading-relaxed"><InlineMath math="E Z_T = 1" /> のとき、<InlineMath math="Q(A) = E[Z_T 1_A]" /> は確率測度になります。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (ギルサノフの定理)">
                <p><InlineMath math="E Z_T = 1" /> とし、<InlineMath math="dQ = Z_T \, dP" /> とする。次の過程は、<InlineMath math="Q" /> のもとで <InlineMath math="[0,T]" /> 上の <InlineMath math="(\mathcal{F}_t)" /> ブラウン運動である。</p>
                <BlockMath math="W_t = B_t - \int_0^t \theta_s \, ds" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、連続適合過程 <InlineMath math="N" /> について <InlineMath math="NZ" /> が <InlineMath math="P" /> の局所マルチンゲールならば、<InlineMath math="N" /> は <InlineMath math="Q" /> の局所マルチンゲールである。実際、停止時刻 <InlineMath math="\tau" /> で局所化し、<InlineMath math="s < t" />、<InlineMath math="A \in \mathcal{F}_s" /> とする。<InlineMath math="A' = A \cap \{ \tau > s \}" /> について、<InlineMath math="Z" /> がマルチンゲールであることを使うと</p>
                <BlockMath math="\begin{aligned} E_Q[N_{\min(t,\tau)} 1_{A'}] &= E[(NZ)_{\min(t,\tau)} 1_{A'}] \\ &= E[(NZ)_{\min(s,\tau)} 1_{A'}] \end{aligned}" />
                <p className="mt-2">となり、右辺は <InlineMath math="E_Q[N_{\min(s,\tau)} 1_{A'}]" /> である。<InlineMath math="\tau \leq s" /> の部分は自明である。</p>
                <p className="mt-2">次に、積の公式より <InlineMath math="d(WZ) = (W \theta Z + Z) \, dB" /> となる。また <InlineMath math="N = W^2 - t" /> は <InlineMath math="dN = 2 W \, dB - 2 W \theta \, dt" /> を満たし、<InlineMath math="d(NZ) = (N \theta Z + 2 W Z) \, dB" /> となる。どちらも局所マルチンゲールだから、<InlineMath math="Q" /> のもとで <InlineMath math="W" /> と <InlineMath math="W^2 - t" /> は局所マルチンゲールである。Theorem 4.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>同じ道でも、測度を取り替えると重みが変わり、ドリフトのある過程とみなせる。</>}>
                <Fig41916 />
            </Figure>

            <p className="leading-relaxed">定理は、<InlineMath math="B" /> を「<InlineMath math="Q" /> のもとではドリフト <InlineMath math="\theta" /> をもつブラウン運動」と読み替えます。</p>

            <ContentBox type="example" title="Example 4.4-2 (ドリフトを与える測度変換)">
                <p><InlineMath math="\theta = \mu" /> とすると、<InlineMath math="Q" /> のもとで <InlineMath math="B_t = W_t + \mu t" /> である。よって <InlineMath math="Q(B_1 \leq x)" /> は、平均 <InlineMath math="\mu" />、分散 <InlineMath math="1" /> の正規分布の値になる。直接計算でも、密度に <InlineMath math="e^{\mu x - \mu^2/2}" /> を掛けると平均がずれることが確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">測度を取り替えても変わらないものと、注意すべき点をまとめます。</p>

            <ContentBox type="remark" title="同値な測度">
                <p><InlineMath math="Z_T > 0" /> なので、<InlineMath math="P" /> と <InlineMath math="Q" /> は同じ零集合をもちます。二次変動のような道ごとの性質は変わりません。ただし時間の区間を無限にすると、2つの測度が互いに特異になることがあります。</p>
            </ContentBox>

            <p className="leading-relaxed">測度変換は、次の節で弱解を作るときにも使います。</p>

            <p className="leading-relaxed">測度を取り替えるという発想は、確率の計算を大きく簡単にします。ドリフトのある過程の期待値は、ドリフトのない過程の期待値に密度を掛けたものとして計算できるからです。まれな事象を模擬実験で調べるときには、その事象が起こりやすい測度に移してから、密度で補正します。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率指数関数は非負の局所マルチンゲールで、ノヴィコフの条件があればマルチンゲールになる。</li>
                    <li>密度 <InlineMath math="Z_T" /> で測度を取り替えると、<InlineMath math="\displaystyle B - \int \theta \, ds" /> がブラウン運動になる。</li>
                    <li>測度の変換はドリフトを変えるが、二次変動は変えない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
