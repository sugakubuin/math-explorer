import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProbabilityMeasures() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §1.2 で、確率を割り当てる事象の範囲として <InlineMath math="\sigma" />-加法族を定めました。この節では、事象に確率を割り当てる関数、すなわち確率測度を、コルモゴロフの公理として定義します。確率測度は全体の測度が 1 の測度にほかならず、測度論の結果がそのまま使えます。この節では、そこから確率計算の基本法則（余事象、包除原理など）と、極限と確率の交換を表す連続性を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コルモゴロフの公理</h2>

            <p className="leading-relaxed">
                確率に求める性質は、0 以上であること、全事象の確率が 1 であること、そして排反な事象の確率が足し合わされることです。最後の性質を可算個の事象についても要求するのが、測度論的な確率の要点です。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 (確率測度と確率空間)">
                <p><InlineMath math="(\Omega, \mathcal{F})" /> を可測空間とする。関数 <InlineMath math="P : \mathcal{F} \to [0, 1]" /> が次の 2 条件を満たすとき、<InlineMath math="P" /> を<b>確率測度（probability measure）</b>または単に<b>確率</b>という。</p>
                <p>(1) <InlineMath math="P(\Omega) = 1" />。</p>
                <p>(2) <b><InlineMath math="\sigma" />-加法性</b>：互いに素な <InlineMath math="A_1, A_2, \ldots \in \mathcal{F}" /> に対して</p>
                <BlockMath math="P\Big(\bigcup_{n=1}^\infty A_n\Big) = \sum_{n=1}^\infty P(A_n)" />
                <p>が成り立つ。</p>
                <p>値が <InlineMath math="[0,1]" /> にあること（非負性）と (1)(2) をあわせて<b>コルモゴロフの公理</b>という。三つ組 <InlineMath math="(\Omega, \mathcal{F}, P)" /> を<b>確率空間（probability space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (公正なサイコロ)">
                <p><InlineMath math="\Omega = \{1, \ldots, 6\}" />、<InlineMath math="\mathcal{F} = 2^\Omega" /> とし、各 1 点集合に <InlineMath math="P(\{k\}) = 1/6" /> を与える。<InlineMath math="A \subset \Omega" /> は <InlineMath math="|A|" /> 個（<InlineMath math="|A|" /> は元の個数）の 1 点集合の互いに素な和なので、<InlineMath math="\sigma" />-加法性（有限個以外を <InlineMath math="\emptyset" /> とした場合）から</p>
                <BlockMath math="P(A) = \sum_{k \in A} P(\{k\}) = \frac{|A|}{6}" />
                <p>となる。逆にこの式で <InlineMath math="P" /> を定めれば、<InlineMath math="P(\Omega) = 1" /> であり、互いに素な集合では元の個数が足し合わされるので <InlineMath math="\sigma" />-加法性も成り立つ。たとえば偶数の目の確率は <InlineMath math="3/6 = 1/2" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (可算標本空間上の確率)">
                <p><InlineMath math="\Omega = \{1, 2, \ldots\}" />、<InlineMath math="\mathcal{F} = 2^\Omega" /> とし、<InlineMath math="A \subset \Omega" /> に対して</p>
                <BlockMath math="P(A) = \sum_{k \in A} 2^{-k}" />
                <p>とおく。<InlineMath math="\displaystyle P(\Omega) = \sum_{k=1}^\infty 2^{-k} = 1" /> である。<InlineMath math="A_1, A_2, \ldots" /> が互いに素なら、<InlineMath math="\displaystyle \bigcup_n A_n" /> の元についての和は、各 <InlineMath math="A_n" /> の元の和を先に計算してから足しても同じである。非負の項の級数は、項の順序や括弧のつけ方によらず同じ値に収束するからである。よって <InlineMath math="\sigma" />-加法性が成り立ち、<InlineMath math="P" /> は確率測度である。この確率は、コインを投げて初めて表が出るまでの回数の分布（§2.3 の幾何分布）である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 (区間上の一様な確率)">
                <p><InlineMath math="\Omega = [0, 1]" />、<InlineMath math="\mathcal{F} = \mathcal{B}([0,1])" />（<InlineMath math="[0,1]" /> に含まれるボレル集合の全体）とし、<InlineMath math="P" /> をルベーグ測度 <InlineMath math="\lambda" /> の制限とする。ルベーグ測度は <InlineMath math="\sigma" />-加法的で（3-3 測度論 §1.4）、<InlineMath math="P([0,1]) = 1" /> なので、<InlineMath math="P" /> は確率測度である。<InlineMath math="0 \le a \le b \le 1" /> なら</p>
                <BlockMath math="P([a, b]) = b - a" />
                <p>であり、これは「<InlineMath math="[0,1]" /> から一様にでたらめに 1 点を選ぶ」試行のモデルになる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                このように、確率空間の実体は全体の測度が 1 の測度空間です。この見方が確立した経緯を振り返っておきます。
            </p>

            <ContentBox type="remark" title="コルモゴロフによる公理化">
                <p>確率は 17 世紀のパスカルとフェルマーの往復書簡以来、賭けの計算として発展しましたが、「確率とは何か」の定義は長く曖昧でした。ヒルベルトは 1900 年の講演で、確率の公理化を物理学の公理化とあわせて課題に挙げています。コルモゴロフは 1933 年の著書で、ルベーグに始まる測度論の上に確率論を築き、上の公理を与えました。この枠組みにより、無限回の試行や連続量を含む問題が、集合と積分の言葉で厳密に扱えるようになりました。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率測度の基本性質</h2>

            <p className="leading-relaxed">
                公理から、確率の計算で日常的に使う法則が導かれます。以下、<InlineMath math="(\Omega, \mathcal{F}, P)" /> を確率空間とし、現れる集合はすべて <InlineMath math="\mathcal{F}" /> に属するとします。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (確率測度の基本性質)">
                <p>(1) <InlineMath math="P(\emptyset) = 0" />。</p>
                <p>(2) 有限加法性：<InlineMath math="A_1, \ldots, A_n" /> が互いに素なら <InlineMath math="\displaystyle P(\bigcup_{k=1}^n A_k) = \sum_{k=1}^n P(A_k)" />。</p>
                <p>(3) <InlineMath math="P(A^c) = 1 - P(A)" />。</p>
                <p>(4) <InlineMath math="A \subset B" /> なら <InlineMath math="P(B \setminus A) = P(B) - P(A)" />、とくに <InlineMath math="P(A) \le P(B)" />（単調性）。</p>
                <p>(5) 二事象の包除原理：<InlineMath math="P(A \cup B) = P(A) + P(B) - P(A \cap B)" />。</p>
                <p>(6) 可算劣加法性（れつかほうせい）：任意の事象列について</p>
                <BlockMath math="P\Big(\bigcup_{n=1}^\infty A_n\Big) \le \sum_{n=1}^\infty P(A_n)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A_n = \emptyset" />（すべての <InlineMath math="n" />）は互いに素なので、<InlineMath math="\sigma" />-加法性から <InlineMath math="\displaystyle P(\emptyset) = \sum_n P(\emptyset)" /> である。<InlineMath math="P(\emptyset)" /> は有限な非負の数なので、これは <InlineMath math="P(\emptyset) = 0" /> のときに限る。</p>
                <p>(2) <InlineMath math="k > n" /> で <InlineMath math="A_k = \emptyset" /> とおいて <InlineMath math="\sigma" />-加法性を使い、(1) を代入する。</p>
                <p>(3) <InlineMath math="A" /> と <InlineMath math="A^c" /> は互いに素で和が <InlineMath math="\Omega" /> なので、(2) より <InlineMath math="P(A) + P(A^c) = P(\Omega) = 1" /> である。</p>
                <p>(4) <InlineMath math="B = A \cup (B \setminus A)" /> は互いに素な和なので、<InlineMath math="P(B) = P(A) + P(B \setminus A)" /> である。<InlineMath math="P(B \setminus A) \ge 0" /> から単調性が従う。</p>
                <p>(5) <InlineMath math="A \cup B = A \cup (B \setminus (A \cap B))" /> は互いに素な和であり、<InlineMath math="A \cap B \subset B" /> なので、(2) と (4) から</p>
                <BlockMath math="P(A \cup B) = P(A) + P(B) - P(A \cap B)" />
                <p>を得る。</p>
                <p>(6) <InlineMath math="C_1 = A_1" />、<InlineMath math="C_n = A_n \setminus (A_1 \cup \cdots \cup A_{n-1})" />（<InlineMath math="n \ge 2" />）とおくと、<InlineMath math="C_n" /> は互いに素で、<InlineMath math="\displaystyle \bigcup_n C_n = \bigcup_n A_n" />、<InlineMath math="C_n \subset A_n" /> である。<InlineMath math="\sigma" />-加法性と単調性から</p>
                <BlockMath math="P\Big(\bigcup_n A_n\Big) = \sum_n P(C_n) \le \sum_n P(A_n)" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                余事象の公式 (3) は、「少なくとも 1 回起こる」確率を計算するときに威力を発揮します。
            </p>

            <ContentBox type="example" title="Example 1.3-4 (少なくとも 1 回 6 が出る確率)">
                <p>サイコロを 4 回投げる試行を、<InlineMath math="\Omega = \{1, \ldots, 6\}^4" />（<InlineMath math="6^4 = 1296" /> 個の目の並び）上の一様な確率 <InlineMath math="P(A) = |A|/1296" /> でモデル化する。「少なくとも 1 回 6 が出る」事象 <InlineMath math="A" /> の余事象は「4 回とも 6 以外」で、その元の個数は <InlineMath math="5^4 = 625" /> である。よって</p>
                <BlockMath math="P(A) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518" />
                <p>である。これは 17 世紀にド・メレが賭けで経験的に気づいていた「わずかに 1/2 を超える」確率である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                二事象の包除原理は、任意の有限個の事象に一般化されます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (包除原理)">
                <p>事象 <InlineMath math="A_1, \ldots, A_n" /> に対して次が成り立つ。</p>
                <BlockMath math="\begin{aligned} P\Big(\bigcup_{k=1}^n A_k\Big) &= \sum_{j=1}^n (-1)^{j-1} S_j, \\ S_j &= \sum_{i_1 < \cdots < i_j} P(A_{i_1} \cap \cdots \cap A_{i_j}) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> は自明で、<InlineMath math="n = 2" /> は Proposition 1.3-1 (5) である。<InlineMath math="n - 1" /> 個で成り立つとする。<InlineMath math="B = A_1 \cup \cdots \cup A_{n-1}" /> とおくと、二事象の場合より</p>
                <BlockMath math="P(B \cup A_n) = P(B) + P(A_n) - P(B \cap A_n)" />
                <p>である。ここで <InlineMath math="\displaystyle B \cap A_n = \bigcup_{k=1}^{n-1} (A_k \cap A_n)" /> なので、<InlineMath math="P(B)" /> と <InlineMath math="P(B \cap A_n)" /> の両方に帰納法の仮定を適用できる。<InlineMath math="P(B)" /> からは <InlineMath math="A_n" /> を含まない積の項が、<InlineMath math="-P(B \cap A_n)" /> からは <InlineMath math="A_n" /> を含む 2 個以上の積の項が符号 <InlineMath math="(-1)^{j-1}" /> つきで現れ、<InlineMath math="P(A_n)" /> は <InlineMath math="A_n" /> だけの項である。実際、<InlineMath math="P(B \cap A_n)" /> の展開で <InlineMath math="A_n" /> を除いて <InlineMath math="j - 1" /> 個の積になる項には符号 <InlineMath math="(-1)^{j-2}" /> がつくので、<InlineMath math="-1" /> 倍すると <InlineMath math="(-1)^{j-1}" /> になる。これらをあわせると、<InlineMath math="\{1, \ldots, n\}" /> の空でない部分集合すべてにわたる和となり、主張の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                包除原理の古典的な応用として、手紙と封筒の問題を計算します。
            </p>

            <ContentBox type="example" title="Example 1.3-5 (モンモールの問題)">
                <p><InlineMath math="n" /> 通の手紙を <InlineMath math="n" /> 枚の宛名つき封筒にでたらめに入れる。<InlineMath math="\Omega" /> を <InlineMath math="\{1, \ldots, n\}" /> の置換全体（<InlineMath math="n!" /> 個）とし、一様な確率を与える。<InlineMath math="A_i" /> を「<InlineMath math="i" /> 番目の手紙が正しい封筒に入る」事象とすると、<InlineMath math="i_1 < \cdots < i_j" /> を固定する置換は <InlineMath math="(n - j)!" /> 個なので</p>
                <BlockMath math="S_j = \binom{n}{j}\frac{(n-j)!}{n!} = \frac{1}{j!}" />
                <p>である。包除原理より、少なくとも 1 通が正しく入る確率は</p>
                <BlockMath math="P\Big(\bigcup_{i=1}^n A_i\Big) = \sum_{j=1}^n \frac{(-1)^{j-1}}{j!}" />
                <p>となる。<InlineMath math="n \to \infty" /> のとき、指数関数の級数 <InlineMath math="\displaystyle e^{-1} = \sum_{j \ge 0} (-1)^j/j!" /> より、この値は <InlineMath math="1 - e^{-1} \approx 0.632" /> に収束する。<InlineMath math="n = 4" /> でもすでに <InlineMath math="1 - 1/2 + 1/6 - 1/24 = 0.625" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">確率測度の連続性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\sigma" />-加法性の最も重要な帰結は、単調な事象列について確率と極限が交換できることです。これは 3-3 測度論 の Theorem 1.2-1 の確率測度版ですが、全体の確率が有限なので、減少列についても追加の仮定がいりません。
            </p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (確率測度の連続性)">
                <p>(1) <InlineMath math="A_1 \subset A_2 \subset \cdots" /> ならば <InlineMath math="\displaystyle P\big(\bigcup_{n=1}^\infty A_n\big) = \lim_{n\to\infty} P(A_n)" />。</p>
                <p>(2) <InlineMath math="B_1 \supset B_2 \supset \cdots" /> ならば <InlineMath math="\displaystyle P\big(\bigcap_{n=1}^\infty B_n\big) = \lim_{n\to\infty} P(B_n)" />。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="A_0 = \emptyset" />、<InlineMath math="D_n = A_n \setminus A_{n-1}" /> とおく。<InlineMath math="D_n" /> は互いに素で、<InlineMath math="\displaystyle \bigcup_{k=1}^n D_k = A_n" />、<InlineMath math="\displaystyle \bigcup_{k=1}^\infty D_k = \bigcup_n A_n" /> である。<InlineMath math="\sigma" />-加法性と有限加法性から</p>
                <BlockMath math="\begin{aligned} P\Big(\bigcup_n A_n\Big) &= \sum_{k=1}^\infty P(D_k) = \lim_{n\to\infty} \sum_{k=1}^n P(D_k) \\ &= \lim_{n\to\infty} P(A_n) \end{aligned}" />
                <p>を得る。</p>
                <p>(2) <InlineMath math="A_n = B_n^c" /> は増加列で、ド・モルガンの法則より <InlineMath math="\displaystyle \bigcup_n A_n = (\bigcap_n B_n)^c" /> である。(1) と Proposition 1.3-1 (3) から</p>
                <BlockMath math="1 - P\Big(\bigcap_n B_n\Big) = \lim_{n\to\infty} (1 - P(B_n))" />
                <p>となり、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                連続性を使うと、直接は計算しにくい事象の確率が、近似する事象の確率の極限として求まります。
            </p>

            <ContentBox type="example" title="Example 1.3-6 (1 点と可算集合の確率)">
                <p>Example 1.3-3 の一様な確率 <InlineMath math="P" /> で、<InlineMath math="x \in [0,1]" /> を固定する。<InlineMath math="B_n = [x - 1/n, x + 1/n] \cap [0,1]" /> は減少列で、共通部分は <InlineMath math="\{x\}" /> である。<InlineMath math="P(B_n) \le 2/n" /> なので、Theorem 1.3-1 (2) より</p>
                <BlockMath math="P(\{x\}) = \lim_{n\to\infty} P(B_n) = 0" />
                <p>である。さらに可算集合 <InlineMath math="C = \{x_1, x_2, \ldots\}" /> については、<InlineMath math="\sigma" />-加法性から <InlineMath math="\displaystyle P(C) = \sum_k P(\{x_k\}) = 0" /> となる。たとえば <InlineMath math="[0,1]" /> から一様に選んだ数が有理数である確率は 0 である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-7 (永遠に表が出ない確率)">
                <p>Example 1.1-3 のコインの無限回投げは、<InlineMath math="[0,1)" /> 上の一様な確率で実現できる。<InlineMath math="\omega \in [0,1)" /> の 2 進展開を <InlineMath math="\omega = 0.\omega_1\omega_2\cdots" />（有限で終わる展開を選ぶ）とし、<InlineMath math="\omega_k = 1" /> を「<InlineMath math="k" /> 回目に表」と読む。「最初の <InlineMath math="n" /> 回がすべて裏」は <InlineMath math="\omega_1 = \cdots = \omega_n = 0" />、すなわち <InlineMath math="B_n = [0, 2^{-n})" /> であり、<InlineMath math="P(B_n) = 2^{-n}" /> である。「永遠に表が出ない」事象は減少列の共通部分 <InlineMath math="\displaystyle \bigcap_n B_n = \{0\}" /> なので</p>
                <BlockMath math="P\Big(\bigcap_n B_n\Big) = \lim_{n\to\infty} 2^{-n} = 0" />
                <p>である。したがって「いつかは表が出る」確率は 1 である。各桁が独立で表の確率 <InlineMath math="1/2" /> の試行の列になっていることは Example 4.2-4 で確かめる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、連続性と <InlineMath math="\sigma" />-加法性の関係を述べておきます。
            </p>

            <ContentBox type="remark" title={<span>連続性と <InlineMath math="\sigma" />-加法性</span>}>
                <p>Theorem 1.3-1 (1) の証明は、<InlineMath math="\sigma" />-加法性を有限加法性と極限に分けたものです。逆に、有限加法的な <InlineMath math="P" /> が (1) の連続性をもてば、互いに素な列 <InlineMath math="A_n" /> に対して <InlineMath math="\displaystyle \bigcup_{k \le n} A_k" /> が増加列なので、<InlineMath math="\sigma" />-加法性が導かれます。つまり、<InlineMath math="\sigma" />-加法性は「有限加法性 + 連続性」と同値です。確率論の極限定理は、ほとんどすべてこの連続性を出発点にしています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「確率測度の定義と基本性質」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「条件付き確率とベイズの定理」を扱います。
            </p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>確率測度は全確率 1 で <InlineMath math="\sigma" />-加法的な集合関数であり、<InlineMath math="(\Omega, \mathcal{F}, P)" /> を確率空間という（コルモゴロフの公理）。</li>
                    <li>余事象 <InlineMath math="P(A^c) = 1 - P(A)" />、単調性、包除原理、可算劣加法性が成り立つ。</li>
                    <li>単調な事象列について確率と極限は交換でき、1 点や可算集合の確率が 0 になることなどがわかる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
