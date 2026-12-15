import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41722 } from '../figures/Figures';

export default function MMcAndMG1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">現実の窓口は1つとは限りません。また、対応時間が指数分布に従うという仮定も、多くの場合には成り立ちません。定型の作業なら、時間はほぼ一定です。この節では、M/M/1の仮定を2つの方向にゆるめます。</p>

            <p className="leading-relaxed">窓口を増やす場合は、出生死滅過程のままなので、同じ方法で解けます。対応時間を一般にすると、客の数だけではマルコフ性が失われます。そこで、客が退去する瞬間だけを観察するという工夫をします。第1章の離散時間の連鎖が、ここで再び登場します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">複数窓口の待ち行列</h2>

            <p className="leading-relaxed">窓口が <InlineMath math="c" /> 個あり、客は1列に並ぶとします。<InlineMath math="a = \lambda/\mu" />、<InlineMath math="\rho = a/c" /> とおきます。</p>

            <ContentBox type="theorem" title="Theorem 6.6-1 (M/M/cの定常分布)">
                <p>M/M/c待ち行列は <InlineMath math="\lambda_n = \lambda" />、<InlineMath math="\mu_n = \min(n,c) \mu" /> の出生死滅過程で、<InlineMath math="\rho < 1" /> のとき定常分布がある。到着した客が待つ確率 <InlineMath math="C" /> と、平均の待ち人数 <InlineMath math="L_q" /> は次で与えられる。</p>
                <BlockMath math="\begin{aligned} C &= \frac{a^c}{c!} \cdot \frac{\pi_0}{1 - \rho}, \\ L_q &= \frac{C \rho}{1 - \rho} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.4-1 より、<InlineMath math="n \leq c" /> では <InlineMath math="\pi_n = \pi_0 a^n/n!" />、<InlineMath math="n \geq c" /> では <InlineMath math="\pi_n = \pi_0 (a^c/c!) \rho^{n-c}" /> である。待つ確率は <InlineMath math="n \geq c" /> の和で、PASTAにより到着した客もこの分布を見る。待ち人数の平均は <InlineMath math="\displaystyle \sum_{n \geq c} (n-c) \pi_n" /> で、幾何級数の計算で得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">窓口を1つの列にまとめる効果を、数値で見ます。</p>

            <ContentBox type="example" title="Example 6.6-1 (列をまとめる効果)">
                <p><InlineMath math="\lambda = 1" />、<InlineMath math="\mu = 1" />、<InlineMath math="c = 2" /> では <InlineMath math="\pi_0 = 1/3" />、<InlineMath math="C = 1/3" />、<InlineMath math="L_q = 1/3" /> である。同じ客を半分ずつ2つの別々の列に分けると、待ち人数は合計 <InlineMath math="1" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">別々の列では、一方が空いていても、もう一方の客が待つことがあります。1列にまとめると、この無駄がなくなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">M/G/1待ち行列</h2>

            <p className="leading-relaxed">窓口は1つで、到着は強度 <InlineMath math="\lambda" /> のポアソン過程、対応時間 <InlineMath math="S" /> は一般の分布とします。<InlineMath math="n" /> 人目の退去の直後の客の数を <InlineMath math="X_n" /> とします。</p>

            <ContentBox type="definition" title="Definition 6.6-1 (M/G/1の埋め込み連鎖)">
                <p><InlineMath math="A_1, A_2, \ldots" /> を、1回の対応の間の到着数とし、独立で <InlineMath math="\mathbb{P}(A = k) = \mathbb{E}[e^{-\lambda S} (\lambda S)^k / k!]" /> とする。次で定まる連鎖を<b>埋め込みマルコフ連鎖</b>（embedded Markov chain）という。</p>
                <BlockMath math="X_{n+1} = \max(X_n - 1, 0) + A_{n+1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.6-2 (対応時間が一定の場合)">
                <p><InlineMath math="S = 1/\mu" /> が一定なら、<InlineMath math="A" /> はパラメータ <InlineMath math="\rho = \lambda/\mu" /> のポアソン分布に従う。この模型をM/D/1という。</p>
            </ContentBox>

            <p className="leading-relaxed">退去の直後には、次の客の対応が新しく始まるので、過去の経過時間を覚えておく必要がありません。これがマルコフ性が回復する理由です。<InlineMath math="\rho = \lambda \mathbb{E}[S] = \mathbb{E}[A]" /> とおきます。</p>

            <ContentBox type="theorem" title="Theorem 6.6-2 (正再帰性の条件)">
                <p><InlineMath math="\rho < 1" /> ならば、埋め込み連鎖は既約で正再帰的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{P}(A = k) > 0" /> がすべての <InlineMath math="k" /> で成り立つので既約である。<InlineMath math="x \geq 1" /> から <InlineMath math="0" /> に到達する時刻を <InlineMath math="T" /> とする。<InlineMath math="n < T" /> では <InlineMath math="X_{n+1} = X_n - 1 + A_{n+1}" /> だから、<InlineMath math="X_{n \wedge T} + (1 - \rho)(n \wedge T)" /> はマルチンゲールである。期待値は <InlineMath math="x" /> で、<InlineMath math="X \geq 0" /> より <InlineMath math="\mathbb{E}_x[n \wedge T] \leq x/(1-\rho)" /> である。<InlineMath math="n \to \infty" /> とする。<InlineMath math="0" /> から出発した1歩目は <InlineMath math="X_1 = A_1" /> だから、<InlineMath math="0" /> の平均再帰時間は <InlineMath math="1 + \rho/(1-\rho)" /> 以下で有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定常分布の平均は、母関数を使って求まります。</p>

            <ContentBox type="theorem" title="Theorem 6.6-3 (ポラチェック・ヒンチンの公式)">
                <p><InlineMath math="\rho < 1" />、<InlineMath math="\mathbb{E}[S^2] < \infty" /> ならば、定常分布の平均 <InlineMath math="L" /> は次で与えられる。</p>
                <BlockMath math="L = \rho + \frac{\lambda^2 \mathbb{E}[S^2]}{2 (1 - \rho)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定常分布の母関数を <InlineMath math="G(z)" />、<InlineMath math="A" /> の母関数を <InlineMath math="A(z) = \mathbb{E}[e^{-\lambda S (1-z)}]" /> とする。漸化式と独立性より</p>
                <BlockMath math="G(z) (z - A(z)) = \pi_0 A(z) (z - 1)" />
                <p className="mt-2">である。<InlineMath math="z \to 1" /> として <InlineMath math="\pi_0 = 1 - \rho" /> を得る。<InlineMath math="u = 1 - z" /> とすると <InlineMath math="A(z) = 1 - \rho u + \lambda^2 \mathbb{E}[S^2] u^2/2 + o(u^2)" /> である。これを代入すると</p>
                <BlockMath math="G(z) = 1 - \rho u - \frac{\lambda^2 \mathbb{E}[S^2]}{2 (1-\rho)} u + o(u)" />
                <p className="mt-2">となる。<InlineMath math="u" /> の係数の符号を変えたものが <InlineMath math="L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、対応時間のばらつきが混雑を悪化させることを示しています。</p>

            <ContentBox type="example" title="Example 6.6-3 (指数分布と一定の比較)">
                <p><InlineMath math="\rho = 0.8" /> とする。指数分布の対応では <InlineMath math="\mathbb{E}[S^2] = 2/\mu^2" /> で <InlineMath math="L = 4" /> である。一定の対応では <InlineMath math="\mathbb{E}[S^2] = 1/\mu^2" /> で <InlineMath math="L = 2.4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.6-1" caption={<>利用率と平均の客の数。対応時間が一定の場合は、指数分布の場合より列が短い。</>}>
                <Fig41722 />
            </Figure>

            <p className="leading-relaxed">平均の対応時間が同じでも、ばらつきをなくすだけで、待ちは大きく減ります。このコースで学んだマルコフ連鎖の理論が、サービスの設計に直接役立つ例です。</p>

            <ContentBox type="remark" title="待ち行列の記号">
                <p>待ち行列の型は、到着の間隔の分布、対応時間の分布、窓口の数を並べて表します。Mは指数分布、Dは一定、Gは一般の分布です。この記法はケンドールが導入しました。複数の窓口で対応時間が一般の場合は、明示的な公式は知られていません。</p>
            </ContentBox>

            <p className="leading-relaxed">このコースでは、離散時間の連鎖の分類と収束から出発し、吸収の問題、標本抽出の方法、連続時間の過程と待ち行列まで進みました。いずれも、現在の状態だけが将来を決めるという一つの性質から、具体的な公式が導かれました。より一般の確率過程論では、状態や時間が連続な場合に、同じ考え方を広げていきます。</p>

            <ContentBox type="note" title="§6.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>M/M/cは出生死滅過程で、待つ確率と待ち人数が明示的に求まる。</li>
                    <li>M/G/1は、退去の時点を観察する埋め込み連鎖で解析する。</li>
                    <li>平均の客の数は、対応時間の2乗の期待値で決まる（Theorem 6.6-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
