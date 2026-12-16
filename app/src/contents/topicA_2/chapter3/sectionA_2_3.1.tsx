import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function InclusionExclusion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">2つの集合の和集合の個数は <InlineMath math="|A \cup B| = |A| + |B| - |A \cap B|" /> です。両方に属する元を2回数えてしまうので、1回分を引くわけです。3つの集合では、2つずつの共通部分を引くと3つ全部の共通部分を引きすぎるので、それを足し戻します。</p>

            <p className="leading-relaxed">この「足しては引き、引いては足す」操作を、何個の集合についても正確に述べたものが包除原理（inclusion-exclusion principle）です。直接数えにくい「どの条件もみたさないもの」の個数を、数えやすい「いくつかの条件を同時にみたすもの」の個数から求められるのが強みです。</p>

            <p className="leading-relaxed">この節では、包除原理を証明し、補集合を数える形（篩（ふるい）の公式）と、ちょうど <InlineMath math="m" /> 個の条件をみたすものを数える形に整えます。証明の中心は、Lemma 1.1-1 です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">包除原理</h2>

            <p className="leading-relaxed">添字の集合 <InlineMath math="I \subset [n]" /> に対して、<InlineMath math="\displaystyle A_I = \bigcap_{i \in I}A_i" /> と書き、<InlineMath math="I" /> に属するすべての <InlineMath math="A_i" /> の共通部分を表します。この記号で、包除原理は次のように書けます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (包除原理)">
                <p>有限集合 <InlineMath math="A_1, \ldots, A_n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\Bigl|\bigcup_{i=1}^{n}A_i\Bigr| = \sum_{\emptyset \ne I \subset [n]}(-1)^{|I| - 1}|A_I|" />
                <p>たとえば <InlineMath math="n = 3" /> では次のようになる。</p>
                <BlockMath math="\begin{aligned} |A_1 \cup A_2 \cup A_3| &= |A_1| + |A_2| + |A_3| \\ &\quad - |A_1 \cap A_2| - |A_1 \cap A_3| \\ &\quad - |A_2 \cap A_3| + |A_1 \cap A_2 \cap A_3| \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和集合の各元 <InlineMath math="a" /> が、右辺で合計何回数えられるかを調べる。<InlineMath math="a" /> を含む <InlineMath math="A_i" /> の添字の集合を <InlineMath math="J" /> とし、<InlineMath math="|J| = M \ge 1" /> とする。<InlineMath math="a \in A_I" /> となるのは <InlineMath math="I \subset J" /> のときなので、<InlineMath math="a" /> が右辺で数えられる回数は次のとおりである。</p>
                <BlockMath math="\sum_{\emptyset \ne I \subset J}(-1)^{|I|-1} = \sum_{m=1}^{M}(-1)^{m-1}\binom{M}{m}" />
                <p>Lemma 1.1-1 より <InlineMath math="\displaystyle \sum_{m=0}^{M}(-1)^m\binom{M}{m} = 0" /> なので、上の和は <InlineMath math="-\bigl(0 - 1\bigr) = 1" /> である。よって和集合の各元はちょうど1回数えられ、右辺は左辺に等しい。和集合に属さない元は、どの <InlineMath math="A_I" /> にも属さないので数えられない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">典型的な使い方は、倍数の個数です。ある数で割り切れる数の個数は割り算で求まり、2つの数の両方で割り切れることは最小公倍数で割り切れることなので、共通部分の個数も簡単に求まります。ここで <InlineMath math="\lfloor x \rfloor" /> は <InlineMath math="x" /> 以下の最大の整数（床関数）を表します。</p>

            <ContentBox type="example" title={<span>Example 3.1-1 (<InlineMath math="2, 3, 5" /> の倍数)</span>}>
                <p><InlineMath math="1" /> から <InlineMath math="100" /> までの整数のうち、<InlineMath math="2, 3, 5" /> の倍数の集合をそれぞれ <InlineMath math="A_2, A_3, A_5" /> とする。<InlineMath math="d" /> の倍数は <InlineMath math="\lfloor 100/d \rfloor" /> 個なので、<InlineMath math="|A_2| = 50" />、<InlineMath math="|A_3| = 33" />、<InlineMath math="|A_5| = 20" />、<InlineMath math="|A_2 \cap A_3| = 16" />（6の倍数）、<InlineMath math="|A_2 \cap A_5| = 10" />、<InlineMath math="|A_3 \cap A_5| = 6" />、<InlineMath math="|A_2 \cap A_3 \cap A_5| = 3" /> である。包除原理より次を得る。</p>
                <BlockMath math="50 + 33 + 20 - 16 - 10 - 6 + 3 = 74" />
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>Example 3.1-1 の集合 <InlineMath math="A_2, A_3, A_5" /> のベン図。各領域の数はそこに属する整数の個数で、合計は <InlineMath math="74" /></>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">図の7つの領域の数を足すと <InlineMath math="74" /> になり、包除原理の結果と一致します。どの倍数でもない整数は <InlineMath math="100 - 74 = 26" /> 個で、これは <InlineMath math="30" /> と互いに素な整数の個数を数えたことにもなっています。次の小節では、このように補集合を数える形を直接扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指示関数による定式化</h2>

            <p className="leading-relaxed">包除原理の証明では、各元が何回数えられるかを追跡しました。この追跡を式で表すのが指示関数です。集合の演算が関数の掛け算と引き算になり、包除原理は積の展開そのものになります。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (指示関数)">
                <p>集合 <InlineMath math="U" /> とその部分集合 <InlineMath math="A" /> に対して、次の関数 <InlineMath math="\mathbf{1}_A \colon U \to \{0, 1\}" /> を <InlineMath math="A" /> の <b>指示関数（indicator function）</b>という。<b>特性関数（characteristic function）</b>ともいい、<InlineMath math="\chi_A" /> とも書く。</p>
                <BlockMath math="\mathbf{1}_A(u) = \begin{cases} 1 & (u \in A) \\ 0 & (u \notin A) \end{cases}" />
                <p><InlineMath math="U" /> が有限集合なら <InlineMath math="\displaystyle |A| = \sum_{u \in U}\mathbf{1}_A(u)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (共通部分と補集合)">
                <p><InlineMath math="u \in A \cap B" /> となるのは <InlineMath math="\mathbf{1}_A(u) = \mathbf{1}_B(u) = 1" /> のときだけなので、<InlineMath math="\mathbf{1}_{A \cap B} = \mathbf{1}_A\mathbf{1}_B" /> である。また <InlineMath math="\mathbf{1}_{U \setminus A} = 1 - \mathbf{1}_A" /> である。たとえば <InlineMath math="U = [6]" />、<InlineMath math="A = \{2, 4, 6\}" />、<InlineMath math="B = \{3, 6\}" /> では、<InlineMath math="\mathbf{1}_A\mathbf{1}_B" /> が <InlineMath math="1" /> になるのは <InlineMath math="u = 6" /> だけで、<InlineMath math="A \cap B = \{6\}" /> と合う。</p>
            </ContentBox>

            <p className="leading-relaxed">全体集合 <InlineMath math="U" /> の元のうち、どの <InlineMath math="A_i" /> にも属さないものの個数は、<InlineMath math="|U|" /> から和集合の個数を引けば求まります。これを、指示関数の積の展開として直接示します。<InlineMath math="I = \emptyset" /> のときは <InlineMath math="A_\emptyset = U" /> と約束します。</p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (篩の公式)">
                <p>有限集合 <InlineMath math="U" /> の部分集合 <InlineMath math="A_1, \ldots, A_n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\Bigl|U \setminus \bigcup_{i=1}^{n}A_i\Bigr| = \sum_{I \subset [n]}(-1)^{|I|}|A_I|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの <InlineMath math="A_i" /> にも属さない元の集合の指示関数は、Example 3.1-2 より次のように書ける。</p>
                <BlockMath math="\begin{aligned} \prod_{i=1}^{n}(1 - \mathbf{1}_{A_i}) &= \sum_{I \subset [n]}(-1)^{|I|}\prod_{i \in I}\mathbf{1}_{A_i} \\ &= \sum_{I \subset [n]}(-1)^{|I|}\mathbf{1}_{A_I} \end{aligned}" />
                <p>最初の等号は、<InlineMath math="n" /> 個の因子のうち <InlineMath math="-\mathbf{1}_{A_i}" /> を選ぶ因子の集合 <InlineMath math="I" /> で展開したものである（空集合に対する空の積は <InlineMath math="1 = \mathbf{1}_U" />）。両辺を <InlineMath math="u \in U" /> について足すと、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">篩の公式という名前は、紀元前のエラトステネスが素数を見つけるのに使った「ふるい」に由来します。各 <InlineMath math="A_i" /> を「性質 <InlineMath math="i" /> をもつ元の集合」と考えると、篩の公式は「どの性質ももたない元」を数えています。もう一歩進めて、ちょうど <InlineMath math="m" /> 個の性質をもつ元を数えることもできます。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.1-3 (ちょうど <InlineMath math="m" /> 個の性質をもつ元)</span>}>
                <p>有限集合 <InlineMath math="U" /> の部分集合 <InlineMath math="A_1, \ldots, A_n" /> について、<InlineMath math="\displaystyle N_k = \sum_{|I| = k}|A_I|" />（<InlineMath math="N_0 = |U|" />）とする。ちょうど <InlineMath math="m" /> 個の <InlineMath math="A_i" /> に属する元の個数 <InlineMath math="e_m" /> は、次で与えられる。</p>
                <BlockMath math="e_m = \sum_{k=m}^{n}(-1)^{k-m}\binom{k}{m}N_k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ちょうど <InlineMath math="M" /> 個の <InlineMath math="A_i" /> に属する元 <InlineMath math="u" /> が、右辺で何回数えられるかを調べる。<InlineMath math="u" /> は、<InlineMath math="u" /> を含む <InlineMath math="M" /> 個の添字から選んだ <InlineMath math="k" /> 元の <InlineMath math="I" /> について <InlineMath math="A_I" /> に属するので、<InlineMath math="N_k" /> では <InlineMath math="\binom{M}{k}" /> 回数えられる。よって右辺での回数は次のとおりである。</p>
                <BlockMath math="\sum_{k=m}^{M}(-1)^{k-m}\binom{k}{m}\binom{M}{k} = \binom{M}{m}\sum_{j=0}^{M-m}(-1)^{j}\binom{M-m}{j}" />
                <p>ここで <InlineMath math="\binom{M}{k}\binom{k}{m} = \binom{M}{m}\binom{M-m}{k-m}" />（Lemma 1.1-2 の証明と同じ数え方）を使い、<InlineMath math="j = k - m" /> とした。Lemma 1.1-1 より、これは <InlineMath math="M > m" /> なら <InlineMath math="0" />、<InlineMath math="M = m" /> なら <InlineMath math="1" /> である（<InlineMath math="M < m" /> なら和は空で <InlineMath math="0" />）。よって右辺はちょうど <InlineMath math="m" /> 個に属する元の個数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の公式を、Example 3.1-1 のデータに当てはめてみます。</p>

            <ContentBox type="example" title="Example 3.1-3 (ちょうど1つで割り切れる数)">
                <p>Example 3.1-1 のデータで、<InlineMath math="N_1 = 50 + 33 + 20 = 103" />、<InlineMath math="N_2 = 16 + 10 + 6 = 32" />、<InlineMath math="N_3 = 3" /> である。<InlineMath math="2, 3, 5" /> のうちちょうど1つだけで割り切れる数の個数は、次のとおりである。</p>
                <BlockMath math="e_1 = N_1 - 2N_2 + 3N_3 = 103 - 64 + 9 = 48" />
                <p>これは Figure 3.1-1 の、円が1つだけの3つの領域の数の和 <InlineMath math="27 + 14 + 7 = 48" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">包除原理の和は、項をすべて足せば正確な値になります。途中で止めたときにも、使える情報が残ります。</p>

            <ContentBox type="remark" title="途中で打ち切った和による評価">
                <p>包除原理の和を途中で打ち切ると、正確な値ではなくなりますが、上下からの評価になります。たとえば <InlineMath math="\displaystyle |A_1 \cup \cdots \cup A_n| \le \sum_i|A_i|" />、<InlineMath math="\displaystyle |A_1 \cup \cdots \cup A_n| \ge \sum_i|A_i| - \sum_{i<j}|A_i \cap A_j|" /> です。一般に、正の項で打ち切れば上からの、負の項で打ち切れば下からの評価になります。これをボンフェローニの不等式といい、共通部分を全部は計算できないときに役立ちます。最初の不等式は第5章の確率論的手法でも使います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、包除原理を、各元が数えられる回数を Lemma 1.1-1 で調べる方法と、指示関数の積を展開する方法で証明しました。次の節では、この原理を、完全順列、オイラーの <InlineMath math="\phi" /> 関数、禁止された並びをもたない順列の数え上げに応用します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>包除原理：<InlineMath math="\displaystyle |\bigcup A_i| = \sum_{I \ne \emptyset}(-1)^{|I|-1}|A_I|" /></li>
                    <li>証明の鍵は、空でない集合の偶数個と奇数個の部分集合が同数であること（Lemma 1.1-1）である</li>
                    <li>指示関数を使うと、どの <InlineMath math="A_i" /> にも属さない元の個数は <InlineMath math="\displaystyle \prod(1 - \mathbf{1}_{A_i})" /> の展開から得られる</li>
                    <li>ちょうど <InlineMath math="m" /> 個の性質をもつ元の個数も、<InlineMath math="N_k" /> の二項係数つき交代和で表せる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
