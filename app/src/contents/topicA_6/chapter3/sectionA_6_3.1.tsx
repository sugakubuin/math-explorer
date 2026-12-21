import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HammingBoundRevisited() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章までで、符号の長さ <InlineMath math="n" />、次元 <InlineMath math="k" />、最小距離 <InlineMath math="d" /> を自由に決められるわけではないことを見てきました。たとえば、1 個の誤りを訂正する（<InlineMath math="d \ge 3" />）2 元符号は、検査記号が <InlineMath math="m" /> 個なら、長さ <InlineMath math="2^m - 1" /> までしか作れませんでした。この章では、そのような「パラメータの制約」を、限界定理として整理します。上からの限界（こういう符号は作れない）と、下からの限界（ここまでは必ず作れる）の両方を調べます。</p>

            <p className="leading-relaxed">この節では、§1.4 のハミング限界を、線形符号の言葉で述べ直します。続いて、パラメータの組 <InlineMath math="(n, d)" /> に対して、最小距離 <InlineMath math="d" /> の符号の最大の大きさ <InlineMath math="A_q(n, d)" /> を導入します。最後に、ハミング限界の等号と、完全符号との関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体積引数の再整理</h2>

            <p className="leading-relaxed">線形符号では、符号語の個数が <InlineMath math="q^k" /> なので、ハミング限界 <InlineMath math="q^k \le q^n / V_q(n, t)" /> は、<InlineMath math="V_q(n, t) \le q^{n-k}" /> と書き直せます。右辺は、シンドロームの個数です。この形の限界は、「重み <InlineMath math="t" /> 以下の誤りは、すべて異なるシンドロームをもたなければならない」という、簡単な理由で成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (線形符号版のハミング限界)">
                <p><InlineMath math="d \ge 2t + 1" /> の <InlineMath math="[n, k, d]_q" /> 線形符号について、次が成り立つ。</p>
                <BlockMath math="V_q(n, t) \le q^{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>重み <InlineMath math="t" /> 以下の誤りの語 <InlineMath math="e, e'" /> が、同じシンドロームをもつとする。Proposition 2.4-1 (1) により <InlineMath math="e - e' \in C" /> であり、その重みは <InlineMath math="2t" /> 以下である。<InlineMath math="d \ge 2t + 1" /> なので、これは零語でなければならず、<InlineMath math="e = e'" /> である。したがって、重み <InlineMath math="t" /> 以下の <InlineMath math="V_q(n, t)" /> 個の語は、すべて異なるシンドロームをもつ。シンドロームは <InlineMath math="q^{n-k}" /> 通りしかないので、<InlineMath math="V_q(n, t) \le q^{n-k}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この不等式で、存在しない符号のパラメータを見つけられます。</p>

            <ContentBox type="example" title="Example 3.1-1 (ハミング限界による非存在)">
                <p>2 元の <InlineMath math="[n, k, 3]" /> 符号（<InlineMath math="t = 1" />）は、<InlineMath math="n + 1 \le 2^{n-k}" /> を満たす。<InlineMath math="[10, 7, 3]" /> は、<InlineMath math="n + 1 = 11" /> が <InlineMath math="2^{3} = 8" /> を超えるので、存在しない。<InlineMath math="[15, 11, 3]" /> は、<InlineMath math="16 \le 2^4 = 16" /> で等号が成り立ち、ハミング符号がこれを達成している。</p>
            </ContentBox>

            <p className="leading-relaxed">限界定理を述べるために、パラメータ <InlineMath math="n, d" /> を固定したとき、符号語を最大で何個まで入れられるか、という量に名前をつけます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (A_q(n, d))">
                <p>長さ <InlineMath math="n" />、最小距離 <InlineMath math="d" /> 以上の <InlineMath math="q" /> 元符号の、符号語の個数の最大値を <InlineMath math="A_q(n, d)" /> と書く。線形とは限らない符号を含める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (A_q(n, d) の小さい値)">
                <p><InlineMath math="d = 1" /> では、どの 2 語も距離 1 以上なので、語全体が符号になり、<InlineMath math="A_2(n, 1) = 2^n" /> である。<InlineMath math="d = n" /> では、2 つの符号語を、すべての成分が異なるようにとれるが、3 つ目は、どの 2 つとも距離 <InlineMath math="n" /> を保てないので、<InlineMath math="A_2(n, n) = 2" /> である。</p>
                <p className="mt-2"><InlineMath math="A_2(4, 2) = 8" /> である。偶数重み符号が 8 語をもつので <InlineMath math="\ge 8" /> であり、Proposition 3.1-1 と Example 3.1-3 の議論からは <InlineMath math="A_2(4, 2) = A_2(3, 1) = 8" /> と求まる。</p>
            </ContentBox>

            <p className="leading-relaxed">最小距離が偶数の場合は、奇数の場合に帰着できます。符号語に、全体の偶奇を表す記号を付け足すと、最小距離が奇数から偶数に 1 だけ増えます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (偶数の最小距離)">
                <p><InlineMath math="d \ge 1" /> について、次が成り立つ。</p>
                <BlockMath math="A_2(n, 2d) = A_2(n - 1, 2d - 1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>長さ <InlineMath math="n - 1" />、最小距離 <InlineMath math="2d - 1" /> 以上の符号 <InlineMath math="C" /> に、各符号語の重みの偶奇を表す記号（1 の個数が奇数なら 1、偶数なら 0）を末尾に加えて、長さ <InlineMath math="n" /> の符号 <InlineMath math="C'" /> を作る。<InlineMath math="C'" /> の語の重みは、すべて偶数である。2 つの語 <InlineMath math="x, y" /> の距離は <InlineMath math="d(x, y) = \mathrm{wt}(x) + \mathrm{wt}(y) - 2\,|\{i : x_i = y_i = 1\}|" /> で、重みが偶数なので、<InlineMath math="C'" /> の中の距離は偶数である。また、<InlineMath math="C" /> での距離が <InlineMath math="2d - 1" /> 以上であれば、<InlineMath math="C'" /> での距離はそれ以上で、偶数なので <InlineMath math="2d" /> 以上である。したがって <InlineMath math="A_2(n, 2d) \ge A_2(n - 1, 2d - 1)" /> である。</p>
                <p className="mt-2">逆に、長さ <InlineMath math="n" />、最小距離 <InlineMath math="2d" /> の符号の、ある 1 つの座標を取り除くと、距離が高々 1 しか減らないので、長さ <InlineMath math="n - 1" />、最小距離 <InlineMath math="2d - 1" /> 以上の符号で、符号語の個数は変わらない（最小距離が <InlineMath math="2d \ge 2" /> なので、異なる 2 語が取り除いたあとも異なる）。よって <InlineMath math="A_2(n, 2d) \le A_2(n - 1, 2d - 1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題とハミング符号を使うと、<InlineMath math="A_2(8, 4)" /> が決まります。</p>

            <ContentBox type="example" title="Example 3.1-3 (A_2(8, 4) の値)">
                <p>Proposition 3.1-1 から <InlineMath math="A_2(8, 4) = A_2(7, 3)" /> である。ハミング限界（Theorem 1.4-1）から <InlineMath math="A_2(7, 3) \le 2^7 / 8 = 16" /> で、<InlineMath math="[7, 4, 3]" /> ハミング符号が 16 個の符号語をもつので、<InlineMath math="A_2(7, 3) = 16" /> である。したがって <InlineMath math="A_2(8, 4) = 16" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全符号との関係</h2>

            <p className="leading-relaxed">ハミング限界の等号が成り立つ符号が完全符号でした。完全符号では、最小距離が、球の半径から決まる値に、ちょうど等しくなります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (完全符号の最小距離)">
                <p>符号語を 2 個以上もつ <InlineMath math="(n, M, d)_q" /> 符号が、ある <InlineMath math="t" /> について <InlineMath math="d \ge 2t + 1" /> で、ハミング限界の等号 <InlineMath math="M \cdot V_q(n, t) = q^n" /> を満たすならば、<InlineMath math="d = 2t + 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>符号語 <InlineMath math="c" /> を 1 つとり、<InlineMath math="c" /> と距離がちょうど <InlineMath math="t + 1" /> の語 <InlineMath math="y" /> をとる（<InlineMath math="d \ge 2t + 1" /> かつ符号語が 2 個以上あるので、<InlineMath math="n \ge d \ge t + 1" /> であり、このような <InlineMath math="y" /> がある）。完全符号なので、<InlineMath math="y" /> は、ある符号語 <InlineMath math="c'" /> から距離 <InlineMath math="t" /> 以内にある。<InlineMath math="d(y, c) = t + 1 > t" /> なので <InlineMath math="c' \ne c" /> で、<InlineMath math="d(c, c') \le (t + 1) + t = 2t + 1" /> である。したがって <InlineMath math="d \le 2t + 1" /> であり、<InlineMath math="d \ge 2t + 1" /> と合わせて <InlineMath math="d = 2t + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、これまでに出てきた完全符号で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.1-4 (完全符号の最小距離)">
                <p>ハミング符号 <InlineMath math="[7, 4, 3]" /> は <InlineMath math="t = 1" /> の完全符号で、<InlineMath math="d = 3 = 2 \cdot 1 + 1" /> である。奇数 <InlineMath math="n = 2t + 1" /> 回の繰り返し符号は、半径 <InlineMath math="t" /> の完全符号で、<InlineMath math="d = n = 2t + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">§1.4 の Remark で紹介したゴレイ符号が、本当に完全符号になることを、体積の計算で確かめてみましょう。</p>

            <ContentBox type="example" title="Example 3.1-5 (ゴレイ符号の完全符号性)">
                <p>長さ 23、符号語の個数 <InlineMath math="2^{12}" />（次元 12）、最小距離 7（<InlineMath math="t = 3" />）の 2 元符号を考える。球の体積は次のとおりである。</p>
                <BlockMath math="\begin{aligned} V_2(23, 3) &= 1 + 23 + 253 + 1771 \\ &= 2048 = 2^{11} \end{aligned}" />
                <p>したがって <InlineMath math="2^{12} \times 2^{11} = 2^{23}" /> が成り立ち、ハミング限界の等号を満たす。ゴレイ符号 <InlineMath math="[23, 12, 7]" /> は完全符号である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここまでの例では、ハミング限界の等号が、実際の符号で達成されていました。しかし、等号が数の上で成り立つことと、その符号が実在することは、別の話です。</p>

            <ContentBox type="remark" title="数だけでは完全符号は決まらない">
                <p>ハミング限界の等号を、数として満たすパラメータが、すべて完全符号に対応するわけではありません。たとえば、<InlineMath math="n = 90" />、<InlineMath math="t = 2" /> では <InlineMath math="V_2(90, 2) = 1 + 90 + 4005 = 4096 = 2^{12}" /> となり、<InlineMath math="M = 2^{78}" /> で、等号が成り立ちます。しかし、このパラメータの完全符号が存在しないことが、ゴレイ（1949 年）によって示されています。ここでは証明を扱いませんが、完全符号の存在は、数の等式だけでは決まらない、深い問題です。実際、§1.4 の Remark で紹介したように、完全符号の分類は、すでに完成しています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ハミング限界を、線形符号の言葉で述べ直し、最大の符号の大きさ <InlineMath math="A_q(n, d)" /> を導入して、完全符号との関係を調べました。次の節では、ハミング限界とは別の考え方で得られる上界、シングルトン限界と、それを達成する MDS 符号を調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形符号では <InlineMath math="V_q(n, t) \le q^{n-k}" /> が成り立つ（Theorem 3.1-1）。</li>
                    <li><InlineMath math="A_q(n, d)" /> は最小距離 <InlineMath math="d" /> 以上の符号の最大の大きさで、<InlineMath math="A_2(n, 2d) = A_2(n - 1, 2d - 1)" /> である（Definition 3.1-1、Proposition 3.1-1）。</li>
                    <li>ハミング限界の等号は完全符号と同値で、最小距離はちょうど <InlineMath math="2t + 1" /> である（Proposition 3.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
