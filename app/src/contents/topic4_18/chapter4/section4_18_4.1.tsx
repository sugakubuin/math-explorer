import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41812 } from '../figures/Figures';

export default function ChernoffAndHoeffding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">大数の法則は、標本平均が期待値に近づくことを教えます。しかし実際の問題では、有限の <InlineMath math="n" /> で、ずれが <InlineMath math="\varepsilon" /> を超える確率がどれくらい小さいかを知りたくなります。アルゴリズムの失敗確率や、調査に必要な標本の数を決めるには、具体的な不等式が必要です。</p>

            <p className="leading-relaxed">チェビシェフの不等式は分散だけで使えますが、確率は <InlineMath math="1/n" /> の速さでしか小さくなりません。項が独立で有界ならば、実際には指数的に小さくなります。それを引き出すのが、指数関数にマルコフの不等式を適用するという簡単な工夫です。この節ではこの方法を整理し、有界な項の和についての基本的な不等式を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チェルノフの方法</h2>

            <p className="leading-relaxed">裾の事象を、指数関数が大きいという事象に書き換えます。指数の中の係数は自由に選べるので、最後に最もよい値を選びます。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (チェルノフの上界)">
                <p>任意の確率変数 <InlineMath math="X" /> と実数 <InlineMath math="a" /> について、次が成り立つ。</p>
                <BlockMath math="P(X \geq a) \leq \inf_{\lambda \geq 0} e^{-\lambda a} E[e^{\lambda X}]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \geq 0" /> ならば、<InlineMath math="X \geq a" /> のとき <InlineMath math="e^{\lambda X} \geq e^{\lambda a}" /> である。マルコフの不等式より <InlineMath math="P(X \geq a) \leq e^{-\lambda a} E[e^{\lambda X}]" /> となる。<InlineMath math="\lambda" /> について下限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>裾の事象の定義関数は、指数関数で上から抑えられる。傾きを選んで最もよい上界を得る。</>}>
                <Fig41812 />
            </Figure>

            <ContentBox type="example" title="Example 4.1-1 (標準正規分布)">
                <p><InlineMath math="Z" /> が標準正規分布に従うとき <InlineMath math="E[e^{\lambda Z}] = e^{\lambda^2/2}" /> である。<InlineMath math="\lambda^2/2 - \lambda a" /> は <InlineMath math="\lambda = a" /> で最小になるので</p>
                <BlockMath math="P(Z \geq a) \leq e^{-a^2/2}" />
                <p className="mt-2">を得る。<InlineMath math="a = 3" /> では右辺は約 <InlineMath math="0.0111" /> で、正確な値は約 <InlineMath math="0.00135" /> である。指数の部分は正しい。</p>
            </ContentBox>

            <p className="leading-relaxed">和に使うときの利点は、独立性によってモーメント母関数が積に分かれることです。したがって、1つの項のモーメント母関数を上から抑えれば十分です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘフディングの不等式</h2>

            <p className="leading-relaxed">有界な確率変数については、分布の詳細を知らなくても、モーメント母関数を範囲の幅だけで評価できます。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (ヘフディングの補題)">
                <p><InlineMath math="X \in [a, b]" /> a.s. ならば、すべての実数 <InlineMath math="\lambda" /> で次が成り立つ。</p>
                <BlockMath math="E[e^{\lambda (X - EX)}] \leq e^{\lambda^2 (b-a)^2 / 8}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\psi(\lambda) = \log E[e^{\lambda (X - EX)}]" /> とする。<InlineMath math="X" /> は有界だから微分と期待値は交換でき、<InlineMath math="\psi(0) = 0" />、<InlineMath math="\psi'(0) = 0" /> である。<InlineMath math="\psi''(\lambda)" /> は、密度が <InlineMath math="e^{\lambda X}" /> に比例するように重みを変えた分布のもとでの <InlineMath math="X" /> の分散である。<InlineMath math="[a,b]" /> に値をとる変数の分散は、中点からの距離を考えると <InlineMath math="(b-a)^2/4" /> 以下である。テイラーの定理より <InlineMath math="\psi(\lambda) \leq \lambda^2 (b-a)^2 / 8" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題の評価がどの程度正確かを、最も簡単な分布で確かめます。</p>

            <ContentBox type="example" title="Example 4.1-2 (符号の変数)">
                <p><InlineMath math="X = \pm 1" /> を等確率でとると <InlineMath math="E[e^{\lambda X}] = \cosh \lambda" /> である。<InlineMath math="b - a = 2" /> だから、補題は <InlineMath math="\cosh \lambda \leq e^{\lambda^2/2}" /> を述べる。両辺のべき級数の係数を比べると、<InlineMath math="(2k)! \geq 2^k k!" /> より直接にも確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">補題を各項に使い、独立性で掛け合わせると、和の評価が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (ヘフディングの不等式)">
                <p><InlineMath math="X_1, \ldots, X_n" /> が独立で <InlineMath math="X_i \in [a_i, b_i]" /> ならば、<InlineMath math="\displaystyle S = \sum X_i" /> と <InlineMath math="t > 0" /> について次が成り立つ。</p>
                <BlockMath math="P(S - ES \geq t) \leq \exp\Big( - \frac{2 t^2}{\sum_i (b_i - a_i)^2} \Big)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle v = \sum (b_i - a_i)^2 / 4" /> とする。独立性と Lemma 4.1-1 より <InlineMath math="E[e^{\lambda (S - ES)}] \leq e^{\lambda^2 v / 2}" /> である。Proposition 4.1-1 より、確率は <InlineMath math="e^{-\lambda t + \lambda^2 v/2}" /> 以下である。<InlineMath math="\lambda = t/v" /> として <InlineMath math="e^{-t^2/(2v)}" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="S" /> の代わりに <InlineMath math="-S" /> を考えれば下側の裾も同じように抑えられ、両側では係数が <InlineMath math="2" /> 倍になります。</p>

            <ContentBox type="example" title="Example 4.1-3 (硬貨投げと標本の大きさ)">
                <p>公平な硬貨を <InlineMath math="100" /> 回投げて、表が <InlineMath math="60" /> 回以上出る確率は <InlineMath math="e^{-2 \cdot 10^2 / 100} = e^{-2} \approx 0.135" /> 以下である。表の割合の誤差が <InlineMath math="0.01" /> を超える確率を <InlineMath math="0.05" /> 以下にするには、<InlineMath math="2 e^{-2n (0.01)^2} \leq 0.05" /> より <InlineMath math="n \geq 18445" /> とすればよい。</p>
            </ContentBox>

            <p className="leading-relaxed">この不等式の使いどころを補足します。</p>

            <ContentBox type="remark" title="分布を知らなくてよい">
                <p>ヘフディングの不等式は、項の範囲だけを知っていれば使えます。中心極限定理による近似と違い、どんな <InlineMath math="n" /> でも成り立つ不等式です。機械学習では、学習データの上の誤りの割合と、真の誤り率の差を抑えるときに、この不等式が基本になります。その代わり、分散が小さい場合には評価が粗くなります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の方法は、モーメント母関数の上界さえ作れれば使えます。以後の不等式は、すべて同じ型の議論で、上界の作り方が異なるだけです。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数関数にマルコフの不等式を使うと、裾の指数型の上界が得られる。</li>
                    <li>有界な変数のモーメント母関数は、範囲の幅だけで抑えられる。</li>
                    <li>有界な独立変数の和は、<InlineMath math="\displaystyle \exp(-2t^2 / \sum (b_i - a_i)^2)" /> で集中する。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">ヘフディングの不等式は分散の情報を使いません。次の節では、分散を取り入れたより鋭い評価を導きます。</p>
        </section>
    );
}
