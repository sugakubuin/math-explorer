import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GilbertVarshamovBound() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでの限界（ハミング、シングルトン）は、「こんなに大きな符号は存在しない」という、上からの限界でした。符号を設計する側からは、逆に、「これだけの大きさの符号なら、必ず存在する」という、下からの限界がほしくなります。ギルバート（Gilbert）とヴァルシャモフ（Varshamov）が、1950 年代に示した限界が、これに答えます。</p>

            <p className="leading-relaxed">この節では、まず、「もう語を追加できない符号」は、必ず空間全体を覆う、という貪欲法の議論で、ギルバート＝ヴァルシャモフ（GV）限界を示します。次に、線形符号の検査行列の列を、1 本ずつ選ぶ構成で、線形符号の版（ヴァルシャモフ限界）を示します。最後に、生成行列をランダムに選ぶという平均化の議論で、別の存在証明を与えます。これらは、「良い符号は、たくさんある」ことを教えてくれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ギルバート＝ヴァルシャモフ限界</h2>

            <p className="leading-relaxed">符号語を 1 つずつ追加していく貪欲な方法を考えます。最小距離 <InlineMath math="d" /> を保てなくなるまで、追加し続けます。追加できなくなったときの符号は、空間のどの語も、ある符号語から距離 <InlineMath math="d - 1" /> 以内にある、という性質をもちます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (ギルバート＝ヴァルシャモフ限界)">
                <p><InlineMath math="1 \le d \le n" /> について、次が成り立つ。</p>
                <BlockMath math="A_q(n, d) \ge \frac{q^n}{V_q(n, d - 1)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="n" />、最小距離 <InlineMath math="d" /> 以上の符号 <InlineMath math="C" /> で、符号語の個数が最大のものをとる。もし、どの符号語からも距離が <InlineMath math="d" /> 以上離れている語 <InlineMath math="y" /> があれば、<InlineMath math="C \cup \{y\}" /> も最小距離 <InlineMath math="d" /> 以上の符号になり、最大性に反する。したがって、任意の語は、ある符号語から距離 <InlineMath math="d - 1" /> 以内にある。つまり、半径 <InlineMath math="d - 1" /> の球 <InlineMath math="B_{d-1}(c)" />（<InlineMath math="c \in C" />）が、<InlineMath math="A^n" /> を覆う。球の体積は <InlineMath math="V_q(n, d - 1)" /> なので、<InlineMath math="|C| \cdot V_q(n, d - 1) \ge q^n" /> であり、<InlineMath math="A_q(n, d) = |C|" /> から、限界を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この下界を、具体的な値で計算してみましょう。</p>

            <ContentBox type="example" title="Example 3.3-1 (GV 限界の値)">
                <p><InlineMath math="q = 2" />、<InlineMath math="n = 7" />、<InlineMath math="d = 3" /> のとき、<InlineMath math="V_2(7, 2) = 29" /> なので、<InlineMath math="A_2(7, 3) \ge 128 / 29 = 4.41 \ldots" /> から、<InlineMath math="A_2(7, 3) \ge 5" /> である。実際の値は <InlineMath math="16" /> で（Example 3.1-3）、GV 限界は、必ずしもきつくない。</p>
                <p className="mt-2"><InlineMath math="n = 15" />、<InlineMath math="d = 5" /> のとき、<InlineMath math="V_2(15, 4) = 1 + 15 + 105 + 455 + 1365 = 1941" /> なので、<InlineMath math="A_2(15, 5) \ge 32768 / 1941 = 16.88 \ldots" /> から、<InlineMath math="A_2(15, 5) \ge 17" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">線形符号に限って、同じ考え方で、検査行列の列を 1 本ずつ選んでいくと、少し強い存在定理が得られます。検査行列のどの <InlineMath math="d - 1" /> 個の列も一次独立であれば、最小距離は <InlineMath math="d" /> 以上です（Theorem 2.3-2）。そこで、この条件を保ちながら、列を追加していきます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (ヴァルシャモフ限界)">
                <p><InlineMath math="2 \le d \le n" /> とする。次の不等式が成り立つならば、最小距離が <InlineMath math="d" /> 以上の <InlineMath math="[n, k]_q" /> 線形符号が存在する。</p>
                <BlockMath math="V_q(n - 1, d - 2) < q^{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r = n - k" /> とおき、<InlineMath math="\mathbb{F}_q^r" /> のベクトル <InlineMath math="h_1, \ldots, h_n" /> を、どの <InlineMath math="d - 1" /> 個も一次独立になるように選ぶ。まず <InlineMath math="h_1, \ldots, h_r" /> を、単位ベクトルにとる。これらは一次独立なので、どの <InlineMath math="d - 1" /> 個も一次独立である。</p>
                <p className="mt-2">すでに <InlineMath math="h_1, \ldots, h_{m-1}" />（<InlineMath math="m - 1 \ge r" />）が選ばれていて、どの <InlineMath math="d - 1" /> 個も一次独立であるとする。新しい <InlineMath math="h_m" /> を付け加えて、どの <InlineMath math="d - 1" /> 個も一次独立にするには、<InlineMath math="h_m" /> が、すでに選んだ列の <InlineMath math="d - 2" /> 個以下の一次結合にならなければよい。係数のとり方は、<InlineMath math="m - 1" /> 個の列から、高々 <InlineMath math="d - 2" /> 個を選んで、零でない係数をつけるものだから、一次結合の個数は高々 <InlineMath math="V_q(m - 1, d - 2) \le V_q(n - 1, d - 2) < q^r" /> である。<InlineMath math="\mathbb{F}_q^r" /> は <InlineMath math="q^r" /> 個の元をもつので、どの一次結合にもならないベクトルが存在し、それを <InlineMath math="h_m" /> にとれる。</p>
                <p className="mt-2">こうして <InlineMath math="n" /> 個の列が選べ、これを列とする行列 <InlineMath math="H" /> は、階数が <InlineMath math="r = n - k" /> で、どの <InlineMath math="d - 1" /> 個の列も一次独立である。<InlineMath math="H" /> を検査行列とする符号は <InlineMath math="[n, k]_q" /> 符号で、Theorem 2.3-2 により、最小距離は <InlineMath math="d" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ハミング符号は、この条件が成り立つ最大の場合に、ほぼ対応します。一方、条件は十分条件で、成り立たなくても、符号が存在することがあります。</p>

            <ContentBox type="example" title="Example 3.3-2 (ヴァルシャモフ限界の適用)">
                <p><InlineMath math="n = 7" />、<InlineMath math="k = 4" />、<InlineMath math="d = 3" /> では、<InlineMath math="V_2(6, 1) = 7 < 8 = 2^3" /> なので、最小距離 3 以上の <InlineMath math="[7, 4]" /> 符号が存在する。これは、ハミング符号 <InlineMath math="[7, 4, 3]" /> と一致する。</p>
                <p className="mt-2"><InlineMath math="n = 8" />、<InlineMath math="k = 4" />、<InlineMath math="d = 4" /> では、<InlineMath math="V_2(7, 2) = 29" /> が <InlineMath math="2^4 = 16" /> より大きく、条件は成り立たない。しかし、拡大ハミング符号 <InlineMath math="[8, 4, 4]" /> は存在する。この限界は十分条件にすぎない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平均化による存在</h2>

            <p className="leading-relaxed">もう 1 つの存在証明を紹介します。生成行列の成分を、でたらめに選んだとき、最小距離が小さい符号になる「確率」を見積もり、それが 1 より小さければ、良い符号が存在する、という議論です。確率論の知識は不要で、「ある性質をもつ行列の個数」を数えるだけで済みます。</p>

            <ContentBox type="theorem" title="Theorem 3.3-3 (平均化による存在)">
                <p>次が成り立つならば、最小距離が <InlineMath math="d" /> 以上の <InlineMath math="[n, k]_q" /> 線形符号が存在する。</p>
                <BlockMath math="(q^k - 1)\, V_q(n, d - 1) < q^n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k \times n" /> 行列 <InlineMath math="G" /> の全体（<InlineMath math="q^{kn}" /> 個）を考える。零でない <InlineMath math="u \in \mathbb{F}_q^k" /> を 1 つ固定する。<InlineMath math="u" /> の零でない成分を 1 つ選び、その行を除く他の行を固定すると、その行の値を <InlineMath math="\mathbb{F}_q^n" /> 全体で動かしたとき、<InlineMath math="uG" /> は、<InlineMath math="\mathbb{F}_q^n" /> の各元を、ちょうど 1 回ずつとる。したがって、<InlineMath math="\mathrm{wt}(uG) \le d - 1" /> となる <InlineMath math="G" /> の個数は、全体の <InlineMath math="V_q(n, d - 1) / q^n" /> の割合である。</p>
                <p className="mt-2">零でない <InlineMath math="u" /> は <InlineMath math="q^k - 1" /> 個あるので、ある <InlineMath math="u \ne 0" /> について <InlineMath math="\mathrm{wt}(uG) \le d - 1" /> となる <InlineMath math="G" /> の個数は、割合にして <InlineMath math="(q^k - 1) V_q(n, d - 1)/q^n" /> 以下である。仮定により、これは 1 より小さいので、すべての <InlineMath math="u \ne 0" /> について <InlineMath math="\mathrm{wt}(uG) \ge d" /> となる <InlineMath math="G" /> が存在する。この <InlineMath math="G" /> では、<InlineMath math="d \ge 1" /> から、<InlineMath math="u \ne 0" /> ならば <InlineMath math="uG \ne 0" /> なので、<InlineMath math="G" /> の行は一次独立で、<InlineMath math="G" /> は <InlineMath math="[n, k]_q" /> 符号を生成し、零でない符号語の重みは <InlineMath math="d" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="n = 7" />、<InlineMath math="k = 3" /> で、この条件が、どの <InlineMath math="d" /> まで成り立つかを調べて、実際の符号と比べてみましょう。</p>

            <ContentBox type="example" title="Example 3.3-3 (平均化による保証と実際の符号)">
                <p><InlineMath math="n = 7" />、<InlineMath math="k = 3" />、<InlineMath math="q = 2" /> では <InlineMath math="q^k - 1 = 7" /> である。<InlineMath math="d = 2" /> では <InlineMath math="V_2(7, 1) = 8" /> で、<InlineMath math="7 \times 8 = 56 < 128" /> なので、最小距離 2 以上の符号の存在が保証される。<InlineMath math="d = 3" /> では <InlineMath math="V_2(7, 2) = 29" /> で、<InlineMath math="7 \times 29 = 203 > 128" /> となり、条件が成り立たない。<InlineMath math="d = 4" /> でも <InlineMath math="V_2(7, 3) = 64" /> で <InlineMath math="448 > 128" /> である。</p>
                <p className="mt-2">一方、Example 2.6-5 のシンプレックス符号 <InlineMath math="[7, 3, 4]" /> は、実際には最小距離 4 をもつ。この定理が保証する最小距離は、実際に達成できる最小距離より、小さいことがある。Theorem 3.3-2 でも、<InlineMath math="V_2(6, 1) = 7 < 16" /> で <InlineMath math="d = 3" /> までしか保証されないが、実際には <InlineMath math="d = 4" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="ランダムな符号と明示的な構成">
                <p>Theorem 3.3-3 の考え方を、符号長を無限にしたときの極限で調べると、「でたらめに選んだ符号が、ほとんど GV 限界に近い」ことがわかります。ランダムな符号は、性能がよいのに、符号化や復号に代数的な構造がなく、実用的ではありません。そこで、符号を明示的に構成し、復号を効率よく行う方法を探すことが、符号理論の中心の課題になります。この科目で後に扱う BCH 符号、リード＝ソロモン符号、代数的幾何符号は、そのような明示的な構成の代表です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、貪欲法と、列を 1 本ずつ選ぶ方法と、平均化の 3 つの方法で、良い符号の存在を示しました。次の節では、ふたたび上からの限界に戻って、最小距離が大きい場合に有効な、プロットキン限界を調べます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>GV 限界 <InlineMath math="A_q(n, d) \ge q^n / V_q(n, d - 1)" /> は、貪欲法で得られる（Theorem 3.3-1）。</li>
                    <li><InlineMath math="V_q(n - 1, d - 2) < q^{n-k}" /> ならば、最小距離 <InlineMath math="d" /> 以上の線形符号が存在する（Theorem 3.3-2）。</li>
                    <li><InlineMath math="(q^k - 1) V_q(n, d - 1) < q^n" /> ならば、平均化の議論で、線形符号が存在する（Theorem 3.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
