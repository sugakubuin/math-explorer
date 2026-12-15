import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LevyAndRepresentation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブラウン運動の定義は、増分の独立性と正規分布という強い性質を要求しています。ところが、道が連続でマルチンゲールであれば、二次変動が時間に等しいというだけで、これらがすべて従います。これがレヴィの特徴づけです。</p>

            <p className="leading-relaxed">もう1つの基本定理は、逆向きの問いに答えます。ブラウン運動だけから情報を得ているとき、2乗可積分な量はすべて、定数と伊藤積分の和で書けます。金融の言葉でいえば、どんな支払いも売買で複製できるということです。この節ではこの2つを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">レヴィの特徴づけ</h2>

            <p className="leading-relaxed"><InlineMath math="M_t^2 - t" /> が局所マルチンゲールであるという条件は、二次変動が <InlineMath math="t" /> であることを言い換えたものです。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (レヴィの特徴づけ)">
                <p><InlineMath math="M" /> を <InlineMath math="M_0 = 0" /> の連続な適合過程とする。<InlineMath math="M_t" /> と <InlineMath math="M_t^2 - t" /> がともに <InlineMath math="(\mathcal{F}_t)" /> の局所マルチンゲールならば、<InlineMath math="M" /> は <InlineMath math="(\mathcal{F}_t)" /> ブラウン運動である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>停止時刻で局所化し、さらに <InlineMath math="|M|" /> が <InlineMath math="K" /> に達する時刻で停止して、<InlineMath math="N_t = M_{\min(t, \tau)}" /> が有界で、<InlineMath math="N" /> と <InlineMath math="N_t^2 - \min(t, \tau)" /> がマルチンゲールであるようにする。<InlineMath math="s < t" /> を分割し、各小区間で次のように展開する。</p>
                <BlockMath math="e^{i \theta N_{j+1}} - e^{i \theta N_j} = e^{i \theta N_j} \Big( i \theta \Delta N - \frac{\theta^2}{2} \Delta N^2 \Big) + R_j" />
                <p className="mt-2"><InlineMath math="|R_j|" /> は <InlineMath math="|\theta \Delta N|^3 / 6" /> と <InlineMath math="|\theta \Delta N|^2" /> の小さいほう以下である。<InlineMath math="\mathcal{F}_s" /> 可測な有界変数 <InlineMath math="Z" /> を掛けて期待値をとると、1次の項は消え、<InlineMath math="\Delta N^2" /> は <InlineMath math="\min(t,\tau)" /> の増分に置き換えられる。</p>
                <p className="mt-2">余りの和は、<InlineMath math="|\Delta N|" /> の最大値が <InlineMath math="\varepsilon" /> 以下の部分では <InlineMath math="\varepsilon |\theta|^3 (t-s)/6" /> 以下である。超える部分は、<InlineMath math="\displaystyle \sum \Delta N^2" /> の2乗の期待値が <InlineMath math="K" /> と <InlineMath math="t - s" /> で決まる定数以下であることと、最大値が <InlineMath math="0" /> に収束することから、<InlineMath math="0" /> に収束する。</p>
                <p className="mt-2">分割を細かくし、続いて <InlineMath math="K \to \infty" /> とすると</p>
                <BlockMath math="\begin{aligned} &E[Z (e^{i \theta M_t} - e^{i \theta M_s})] \\ &= -\frac{\theta^2}{2} \int_s^t E[Z e^{i \theta M_u}] \, du \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="A \in \mathcal{F}_s" />、<InlineMath math="Z = 1_A e^{-i \theta M_s}" /> とすると、<InlineMath math="g(t) = E[1_A e^{i \theta (M_t - M_s)}]" /> は <InlineMath math="g' = -\theta^2 g / 2" /> を満たし、<InlineMath math="g(t) = P(A) e^{-\theta^2 (t-s)/2}" /> である。よって増分は <InlineMath math="\mathcal{F}_s" /> と独立で <InlineMath math="N(0, t-s)" /> に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の使い方を、伊藤積分で作った過程で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-1 (符号を掛けた積分)">
                <p><InlineMath math="\varepsilon_s" /> を、値が <InlineMath math="\pm 1" /> の発展的可測な過程とし、<InlineMath math="\displaystyle M_t = \int_0^t \varepsilon \, dB" /> とする。伊藤の公式より <InlineMath math="\displaystyle M_t^2 - t = \int 2 M \varepsilon \, dB" /> は局所マルチンゲールである。したがって <InlineMath math="M" /> はまたブラウン運動である。</p>
            </ContentBox>

            <p className="leading-relaxed">被積分過程の大きさが <InlineMath math="1" /> ならば、向きをどう変えても、得られるのはブラウン運動です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルチンゲール表現定理</h2>

            <p className="leading-relaxed">ここからは、<InlineMath math="(\mathcal{F}_t)" /> を、<InlineMath math="B" /> の自然なフィルトレーションに零集合を加えたものとします。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (伊藤の表現定理)">
                <p><InlineMath math="F" /> が <InlineMath math="\mathcal{F}_T" /> 可測で2乗可積分ならば、次の表示をもつ <InlineMath math="H \in L_T^2" /> がただ1つ存在する。</p>
                <BlockMath math="F = E[F] + \int_0^T H_s \, dB_s" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺の形の変数の全体 <InlineMath math="R" /> は、等長性より <InlineMath math="L^2" /> の閉部分空間である。<InlineMath math="h" /> を区間ごとに定数の非確率的な関数とし、<InlineMath math="\displaystyle E_t = \exp(i \int_0^t h \, dB + \frac{1}{2} \int_0^t h^2 ds)" /> とおく。実部と虚部に伊藤の公式を使うと <InlineMath math="dE_t = i h E_t \, dB_t" /> だから、<InlineMath math="E_T" /> の実部と虚部は <InlineMath math="R" /> に属する。</p>
                <p className="mt-2"><InlineMath math="Z \in L^2(\mathcal{F}_T)" /> が <InlineMath math="R" /> に直交するとする。任意の時刻の組と <InlineMath math="\xi" /> について <InlineMath math="E[Z e^{i \xi \cdot (\Delta B)}] = 0" /> である。<InlineMath math="Z" /> の正の部分と負の部分が定める測度は、増分の組の上で同じ特性関数をもつので、Lemma 1.2-2 より一致する。よって有限個の時刻の値で定まる事象 <InlineMath math="A" /> について <InlineMath math="E[Z 1_A] = 0" /> で、ディンキンの定理より <InlineMath math="Z = 0" /> である。一意性は等長性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系として、この情報系の2乗可積分マルチンゲールは、<InlineMath math="\displaystyle M_t = M_0 + \int_0^t H \, dB" /> と書け、連続な修正をもちます。</p>

            <ContentBox type="example" title="Example 4.3-2 (3乗の表示)">
                <p><InlineMath math="d(B^3) = 3 B^2 \, dB + 3 B \, dt" /> であり、積の公式より <InlineMath math="\displaystyle \int_0^T B \, dt = \int_0^T (T - t) \, dB_t" /> である。したがって</p>
                <BlockMath math="B_T^3 = \int_0^T 3 (B_t^2 + T - t) \, dB_t" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、定理の仮定がどこで効いているかを述べます。</p>

            <ContentBox type="remark" title="情報系の仮定">
                <p>表現定理は、情報がブラウン運動だけから来ることを本質的に使っています。別の独立な偶然があると、それに依存する量は伊藤積分では書けません。金融市場の完備性と非完備性の違いは、ここにあります。</p>
            </ContentBox>

            <p className="leading-relaxed">この2つの定理は、次の測度変換と、第6章の数理ファイナンスの土台になります。</p>

            <p className="leading-relaxed">特徴づけと表現定理は、性格の異なる2つの定理です。前者は、ある過程がブラウン運動であることを確かめる道具で、後者は、ある量を確率積分として書き直す道具です。前者は次の節の測度変換の証明で、後者は金融の複製戦略の構成で使います。どちらも、二次変動が中心的な役割を果たしています。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二次変動が時間に等しい連続局所マルチンゲールは、ブラウン運動である。</li>
                    <li>ブラウン運動の情報系では、2乗可積分な変数は定数と伊藤積分の和で書ける。</li>
                    <li>2つの定理の証明には、指数関数型の過程を使う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
