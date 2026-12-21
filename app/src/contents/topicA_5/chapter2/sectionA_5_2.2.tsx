import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1 } from '../figures/Figures';

export default function SourceCodingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">情報源から出る記号を、0 と 1 の列（ビット列）で表すことを、<b>符号化（coding）</b>といいます。同じ内容を、できるだけ短いビット列で表したい、というのが、データ圧縮の問題です。短くするために、記号ごとに長さを変えるか、系列をまとめて符号化するか、少しの誤りを許すか、といった工夫が考えられます。それらの工夫でも越えられない限界が、エントロピーです。</p>

            <p className="leading-relaxed">この節では、2 つの設定で限界を示します。1 つ目は、長さの決まった符号語で、系列をまとめて表す固定長符号です。誤り確率を 0 に近づけながら、1 記号あたり何ビット使えるかを、典型集合の個数から決めます。2 つ目は、記号ごとに符号語の長さが違う可変長符号で、符号語の長さの平均が、エントロピー以上であることを示します。可変長符号がエントロピーに近づくことは、次の節で示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定長符号</h2>

            <p className="leading-relaxed">独立同分布の情報源 <InlineMath math="X_1, X_2, \ldots" /> から、長さ <InlineMath math="n" /> の系列 <InlineMath math="X^n" /> を取り出し、これに、<InlineMath math="\log M" /> ビットの符号語を割り当てることを考えます。記号あたりのビット数 <InlineMath math="R = \frac{1}{n} \log M" /> が、圧縮の「率」です。符号語の種類が <InlineMath math="M" /> 通りしかないので、すべての系列を区別することはできず、一部の系列は、誤って復号されます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (固定長符号)">
                <p>長さ <InlineMath math="n" /> の系列に対する、<InlineMath math="M" /> 個の符号語をもつ<b>固定長符号（fixed-length code）</b>とは、写像の組 <InlineMath math="f_n : \mathcal{X}^n \to \{1, \ldots, M\}" />（符号化）と <InlineMath math="g_n : \{1, \ldots, M\} \to \mathcal{X}^n" />（復号）のことをいう。<InlineMath math="R = \frac{1}{n} \log M" /> を符号の<b>率（rate）</b>、</p>
                <BlockMath math="P_e^{(n)} = P\bigl( g_n(f_n(X^n)) \ne X^n \bigr)" />
                <p>を<b>誤り確率（error probability）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (確率 1/4 で 1 が出る系列、n = 4)">
                <p>Example 2.1-1 の情報源で、<InlineMath math="n = 4" /> の系列を <InlineMath math="M = 8" />（3 ビット、率 <InlineMath math="R = 3/4" />）で表す。誤り確率を最小にするには、確率の大きい 8 系列に符号語を割り当てればよい。確率は、1 が 0 個の系列（1 個）が <InlineMath math="81/256" />、1 個の系列（4 個）が各 <InlineMath math="27/256" />、2 個の系列（6 個）が各 <InlineMath math="9/256" /> である。1 個以下の 5 系列と、2 個の系列のうちの 3 個を選ぶと、正しく復号される確率は次のとおりである。</p>
                <BlockMath math="\frac{81 + 4 \cdot 27 + 3 \cdot 9}{256} = \frac{216}{256}" />
                <p>よって誤り確率は <InlineMath math="40/256 \approx 0.156" /> である。率 <InlineMath math="0.75" /> は <InlineMath math="H(X) \approx 0.811" /> より小さいので、<InlineMath math="n" /> を大きくすると、誤り確率は 1 に向かう（次の定理）。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、データ圧縮の基本定理です。率がエントロピーより大きければ、<InlineMath math="n" /> を大きくすることで、誤り確率をいくらでも小さくできます。逆に、率がエントロピーより小さければ、どう工夫しても、ほとんどの系列を誤ることになります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (固定長の情報源符号化定理)">
                <p>独立同分布の情報源 <InlineMath math="X_1, X_2, \ldots" /> のエントロピーを <InlineMath math="H(X)" /> とする。</p>
                <p>(1) <InlineMath math="R > H(X)" /> ならば、率が <InlineMath math="R" /> 以下で、<InlineMath math="P_e^{(n)} \to 0" /> となる固定長符号の列がある。</p>
                <p>(2) <InlineMath math="R < H(X)" /> ならば、率が <InlineMath math="R" /> 以下の任意の固定長符号の列について、<InlineMath math="P_e^{(n)} \to 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="H(X) + \varepsilon < R" /> となる <InlineMath math="\varepsilon > 0" /> をとる。<InlineMath math="M = \lfloor 2^{nR} \rfloor" /> とすると、Theorem 2.1-2 (3) より、<InlineMath math="n" /> が十分大きいとき <InlineMath math="|A_\varepsilon^{(n)}| \le 2^{n(H(X) + \varepsilon)} \le M" /> であるから、典型集合の各系列に別々の番号を与えることができる。典型でない系列には、任意の番号を与える。復号は番号から系列を返す。誤るのは <InlineMath math="X^n \notin A_\varepsilon^{(n)}" /> のときだけなので、<InlineMath math="P_e^{(n)} \le P(X^n \notin A_\varepsilon^{(n)}) \to 0" /> である（Theorem 2.1-2 (2)）。</p>
                <p className="mt-2">(2) <InlineMath math="H(X) - R > \varepsilon > 0" /> となる <InlineMath math="\varepsilon" /> をとる。符号の個数 <InlineMath math="M \le 2^{nR}" /> とする。復号器 <InlineMath math="g_n" /> の像の集合を <InlineMath math="B" /> とすると、<InlineMath math="|B| \le M" /> であり、正しく復号されるのは <InlineMath math="X^n \in B" /> のときだけである。したがって、Theorem 2.1-2 (1) の上の不等式を使って、</p>
                <BlockMath math="\begin{aligned} 1 - P_e^{(n)} &\le P(X^n \in B) \\ &\le P(X^n \in B \cap A_\varepsilon^{(n)}) + P(X^n \notin A_\varepsilon^{(n)}) \\ &\le |B|\, 2^{-n(H(X) - \varepsilon)} + P(X^n \notin A_\varepsilon^{(n)}) \end{aligned}" />
                <p>を得る。右辺の第 1 項は <InlineMath math="2^{-n(H(X) - \varepsilon - R)} \to 0" />、第 2 項も 0 に収束するので、<InlineMath math="P_e^{(n)} \to 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">この定理の内容を、確率 0.1 で 1 が出る情報源の例で見ます。</p>

            <ContentBox type="example" title="Example 2.2-2 (確率 0.1 で 1 が出る情報源)">
                <p>確率 <InlineMath math="0.1" /> で 1 が出る情報源のエントロピーは、<InlineMath math="h(0.1) \approx 0.469" /> ビットである。1000 記号の系列を、<InlineMath math="R = 0.5" /> ビット/記号、すなわち 500 ビットで表す符号は、<InlineMath math="R > H(X)" /> なので、記号の数を増やすと、誤り確率を 0 に近づけられる。一方、<InlineMath math="R = 0.4 < 0.469" /> では、どれだけ工夫しても、誤り確率は 1 に近づく。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可変長符号</h2>

            <p className="leading-relaxed">固定長符号では、まれにしか出ない系列にも、よく出る系列と同じ長さの符号語を使います。無駄が出ないように、よく出る記号には短い符号語を、まれな記号には長い符号語を割り当てるのが、可変長符号です。このとき、符号語がつながった列から、元の記号の列を正しく取り出せる必要があります。最も扱いやすいのは、どの符号語も、別の符号語の先頭部分になっていない符号です。</p>

            <ContentBox type="definition" title="Definition 2.2-2 (可変長符号と語頭符号)">
                <p>有限集合 <InlineMath math="\mathcal{X}" /> の各要素 <InlineMath math="x" /> に、0 と 1 の列 <InlineMath math="C(x)" />（<b>符号語</b>）を割り当てる写像 <InlineMath math="C" /> を、<b>可変長符号（variable-length code）</b>という。<InlineMath math="C(x)" /> の長さを <InlineMath math="\ell(x)" /> とする。</p>
                <p>どの符号語も、別の符号語の先頭部分（語頭）になっていないとき、<InlineMath math="C" /> を<b>語頭符号（prefix code）</b>、または<b>瞬時符号（instantaneous code）</b>という。語頭符号では、符号語を並べた列を、先頭から順に読むだけで、符号語の区切りが一意に決まる。</p>
                <p><InlineMath math="X" /> の確率質量関数を <InlineMath math="p" /> とするとき、</p>
                <BlockMath math="L(C) = \sum_{x \in \mathcal{X}} p(x)\, \ell(x)" />
                <p>を、<b>期待符号長（expected length）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (期待符号長がエントロピーに等しい符号)">
                <p><InlineMath math="\mathcal{X} = \{a, b, c, d\}" /> の確率が <InlineMath math="1/2,\, 1/4,\, 1/8,\, 1/8" /> のとき、符号 <InlineMath math="C(a) = 0" />、<InlineMath math="C(b) = 10" />、<InlineMath math="C(c) = 110" />、<InlineMath math="C(d) = 111" /> は語頭符号である。符号語の長さは <InlineMath math="1, 2, 3, 3" /> で、期待符号長は次のとおりである。</p>
                <BlockMath math="L(C) = \frac{1}{2} \cdot 1 + \frac{1}{4} \cdot 2 + 2 \cdot \frac{1}{8} \cdot 3 = \frac{7}{4}" />
                <p>これは Example 1.1-2 のエントロピー <InlineMath math="H(X) = 7/4" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">語頭符号は、符号語を、根から葉に向かう 2 分木の葉に対応させたものとして、図に表せます。0 を左の枝、1 を右の枝にします。Example 2.2-3 の符号は、次の木になります。符号語が葉の位置にだけあることが、語頭符号であることの目印です。</p>

            <Figure label="Figure 2.2-1" caption={<>Example 2.2-3 の語頭符号の符号木。葉に記号と確率を書いた。</>}>
                <Fig2_2_1 />
            </Figure>

            <p className="leading-relaxed">符号木の考えを使うと、語頭符号の符号語の長さには、ある制約があることがわかります。長い符号語を作ると、短い符号語に使える枝が減るからです。この制約を、不等式で正確に述べます。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (語頭符号の符号語の長さ)">
                <p>語頭符号 <InlineMath math="C" /> の符号語の長さ <InlineMath math="\ell(x)" /> は、次を満たす。</p>
                <BlockMath math="\sum_{x \in \mathcal{X}} 2^{-\ell(x)} \le 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="k" /> の 0 と 1 の列 <InlineMath math="w = w_1 \cdots w_k" /> に対して、区間 <InlineMath math="I(w) = [\, 0.w_1 \cdots w_k,\; 0.w_1 \cdots w_k + 2^{-k})" /> を考える。ここで <InlineMath math="0.w_1 \cdots w_k" /> は 2 進小数 <InlineMath math="\displaystyle \sum_i w_i 2^{-i}" /> である。<InlineMath math="I(w)" /> は、2 進展開が <InlineMath math="w" /> で始まる数の全体で、長さは <InlineMath math="2^{-k}" /> であり、<InlineMath math="[0, 1)" /> に含まれる。</p>
                <p className="mt-2"><InlineMath math="w" /> が <InlineMath math="w'" /> の語頭であることは、<InlineMath math="I(w') \subseteq I(w)" /> と同値であり、そうでなければ、2 つの区間は交わらない。<InlineMath math="C" /> が語頭符号なら、異なる符号語に対する区間は互いに交わらないので、それらの長さの和は <InlineMath math="[0, 1)" /> の長さ 1 以下である。すなわち <InlineMath math="\sum 2^{-\ell(x)} \le 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 2.2-1 とギブスの不等式（Theorem 1.2-1）を組み合わせると、語頭符号の期待符号長が、エントロピーを下回れないことが、示せます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (可変長符号の限界)">
                <p>確率質量関数 <InlineMath math="p" /> をもつ確率変数 <InlineMath math="X" /> に対する任意の語頭符号 <InlineMath math="C" /> について、次が成り立つ。</p>
                <BlockMath math="L(C) \ge H(X)" />
                <p>等号は、すべての <InlineMath math="x" /> で <InlineMath math="p(x) = 2^{-\ell(x)}" /> が成り立つときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle c = \sum_x 2^{-\ell(x)}" /> とおくと、Lemma 2.2-1 より <InlineMath math="c \le 1" /> である。<InlineMath math="r(x) = 2^{-\ell(x)}/c" /> は確率分布になる。<InlineMath math="\ell(x) = -\log (c\, r(x))" /> を使うと、次のように変形できる。</p>
                <BlockMath math="\begin{aligned} L(C) - H(X) &= \sum_x p(x) \log \frac{p(x)}{2^{-\ell(x)}} \\ &= \sum_x p(x) \log \frac{p(x)}{r(x)} + \log \frac{1}{c} \\ &= D(p \,\|\, r) + \log \frac{1}{c} \end{aligned}" />
                <p>Theorem 1.2-1 より <InlineMath math="D(p \,\|\, r) \ge 0" />、<InlineMath math="c \le 1" /> より <InlineMath math="\log (1/c) \ge 0" /> なので、<InlineMath math="L(C) \ge H(X)" /> である。等号は、<InlineMath math="p = r" /> かつ <InlineMath math="c = 1" /> のとき、すなわち <InlineMath math="p(x) = 2^{-\ell(x)}" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p className="leading-relaxed">確率が 2 の冪でない場合を、例で見ます。</p>

            <ContentBox type="example" title="Example 2.2-4 (確率が 2 の冪でない場合)">
                <p>確率が <InlineMath math="0.4,\, 0.3,\, 0.2,\, 0.1" /> の 4 値の分布で、符号語の長さを <InlineMath math="1, 2, 3, 3" />（たとえば <InlineMath math="0, 10, 110, 111" />）とすると、期待符号長は次のとおりである。</p>
                <BlockMath math="L = 0.4 + 0.6 + 0.6 + 0.3 = 1.9" />
                <p>エントロピーは <InlineMath math="H = 0.4 \log \frac{1}{0.4} + \cdots \approx 1.846" /> なので、確かに <InlineMath math="L = 1.9 > H" /> である。確率が 2 の冪でないので、等号は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">Theorem 2.2-2 の限界は、語頭符号に限らず、符号語の列から元の列を一意に復元できる符号（一意復号可能な符号）でも成り立ちます。それを次の節で確かめ、あわせて、期待符号長が <InlineMath math="H(X) + 1" /> 未満の語頭符号が作れることを示します。</p>

            <ContentBox type="remark" title="固定長と可変長の違い">
                <p>Theorem 2.2-1 は、系列が長くなる極限で、誤り確率が 0 に近づくことを主張します。一方、可変長符号では、誤りなく復号できる代わりに、符号語の長さが一定ではありません。長さの平均が、記号あたりエントロピーに近づくことは、Theorem 2.2-2 と、次の節で示す Corollary 2.3-1 から、従います。実用上は、固定長の符号語の長さを守る必要があるか（通信の枠組み）、それとも平均の長さだけが重要か（ファイルの保存）によって、使い分けます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、データ圧縮の限界が、固定長では率が <InlineMath math="H(X)" /> であること、可変長では期待符号長が <InlineMath math="H(X)" /> 以上であることを、確かめました。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>固定長符号の率がエントロピーより大きければ、誤り確率は 0 に収束する。小さければ、1 に収束する（Theorem 2.2-1）。</li>
                    <li>語頭符号の符号語の長さは <InlineMath math="\sum 2^{-\ell(x)} \le 1" /> を満たす（Lemma 2.2-1）。</li>
                    <li>語頭符号の期待符号長は <InlineMath math="H(X)" /> 以上で、等号は確率がすべて 2 の冪のときに限る（Theorem 2.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
