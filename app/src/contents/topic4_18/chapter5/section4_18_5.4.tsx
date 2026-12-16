import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GartnerEllisTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クラメールの定理の証明を振り返ると、独立性は、<InlineMath math="E e^{\lambda S_n} = e^{n\Lambda(\lambda)}" /> という式を得るためにだけ使っていました。それならば、この式が極限として成り立てば十分ではないでしょうか。</p>

            <p className="leading-relaxed">ゲルトナー＝エリスの定理は、この考えが正しいことを示します。依存のある確率変数の列でも、モーメント母関数の指数の増え方さえ計算できれば、大偏差原理が得られます。ただし極限の関数の微分可能性が必要で、それが破れると結論も崩れます。この節では実数値の場合を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極限の関数</h2>

            <p className="leading-relaxed"><InlineMath math="Z_n" /> を実数値の確率変数とします。標本平均を一般化したものと考えてください。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (極限の対数モーメント母関数)">
                <p>すべての実数 <InlineMath math="\lambda" /> で次の極限が存在して有限なとき、<InlineMath math="\Lambda" /> を <InlineMath math="\{ Z_n \}" /> の<b>極限対数モーメント母関数</b>（limiting logarithmic moment generating function）という。</p>
                <BlockMath math="\Lambda(\lambda) = \lim_{n \to \infty} \frac1n \log E\big[ e^{n \lambda Z_n} \big]" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-1 (2状態の依存列)">
                <p>状態が <InlineMath math="0" />、<InlineMath math="1" /> で、毎回確率 <InlineMath math="q \in (0,1)" /> で状態を変える連鎖を考え、<InlineMath math="Z_n" /> を状態 <InlineMath math="1" /> にいた割合とする。<InlineMath math="E e^{n \lambda Z_n}" /> は、次の行列の積で表される。</p>
                <BlockMath math="M_{\lambda} = \begin{pmatrix} 1 - q & q e^{\lambda} \\ q & (1-q) e^{\lambda} \end{pmatrix}" />
                <p className="mt-2">成分はすべて正で固有値は実数の2つに分かれるので、<InlineMath math="\Lambda(\lambda)" /> は大きいほうの固有値 <InlineMath math="\rho(\lambda)" /> の対数である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Lambda" /> は、ヘルダーの不等式より凸関数の極限なので、凸です。<InlineMath math="\displaystyle I(x) = \sup_{\lambda} (\lambda x - \Lambda(\lambda))" /> とします。<InlineMath math="\Lambda(0) = 0" /> より <InlineMath math="I \geq 0" /> です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の証明</h2>

            <p className="leading-relaxed">上からの評価には、原点での微分可能性があれば十分です。<InlineMath math="m = \Lambda'(0)" /> は、<InlineMath math="Z_n" /> が集中する点になります。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (ゲルトナー＝エリスの定理（上界）)">
                <p><InlineMath math="\Lambda" /> が有限で原点で微分可能とする。このとき任意の閉集合 <InlineMath math="F" /> で次が成り立つ。</p>
                <BlockMath math="\limsup_n \frac1n \log P(Z_n \in F) \leq - \inf_F I" />
                <p className="mt-2">さらに、任意の <InlineMath math="\delta > 0" /> で <InlineMath math="P(|Z_n - m| \geq \delta)" /> は指数的に <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Lambda" /> は凸だから <InlineMath math="\Lambda(\lambda) \geq \lambda m" /> である。よって <InlineMath math="I(m) = 0" /> で、<InlineMath math="x \geq m" /> では <InlineMath math="\displaystyle I(x) = \sup_{\lambda \geq 0} (\lambda x - \Lambda(\lambda))" /> である。<InlineMath math="\lambda \geq 0" /> について <InlineMath math="P(Z_n \geq x) \leq e^{-n \lambda x} E e^{n \lambda Z_n}" /> だから、上極限は <InlineMath math="-I(x)" /> 以下である。<InlineMath math="x \leq m" /> も同様で、あとは Theorem 5.1-1 と同じ論法により上界を得る。</p>
                <p className="mt-2">後半を示す。<InlineMath math="I(x) = 0" /> はすべての <InlineMath math="\lambda" /> で <InlineMath math="\Lambda(\lambda) \geq \lambda x" /> となることと同値で、原点での微分可能性より <InlineMath math="x = m" /> に限る。<InlineMath math="I" /> は凸なので、<InlineMath math="I(m \pm \delta) > 0" /> であり、上界より結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">上界の定理だけでも、依存のある列の集中がわかります。</p>

            <ContentBox type="example" title="Example 5.4-2 (依存列の集中)">
                <p>Example 5.4-1 では <InlineMath math="\rho(0) = 1" /> である。固有方程式を <InlineMath math="\lambda" /> で微分すると <InlineMath math="\rho'(0) = 1/2" /> となる。よって <InlineMath math="m = 1/2" /> で、状態 <InlineMath math="1" /> にいた割合は、指数的な速さで <InlineMath math="1/2" /> に集中する。</p>
            </ContentBox>

            <p className="leading-relaxed">下からの評価では、すべての点で微分可能であることを使います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ゲルトナー＝エリスの定理（下界）)">
                <p><InlineMath math="\Lambda" /> が有限ですべての点で微分可能ならば、任意の開集合 <InlineMath math="G" /> で次が成り立つ。</p>
                <BlockMath math="\liminf_n \frac1n \log P(Z_n \in G) \geq - \inf_G I" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = \Lambda'(\lambda_0)" /> と書ける点をまず考える。密度が <InlineMath math="e^{n \lambda_0 z}" /> に比例するように重みを変えた <InlineMath math="Z_n" /> の分布を <InlineMath math="Q_n" /> とする。<InlineMath math="Q_n" /> の極限の関数は <InlineMath math="\Lambda(\lambda_0 + \mu) - \Lambda(\lambda_0)" /> で、原点の微分は <InlineMath math="x" /> である。Theorem 5.4-1 より <InlineMath math="Q_n(|z - x| < \delta) \to 1" /> である。重みを戻すと</p>
                <BlockMath math="\begin{aligned} &\liminf_n \frac1n \log P(|Z_n - x| < \delta) \\ &\quad \geq \Lambda(\lambda_0) - \lambda_0 x - |\lambda_0| \delta \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\Lambda" /> は凸だから、<InlineMath math="\lambda x - \Lambda(\lambda)" /> は <InlineMath math="\lambda_0" /> で最大で、<InlineMath math="I(x) = \lambda_0 x - \Lambda(\lambda_0)" /> である。</p>
                <p className="mt-2"><InlineMath math="J = \Lambda'(\mathbb{R})" /> は、<InlineMath math="\Lambda'" /> が連続で非減少なので区間である。<InlineMath math="J" /> の閉包の外の点では <InlineMath math="I = \infty" /> である。たとえば <InlineMath math="x > \sup J = b" /> ならば、<InlineMath math="\Lambda(\lambda) \leq \lambda b" />（<InlineMath math="\lambda > 0" />）より <InlineMath math="\lambda x - \Lambda(\lambda) \to \infty" /> となる。<InlineMath math="J" /> の端点では、下半連続な凸関数の値は内側からの極限に等しい。よって <InlineMath math="\displaystyle \inf_G I = \inf_{G \cap J} I" /> であり、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">独立でも分布がそろっていない場合には、クラメールの定理は直接には使えません。この定理なら扱えます。</p>

            <ContentBox type="example" title="Example 5.4-3 (独立だが分布が交互に変わる列)">
                <p><InlineMath math="Y_i" /> が独立で、<InlineMath math="i" /> が奇数のとき成功確率 <InlineMath math="p" />、偶数のとき <InlineMath math="r" /> のベルヌーイ分布に従うとする。<InlineMath math="\displaystyle Z_n = \sum Y_i / n" /> について</p>
                <BlockMath math="\begin{aligned} \Lambda(\lambda) = \tfrac12 &\log(1 - p + p e^{\lambda}) \\ &+ \tfrac12 \log(1 - r + r e^{\lambda}) \end{aligned}" />
                <p className="mt-2">は滑らかである。よって大偏差原理が成り立ち、<InlineMath math="m = (p + r)/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能性が必要な理由</h2>

            <p className="leading-relaxed">微分できない点がある場合には、下からの評価が破れます。</p>

            <ContentBox type="example" title="Example 5.4-4 (2点に分かれる列)">
                <p><InlineMath math="Z_n" /> が確率 <InlineMath math="1/2" /> ずつで <InlineMath math="1" /> または <InlineMath math="-1" /> をとるとする。<InlineMath math="\Lambda(\lambda) = |\lambda|" /> で、原点で微分できない。<InlineMath math="I" /> は <InlineMath math="[-1, 1]" /> で <InlineMath math="0" />、外で <InlineMath math="\infty" /> となる。ところが <InlineMath math="P(|Z_n| < 1/2) = 0" /> なので、開集合 <InlineMath math="(-1/2, 1/2)" /> の下界は成り立たない。実際の分布は2点に集まっている。</p>
            </ContentBox>

            <p className="leading-relaxed">得られるレート関数の性質について注意します。</p>

            <ContentBox type="remark" title="ルジャンドル変換が凸であること">
                <p>定理で得られるレート関数は、必ず凸になります。一方、大偏差原理そのもののレート関数は、凸とは限りません。上の反例の正しいレート関数は、<InlineMath math="\pm 1" /> で <InlineMath math="0" />、それ以外で <InlineMath math="\infty" /> です。複数の状態が共存するような現象では、極限の関数の折れ曲がりが、その兆しになります。</p>
            </ContentBox>

            <p className="leading-relaxed">この定理を使う手順は、極限の対数モーメント母関数を計算し、微分可能性を確かめ、ルジャンドル変換をとる、の3段階です。依存のある列では、最初の計算が行列の固有値の問題になることが多くあります。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数モーメント母関数の極限が原点で微分可能ならば、上界と集中が成り立つ。</li>
                    <li>すべての点で微分可能ならば、大偏差原理が成り立つ。</li>
                    <li>微分できない点があると、下からの評価は一般に破れる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">ここまでは実数値の量を扱いました。次の節では、標本の経験分布全体の大偏差を調べます。</p>
        </section>
    );
}
