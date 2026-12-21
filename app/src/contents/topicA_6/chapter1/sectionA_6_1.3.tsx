import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function ErrorDetectionAndCorrection() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">符号語を 1 つ送ったとき、通信路で何個かの記号が変わって、受信語が別の語になります。受信側は、「誤りがあった」と気づければ、再送を頼むことができます。さらに、元の符号語を言い当てられれば、再送なしで、その場で誤りを直せます。この 2 つの能力、誤りの検出と訂正が、符号の最小距離でどう決まるかを調べるのが、この節の目的です。</p>

            <p className="leading-relaxed">この節では、まず「<InlineMath math="s" /> 重の誤りを検出できる」「<InlineMath math="t" /> 重の誤りを訂正できる」という言葉を定めます。そして、最小距離 <InlineMath math="d" /> を使って、それぞれの条件を <InlineMath math="d \ge s + 1" />、<InlineMath math="d \ge 2t + 1" /> と書き表します。次に、訂正と検出を同時に行う場合と、位置のわかっている記号の欠落（消失）を訂正する場合に、条件がどう変わるかを調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誤りの検出と訂正</h2>

            <p className="leading-relaxed">受信語 <InlineMath math="y" /> が、送った符号語 <InlineMath math="c" /> と、ちょうど <InlineMath math="i" /> 個の位置で異なるとき、「<InlineMath math="i" /> 個の誤りがあった」といいます。つまり <InlineMath math="d(c, y) = i" /> です。受信側にとっては、<InlineMath math="c" /> がどれかはわからないので、検出と訂正は、次のように、符号語の側から定式化します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (誤り検出符号と誤り訂正符号)">
                <p>符号 <InlineMath math="C \subseteq A^n" /> が <b><InlineMath math="s" /> 重誤り検出符号（<InlineMath math="s" />-error-detecting）</b>であるとは、任意の符号語 <InlineMath math="c \in C" /> と、<InlineMath math="1 \le d(c, y) \le s" /> を満たす任意の語 <InlineMath math="y" /> について、<InlineMath math="y \notin C" /> が成り立つことである。すなわち、符号語に 1 個以上 <InlineMath math="s" /> 個以下の誤りが入っても、別の符号語にはならず、誤りがあることに気づける。</p>
                <p><InlineMath math="C" /> が <b><InlineMath math="t" /> 重誤り訂正符号（<InlineMath math="t" />-error-correcting）</b>であるとは、任意の語 <InlineMath math="y \in A^n" /> について、<InlineMath math="d(c, y) \le t" /> を満たす符号語 <InlineMath math="c" /> が高々 1 つしかないことである。すなわち、符号語に <InlineMath math="t" /> 個以下の誤りが入っても、元の符号語が一意に決まる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (繰り返し符号と偶数重み符号)">
                <p>3 回繰り返し符号 <InlineMath math="\{000, 111\}" /> では、<InlineMath math="000" /> に 1 個、2 個の誤りが入った語は、<InlineMath math="100, 010, 001, 110, 101, 011" /> で、どれも符号語ではない。したがって 2 重誤り検出符号である。また、どの語も、2 つの符号語のうち近い方が高々 1 つなので、1 重誤り訂正符号である。</p>
                <p className="mt-2">長さ 3 の偶数重み符号 <InlineMath math="\{000, 011, 101, 110\}" /> では、1 個の誤りで重みの偶奇が変わるので、符号語にならず、1 重誤り検出符号である。一方、<InlineMath math="100" /> は <InlineMath math="000, 101, 110" /> のすべてから距離 1 なので、訂正はできない。</p>
            </ContentBox>

            <p className="leading-relaxed">この 2 つの性質が、最小距離だけで決まることを示します。直感的には、符号語の周りに、半径 <InlineMath math="t" /> の球をかいたとき、球どうしが重ならなければ、受信語がどの球に入っているかで、元の符号語が決まります。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (最小距離と検出・訂正の能力)">
                <p>最小距離 <InlineMath math="d" /> の符号 <InlineMath math="C" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} C \text{ が } s \text{ 重誤り検出符号} &\Leftrightarrow d \ge s + 1 \\ C \text{ が } t \text{ 重誤り訂正符号} &\Leftrightarrow d \ge 2t + 1 \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(検出) <InlineMath math="d \ge s + 1" /> とする。符号語 <InlineMath math="c" /> と <InlineMath math="1 \le d(c, y) \le s" /> の語 <InlineMath math="y" /> について、もし <InlineMath math="y \in C" /> ならば <InlineMath math="y \ne c" /> の 2 つの符号語の距離が <InlineMath math="s < d" /> となって矛盾する。よって <InlineMath math="y \notin C" /> である。逆に <InlineMath math="d \le s" /> ならば、<InlineMath math="d(c, c') = d" /> の符号語 <InlineMath math="c, c'" /> をとると、<InlineMath math="y = c'" /> が <InlineMath math="1 \le d(c, y) \le s" /> かつ <InlineMath math="y \in C" /> を満たすので、<InlineMath math="s" /> 重誤り検出符号ではない。</p>
                <p className="mt-2">(訂正) <InlineMath math="d \ge 2t + 1" /> とする。ある語 <InlineMath math="y" /> に対し、異なる符号語 <InlineMath math="c, c'" /> がともに距離 <InlineMath math="t" /> 以内にあれば、Proposition 1.2-1 の三角不等式から <InlineMath math="d(c, c') \le 2t < d" /> となって矛盾する。よって <InlineMath math="C" /> は <InlineMath math="t" /> 重誤り訂正符号である。</p>
                <p className="mt-2">逆に <InlineMath math="d \le 2t" /> とする。<InlineMath math="d(c, c') = d" /> の符号語 <InlineMath math="c, c'" /> をとり、異なる位置の集合 <InlineMath math="I" /> から、<InlineMath math="\lceil d/2 \rceil" /> 個の位置 <InlineMath math="J" /> を選ぶ。<InlineMath math="c" /> の <InlineMath math="J" /> の位置だけを、<InlineMath math="c'" /> の記号に置き換えた語を <InlineMath math="y" /> とすると、<InlineMath math="d(c, y) = \lceil d/2 \rceil \le t" /> であり、<InlineMath math="d(c', y) = \lfloor d/2 \rfloor \le t" /> である。<InlineMath math="y" /> から距離 <InlineMath math="t" /> 以内に、2 つの符号語があるので、<InlineMath math="t" /> 重誤り訂正符号ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">繰り返し符号と、前の節の符号で、検出と訂正の能力を、最小距離から読み取ってみましょう。次の図は、5 回繰り返し符号の 2 つの符号語と、その周りの半径 2 の球です。</p>

            <ContentBox type="example" title="Example 1.3-2 (最小距離から読み取る誤り訂正の能力)">
                <p>5 回繰り返し符号 <InlineMath math="\{00000, 11111\}" /> の最小距離は <InlineMath math="d = 5" /> である。<InlineMath math="d \ge s + 1" /> から <InlineMath math="s \le 4" /> で、4 重誤り検出符号であり、<InlineMath math="d \ge 2t + 1" /> から <InlineMath math="t \le 2" /> で、2 重誤り訂正符号である。</p>
                <p className="mt-2">Example 1.2-4 の符号 <InlineMath math="\{00000, 11100, 00111, 11011\}" /> は <InlineMath math="d = 3" /> なので、2 重誤り検出符号であり、1 重誤り訂正符号である。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>最小距離 5 の 2 つの符号語（Example 1.3-2 の 5 回繰り返し符号）と、その周りの半径 2 の球。球は交わらない（<InlineMath math="d = 2t + 1" />）。</>}>
                <Fig1_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">訂正と検出の併用、および消失</h2>

            <p className="leading-relaxed">実際の通信では、誤りが少ないときは訂正し、多いときは「訂正できない」と報告して再送を頼む、という使い方が現実的です。誤りの個数が <InlineMath math="t" /> 以下なら訂正し、<InlineMath math="t + 1" /> 個以上 <InlineMath math="s" /> 個以下なら、間違った符号語に復号せずに、誤りがあることだけを報告したい、という場合の条件を調べます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (訂正と検出の併用)">
                <p><InlineMath math="s \ge t" /> とする。受信語 <InlineMath math="y" /> に対し、距離 <InlineMath math="t" /> 以内の符号語があればそれに復号し、なければ誤り検出を報告する復号を行う。<InlineMath math="s" /> 個以下の誤りに対して、この復号が、誤った符号語を出力することがない（<InlineMath math="t" /> 個以下の誤りは訂正され、<InlineMath math="t + 1" /> 個以上 <InlineMath math="s" /> 個以下の誤りは検出される）ための必要十分条件は、次のとおりである。</p>
                <BlockMath math="d \ge s + t + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>復号が誤るのは、符号語 <InlineMath math="c" /> を送り、<InlineMath math="d(c, y) \le s" /> の語 <InlineMath math="y" /> を受け取ったときに、<InlineMath math="c" /> と異なる符号語 <InlineMath math="c'" /> が <InlineMath math="d(c', y) \le t" /> を満たす場合である。そのような <InlineMath math="c, c', y" /> があれば、三角不等式から <InlineMath math="d \le d(c, c') \le s + t" /> となる。したがって <InlineMath math="d \ge s + t + 1" /> ならば、復号は誤らない。</p>
                <p className="mt-2">逆に <InlineMath math="d \le s + t" /> とする。<InlineMath math="d(c, c') = d" /> の符号語をとり、異なる位置の集合から <InlineMath math="t' = \min(t, d)" /> 個の位置を選んで、<InlineMath math="c'" /> のその位置の記号を <InlineMath math="c" /> の記号に置き換えた語を <InlineMath math="y" /> とする。<InlineMath math="d(c', y) = t' \le t" /> であり、<InlineMath math="d(c, y) = d - t' \le s" /> である。この <InlineMath math="y" /> に対し、<InlineMath math="c" /> を送ったときの復号は、<InlineMath math="c'" /> を出力するか、距離 <InlineMath math="t" /> 以内の符号語が複数あって曖昧になる。どちらにせよ、正しく復号できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最小距離 5 の符号で、組 <InlineMath math="(t, s)" /> として何が可能かを見てみましょう。</p>

            <ContentBox type="example" title="Example 1.3-3 (d = 5 の符号での併用)">
                <p><InlineMath math="d = 5" /> のとき、<InlineMath math="s + t + 1 \le 5" /> すなわち <InlineMath math="s + t \le 4" /> の組が可能である。<InlineMath math="(t, s) = (1, 3)" /> と <InlineMath math="(2, 2)" /> は <InlineMath math="s + t = 4" /> で可能である。<InlineMath math="(t, s) = (2, 3)" /> は <InlineMath math="s + t = 5 > 4" /> なので、不可能である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、記号が「誤る」のではなく、「失われて、どの位置が失われたかがわかっている」場合を考えます。たとえば、記録媒体の読み取りに失敗した位置や、パケット通信で届かなかったパケットの位置が、これにあたります。このとき、位置が知られている分だけ、誤りよりも訂正しやすくなります。</p>

            <ContentBox type="definition" title="Definition 1.3-2 (消失)">
                <p>通信路が、一部の記号を、記号 <InlineMath math="?" /> に置き換えて渡し、受信者には、<InlineMath math="?" /> の位置がわかっているとき、これを<b>消失（erasure）</b>という。符号 <InlineMath math="C" /> が <b><InlineMath math="e" /> 個の消失を訂正できる</b>とは、任意の語 <InlineMath math="y" />（<InlineMath math="e" /> 個以下の位置が <InlineMath math="?" />）について、<InlineMath math="?" /> でない位置で <InlineMath math="y" /> と一致する符号語が高々 1 つしかないことである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-4 (繰り返し符号の消失の訂正)">
                <p>3 回繰り返し符号で、受信語が <InlineMath math="?0?" /> のとき、<InlineMath math="?" /> でない位置（2 番目）が <InlineMath math="0" /> と一致する符号語は <InlineMath math="000" /> だけである。したがって <InlineMath math="000" /> に復元できる。</p>
            </ContentBox>

            <p className="leading-relaxed">消失の個数 <InlineMath math="e" /> と誤りの個数 <InlineMath math="t" /> が同時に起こる場合の、最小距離の条件を述べます。消失は、誤りの半分の「コスト」で訂正できることがわかります。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (消失と誤りの同時訂正)">
                <p>最小距離 <InlineMath math="d" /> の符号が、<InlineMath math="e" /> 個の消失と <InlineMath math="t" /> 個の誤りを同時に訂正できる（<InlineMath math="e" /> 個の <InlineMath math="?" /> を除いた位置で、<InlineMath math="t" /> 個以下の誤りがある語から、符号語が一意に決まる）ための必要十分条件は、次のとおりである。</p>
                <BlockMath math="d \ge e + 2t + 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>消失の <InlineMath math="e" /> 個の位置を固定し、その位置の記号を取り除く写像を <InlineMath math="\pi : C \to A^{n-e}" /> とおく。<InlineMath math="d \ge e + 1" /> ならば、異なる符号語は少なくとも <InlineMath math="d" /> 個の位置で異なり、そのうち消失の位置は高々 <InlineMath math="e" /> 個なので、<InlineMath math="\pi(c) \ne \pi(c')" /> であり、<InlineMath math="\pi(C)" /> の最小距離は <InlineMath math="d - e" /> 以上である。Theorem 1.3-1 を <InlineMath math="\pi(C)" /> に使うと、<InlineMath math="d - e \ge 2t + 1" /> ならば <InlineMath math="t" /> 個の誤りを訂正できる。</p>
                <p className="mt-2">逆に <InlineMath math="d \le e + 2t" /> とする。<InlineMath math="d(c, c') = d" /> の符号語をとる。異なる位置の集合 <InlineMath math="I" /> の個数は <InlineMath math="d" /> である。<InlineMath math="d \le e" /> ならば、<InlineMath math="I" /> をすべて消失の位置にすると、<InlineMath math="c" /> と <InlineMath math="c'" /> は消失でない位置で一致し、曖昧になる。<InlineMath math="e < d \le e + 2t" /> ならば、<InlineMath math="I" /> から <InlineMath math="e" /> 個を消失の位置にし、残りの <InlineMath math="d - e \le 2t" /> 個の位置について、Theorem 1.3-1 の証明と同じく、<InlineMath math="c" /> と <InlineMath math="c'" /> のどちらからも距離 <InlineMath math="t" /> 以内になる <InlineMath math="y" /> を作る。どちらの場合も、符号語が一意に決まらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件を、最小距離 5 の符号で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 1.3-5 (d = 5 での消失と誤り)">
                <p><InlineMath math="d = 5" /> のとき、<InlineMath math="e + 2t \le 4" /> の組が可能である。<InlineMath math="(e, t) = (2, 1)" /> は <InlineMath math="2 + 2 = 4" /> で可能であり、<InlineMath math="(4, 0)" /> も <InlineMath math="4 + 0 = 4" /> で可能である。一方、誤りだけを訂正する <InlineMath math="(0, 2)" /> も可能である。誤り 1 個を訂正する代わりに、消失 2 個を訂正できるので、消失は誤りの半分の「コスト」で訂正できる。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果は、すべて、最小距離が大きい符号ほど、検出・訂正できる誤りが多いことを述べています。次の節では、符号を長さ <InlineMath math="n" />、最小距離 <InlineMath math="d" /> で固定したとき、符号語を何個まで入れられるかという、符号の大きさの上界を調べます。</p>

            <ContentBox type="remark" title="検出と訂正の使い分け">
                <p>実際のシステムでは、誤りの訂正に頼らず、検出だけを行って再送を要求する方式（ARQ）と、訂正だけを行って再送しない方式（FEC）、そして両方を組み合わせる方式（ハイブリッド ARQ）が使い分けられます。再送が難しい用途（宇宙探査機との通信、放送、記録媒体）では、訂正の能力が重視されます。また、消失の訂正は、パケットが届かなかった位置がわかるネットワーク通信で、重要な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、最小距離 <InlineMath math="d" /> が、検出できる誤りの個数 <InlineMath math="d - 1" />、訂正できる誤りの個数 <InlineMath math="\lfloor (d-1)/2 \rfloor" /> を決めること、および消失を含む場合の条件を示しました。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="s" /> 重誤り検出と <InlineMath math="t" /> 重誤り訂正は、それぞれ <InlineMath math="d \ge s + 1" />、<InlineMath math="d \ge 2t + 1" /> と同値である（Theorem 1.3-1）。</li>
                    <li><InlineMath math="t" /> 重訂正と <InlineMath math="s" /> 重検出の併用は <InlineMath math="d \ge s + t + 1" /> と同値である（Proposition 1.3-1）。</li>
                    <li><InlineMath math="e" /> 個の消失と <InlineMath math="t" /> 個の誤りの同時訂正は <InlineMath math="d \ge e + 2t + 1" /> と同値である（Proposition 1.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
