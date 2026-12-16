import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41817 } from '../figures/Figures';

export default function LargeDeviationPrinciple() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クラメールの定理は、閉集合についての上からの評価と、開集合についての下からの評価の組でした。この形は、弱収束のポートマントーの定理とよく似ています。境界の扱いを開と閉で分けることで、どんな集合にも使える主張になります。</p>

            <p className="leading-relaxed">この組を公理のように取り出したものが大偏差原理です。一度この形で述べておけば、確率変数を連続写像で写した場合などに、新しい結果が機械的に得られます。この節では定義と、最も基本的な2つの性質を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義</h2>

            <p className="leading-relaxed"><InlineMath math="(S, d)" /> を距離空間、<InlineMath math="Z_n" /> を <InlineMath math="S" /> に値をとる確率変数とします。値が <InlineMath math="\infty" /> もとる関数 <InlineMath math="I" /> が下半連続であるとは、すべての <InlineMath math="a" /> で <InlineMath math="\{ I \leq a \}" /> が閉集合であることです。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (大偏差原理)">
                <p>下半連続な <InlineMath math="I : S \to [0, \infty]" /> を<b>レート関数</b>（rate function）という。すべての <InlineMath math="\{ I \leq a \}" /> がコンパクトなとき、<b>良いレート関数</b>（good rate function）という。<InlineMath math="\{ Z_n \}" /> がレート関数 <InlineMath math="I" /> の<b>大偏差原理</b>（large deviation principle、LDP）を満たすとは、すべての閉集合 <InlineMath math="F" /> と開集合 <InlineMath math="G" /> で次が成り立つことをいう。</p>
                <BlockMath math="\begin{aligned} \limsup_n \frac1n \log P(Z_n \in F) &\leq - \inf_F I, \\ \liminf_n \frac1n \log P(Z_n \in G) &\geq - \inf_G I \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (標本平均と一様分布)">
                <p>Theorem 5.1-1 と Theorem 5.1-2 は、<InlineMath math="Z_n = S_n/n" /> が良いレート関数の大偏差原理を満たすことを述べる。また、<InlineMath math="Z_n" /> がすべて <InlineMath math="[0,1]" /> の一様分布に従うならば、<InlineMath math="[0,1]" /> で <InlineMath math="0" />、外で <InlineMath math="\infty" /> の関数をレート関数とする大偏差原理が成り立つ。<InlineMath math="[0,1]" /> と交わる開集合の確率は、<InlineMath math="n" /> によらない正の数だからである。</p>
            </ContentBox>

            <p className="leading-relaxed">大偏差の計算では、有限個の指数的な量の和は、最も大きいもので決まります。この事実は何度も使います。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (最大項の原理)">
                <p>非負の数列 <InlineMath math="a_n^{(1)}, \ldots, a_n^{(k)}" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\limsup_n \frac1n \log \sum_{i \leq k} a_n^{(i)} \\ &\quad = \max_{i \leq k} \limsup_n \frac1n \log a_n^{(i)} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和は <InlineMath math="\displaystyle \max_i a_n^{(i)}" /> 以上で、その <InlineMath math="k" /> 倍以下である。<InlineMath math="(\log k)/n \to 0" /> であり、有限個の最大値と上極限は交換できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最大項の原理の使い方を、簡単な数列で確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (2つの指数の和)">
                <p><InlineMath math="a_n = e^{-n}" />、<InlineMath math="b_n = 100 e^{-2n}" /> ならば <InlineMath math="\frac1n \log(a_n + b_n) \to -1" /> である。係数 <InlineMath math="100" /> は指数の尺度では見えない。</p>
            </ContentBox>

            <p className="leading-relaxed">レート関数は、大偏差原理を満たす列に対して1つしかありません。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (レート関数の一意性)">
                <p><InlineMath math="\{ Z_n \}" /> がレート関数 <InlineMath math="I" /> と <InlineMath math="J" /> の大偏差原理を満たすならば、<InlineMath math="I = J" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in S" />、<InlineMath math="r > 0" /> とする。開球 <InlineMath math="B_r" /> に <InlineMath math="I" /> の下界を、閉球 <InlineMath math="\bar{B}_r" /> に <InlineMath math="J" /> の上界を使うと</p>
                <BlockMath math="- I(x) \leq - \inf_{B_r} I \leq - \inf_{\bar{B}_r} J" />
                <p className="mt-2">となる。よって <InlineMath math="\displaystyle \inf_{\bar{B}_r} J \leq I(x)" /> である。<InlineMath math="J" /> は下半連続だから、<InlineMath math="r \to 0" /> で <InlineMath math="J(x) \leq I(x)" /> を得る。<InlineMath math="I" /> と <InlineMath math="J" /> を入れ替えれば逆の不等式も成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一意性とあわせて、レート関数の零点がもつ意味を確認しておきます。</p>

            <ContentBox type="example" title="Example 5.2-3 (大数の法則との関係)">
                <p>良いレート関数 <InlineMath math="I" /> の零点がただ1点 <InlineMath math="x_0" /> とする。<InlineMath math="F = \{ d(x, x_0) \geq \delta \}" /> 上で <InlineMath math="I" /> の下限は正である。よって <InlineMath math="P(Z_n \in F)" /> は指数的に <InlineMath math="0" /> に収束し、<InlineMath math="Z_n" /> は <InlineMath math="x_0" /> に確率収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">縮約原理</h2>

            <p className="leading-relaxed">大偏差原理は、連続写像で写しても保たれます。写した先の値 <InlineMath math="y" /> になる方法は複数ありますが、指数の尺度では、最も起こりやすい方法だけが残ります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (縮約原理)">
                <p><InlineMath math="\{ Z_n \}" /> が良いレート関数 <InlineMath math="I" /> の大偏差原理を満たし、<InlineMath math="f : S \to S'" /> が連続とする。このとき <InlineMath math="\{ f(Z_n) \}" /> は、次の良いレート関数の大偏差原理を満たす。</p>
                <BlockMath math="J(y) = \inf \{ I(x) : f(x) = y \}" />
                <p className="mt-2">空集合の下限は <InlineMath math="\infty" /> とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\{ I \leq a \}" /> はコンパクトだから、<InlineMath math="J(y) < \infty" /> のとき下限は達成される。よって <InlineMath math="\{ J \leq a \} = f(\{ I \leq a \})" /> はコンパクトで、<InlineMath math="J" /> は良いレート関数である。閉集合 <InlineMath math="F \subset S'" /> の逆像は閉集合で、<InlineMath math="\displaystyle \inf_{f^{-1}F} I = \inf_F J" /> である。<InlineMath math="\{ f(Z_n) \in F \} = \{ Z_n \in f^{-1}F \}" /> より上界を得る。開集合についても同じである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>縮約原理。同じ値に写る点のうち、レート関数が最小の点が値を決める。</>}>
                <Fig41817 />
            </Figure>

            <ContentBox type="example" title="Example 5.2-4 (標本平均の2乗)">
                <p><InlineMath math="X_i" /> が <InlineMath math="N(m, 1)" /> に従い <InlineMath math="m > 0" /> とする。<InlineMath math="Z_n = S_n/n" /> に <InlineMath math="f(x) = x^2" /> を使うと、<InlineMath math="y \geq 0" /> で</p>
                <BlockMath math="J(y) = \min \Big( \frac{(\sqrt{y} - m)^2}{2}, \frac{(\sqrt{y} + m)^2}{2} \Big)" />
                <p className="mt-2">となる。正の平方根のほうが起こりやすいので、<InlineMath math="J(y) = (\sqrt{y} - m)^2 / 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">より広い対象への広がりを紹介します。</p>

            <ContentBox type="remark" title="道の空間の大偏差">
                <p>定義は距離空間で述べたので、<InlineMath math="Z_n" /> が関数の値をとってもかまいません。小さなノイズを加えた力学系の道は、道の空間で大偏差原理を満たします。このとき、まれな遷移が起こる最もありそうな経路は、レート関数を最小にする道として求められます。これはシルダーやフリードリンらの理論です。</p>
            </ContentBox>

            <p className="leading-relaxed">大偏差原理は、主張の形を整えることで、証明した結果を別の量に転用できるようにする枠組みです。個々の確率を毎回評価し直す必要がなくなります。次の節でも、この定義だけを仮定して議論を進めます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>大偏差原理は、閉集合の上界と開集合の下界の組である。</li>
                    <li>レート関数は一通りに定まる。</li>
                    <li>連続写像で写すと、レート関数は逆像の上の下限になる。</li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">大偏差原理は、指数的な重みをつけた積分の評価に使えます。次の節では、ラプラスの方法を確率の言葉に広げたヴァラダンの補題を示します。</p>
        </section>
    );
}
