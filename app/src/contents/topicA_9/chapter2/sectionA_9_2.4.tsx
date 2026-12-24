import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TwoPhaseAndBigM() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">単体法は、基底実行可能解から出発する手続きです。Example 1.1-1 の問題では、制約がすべて「<InlineMath math="\le" /> かつ右辺が非負」の形だったので、スラック変数を基底にした <InlineMath math="x = 0" /> が、自然な出発点になりました。しかし、「<InlineMath math="\ge" />」の制約や等式制約を含む問題では、基底実行可能解がすぐには見つかりません。そもそも、実行可能解が存在するかどうかも分かりません。</p>

            <p className="leading-relaxed">この節では、人工変数という仮の変数を加えて、出発点が明らかな補助問題を作る方法を調べます。補助問題を解いて出発点を求め、そこから本来の問題を解く方法を<b>2段階単体法</b>、2 つの問題を 1 つにまとめて解く方法を<b>大 M 法</b>といいます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">人工変数と補助問題</h2>

            <p className="leading-relaxed">標準形の LP で、各等式の両辺に <InlineMath math="-1" /> をかけても解は変わらないので、<InlineMath math="b \ge 0" /> としてよいことに注意します。各等式に 1 つずつ、非負の変数を加えると、<InlineMath math="x = 0" /> が実行可能で、基底が明らかな問題ができます。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (人工変数と補助問題)">
                <p>標準形の LP（<InlineMath math="A \in \mathbb{R}^{m \times n}" />、<InlineMath math="b \ge 0" />）に対して、<InlineMath math="m" /> 個の変数 <InlineMath math="w = (w_1, \ldots, w_m)^{\top}" /> を<b>人工変数</b>（artificial variable）といい、次の LP を<b>補助問題</b>（auxiliary problem）という。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & \mathbf{1}^{\top} w = w_1 + \cdots + w_m \\ \text{subject to} \quad & A x + w = b, \quad x \ge 0, \ w \ge 0 \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (補助問題の作り方)">
                <p>次の問題を考える。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & 2x_1 + 3x_2 \\ \text{subject to} \quad & x_1 + x_2 \ge 2 \\ & x_1 + 3x_2 \ge 3, \quad x \ge 0 \end{aligned}" />
                <p>余剰変数 <InlineMath math="x_3, x_4 \ge 0" /> を引いて、<InlineMath math="x_1 + x_2 - x_3 = 2" />、<InlineMath math="x_1 + 3x_2 - x_4 = 3" /> とすると標準形になる。ここで <InlineMath math="x = 0" /> は実行可能でない（<InlineMath math="-x_3 = 2" /> となる）ので、<InlineMath math="x_3, x_4" /> を基底にできない。人工変数 <InlineMath math="w_1, w_2" /> を加えると、補助問題の <InlineMath math="B = (w_1, w_2)" /> は、<InlineMath math="x = 0" />、<InlineMath math="w = (2, 3)^{\top}" /> を基底実行可能解にもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">補助問題の目的関数は、人工変数の合計で、0 以上です。もとの問題が実行可能であることと、補助問題の最適値が 0 であることが、同値になります。さらに、最適値が 0 のとき、そこからもとの問題の基底実行可能解も得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (補助問題と実行可能性)">
                <p>標準形の LP（<InlineMath math="b \ge 0" />、<InlineMath math="A" /> の階数は <InlineMath math="m" />）と、その補助問題について、次が成り立つ。</p>
                <p>(1) 補助問題は、最適解をもつ。</p>
                <p className="mt-2">(2) もとの LP が実行可能であることと、補助問題の最適値が 0 であることは同値である。</p>
                <p className="mt-2">(3) 補助問題の最適値が 0 ならば、もとの LP の基底実行可能解が存在する。補助問題の最適な基底実行可能解で、基底に人工変数が残っていても、残った人工変数を、基底から外せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="(x, w) = (0, b)" /> は実行可能で、目的関数は 0 以上なので、Theorem 2.3-2 により、補助問題は最適解をもつ。</p>
                <p className="mt-2">(2) もとの LP の実行可能解 <InlineMath math="x" /> があれば、<InlineMath math="(x, 0)" /> は補助問題の実行可能解で、目的関数の値は 0 である。目的関数は 0 以上なので、最適値は 0 である。逆に、最適値が 0 ならば、最適解 <InlineMath math="(x^{*}, w^{*})" /> で <InlineMath math="w^{*} = 0" /> なので、<InlineMath math="A x^{*} = b" />、<InlineMath math="x^{*} \ge 0" /> で、<InlineMath math="x^{*}" /> は実行可能である。</p>
                <p className="mt-2">(3) Theorem 2.3-2 により、最適な基底実行可能解 <InlineMath math="(x^{*}, 0)" /> と、その基底 <InlineMath math="\tilde{B}" />（<InlineMath math="[A \ I]" /> の <InlineMath math="m" /> 本の列）をとれる。基底に人工変数が含まれなければ、<InlineMath math="\tilde{B}" /> は <InlineMath math="A" /> の基底で、<InlineMath math="x^{*}" /> は、その基底実行可能解である。</p>
                <p className="mt-2">基底に人工変数 <InlineMath math="w_i" /> が含まれるとする。その値は 0 で、基底の第 <InlineMath math="r" /> 番目にあるとする。行列 <InlineMath math="A_{\tilde{B}}^{-1} [A \ I]" /> の第 <InlineMath math="r" /> 行を、<InlineMath math="A" /> の部分に限って <InlineMath math="\rho^{\top} A" />（<InlineMath math="\rho^{\top}" /> は <InlineMath math="A_{\tilde{B}}^{-1}" /> の第 <InlineMath math="r" /> 行）と書く。基底の列では、この行は単位ベクトルなので、<InlineMath math="A" /> の基底変数の列に対する成分は 0 である。もし <InlineMath math="A" /> の非基底の列に対する成分もすべて 0 ならば、<InlineMath math="\rho^{\top} A = 0" /> で、<InlineMath math="\rho \ne 0" /> なので、<InlineMath math="A" /> の行が一次従属になり、階数が <InlineMath math="m" /> であることに反する。したがって、<InlineMath math="A" /> の非基底の列 <InlineMath math="j" /> で、成分が 0 でないものがある。</p>
                <p className="mt-2">この <InlineMath math="j" /> を入れ、<InlineMath math="w_i" /> を出す。Theorem 2.2-1 により、新しい列の組は基底になる。<InlineMath math="x^{*}" /> の台は、新しい基底に含まれるので、<InlineMath math="x^{*}" /> はこの基底の基底実行可能解で、人工変数は 1 つ減る。これを繰り返せば、人工変数のない基底が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2段階単体法</h2>

            <p className="leading-relaxed">Theorem 2.4-1 を使って、2 段階に分けて LP を解きます。第 1 段階で、補助問題を解いて、出発点を見つけ、第 2 段階で、その出発点から、もとの問題の単体法を始めます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (2段階単体法)">
                <p>標準形の LP（<InlineMath math="b \ge 0" />）に対して、次の手順で解く方法を<b>2段階単体法</b>（two-phase simplex method）という。</p>
                <p>(1) 第 1 段階：補助問題を、<InlineMath math="B = (w_1, \ldots, w_m)" /> から、単体法で解く。最適値が正ならば、もとの LP は実行不可能であり、ここで停止する。</p>
                <p className="mt-2">(2) 基底に残った人工変数を、Theorem 2.4-1 (3) の方法で外し、もとの LP の基底実行可能解と、基底 <InlineMath math="B" /> を得る。</p>
                <p className="mt-2">(3) 第 2 段階：この基底 <InlineMath math="B" /> から、もとの目的関数 <InlineMath math="c^{\top} x" /> で、単体法を実行する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (2段階単体法の実行)">
                <p>Example 2.4-1 の問題の第 1 段階を、単体表で実行する。変数の順は <InlineMath math="x_1, x_2, x_3, x_4, w_1, w_2" /> で、最下行は縮小費用係数と、目的関数の値の符号を反転したものである。初期表は次のとおりである。</p>
                <BlockMath math="\begin{array}{cccccc|c} 1 & 1 & -1 & 0 & 1 & 0 & 2 \\ 1 & 3 & 0 & -1 & 0 & 1 & 3 \\ \hline -2 & -4 & 1 & 1 & 0 & 0 & -5 \end{array}" />
                <p>最も負の <InlineMath math="-4" /> の <InlineMath math="x_2" /> を入れる。比率は <InlineMath math="2/1" />、<InlineMath math="3/3 = 1" /> で、<InlineMath math="w_2" /> が出る。掃き出すと、次の表を得る。</p>
                <BlockMath math="\begin{array}{cccccc|c} 2/3 & 0 & -1 & 1/3 & 1 & -1/3 & 1 \\ 1/3 & 1 & 0 & -1/3 & 0 & 1/3 & 1 \\ \hline -2/3 & 0 & 1 & -1/3 & 0 & 4/3 & -1 \end{array}" />
                <p><InlineMath math="x_1" /> を入れる。比率は <InlineMath math="1/(2/3) = 3/2" />、<InlineMath math="1/(1/3) = 3" /> で、<InlineMath math="w_1" /> が出る。掃き出すと、次の表を得る。</p>
                <BlockMath math="\begin{array}{cccccc|c} 1 & 0 & -3/2 & 1/2 & 3/2 & -1/2 & 3/2 \\ 0 & 1 & 1/2 & -1/2 & -1/2 & 1/2 & 1/2 \\ \hline 0 & 0 & 0 & 0 & 1 & 1 & 0 \end{array}" />
                <p>縮小費用係数はすべて 0 以上で、最適値は 0 である。人工変数は基底にない。もとの問題の基底実行可能解 <InlineMath math="x = (3/2, 1/2, 0, 0)^{\top}" />、基底 <InlineMath math="B = (1, 2)" /> を得る。</p>
                <p className="mt-2">第 2 段階では、<InlineMath math="c = (2, 3, 0, 0)^{\top}" /> で、<InlineMath math="c_B = (2, 3)^{\top}" /> である。上の表から、<InlineMath math="A_B^{-1} A" /> の第 3、第 4 列は <InlineMath math="(-3/2, 1/2)^{\top}" />、<InlineMath math="(1/2, -1/2)^{\top}" /> なので、<InlineMath math="\bar{c}_3 = 0 - (2 \cdot (-3/2) + 3 \cdot (1/2)) = 3/2" />、<InlineMath math="\bar{c}_4 = 0 - (2 \cdot (1/2) + 3 \cdot (-1/2)) = 1/2" /> である。どちらも 0 以上なので、<InlineMath math="x = (3/2, 1/2, 0, 0)^{\top}" /> は最適で、最適値は <InlineMath math="9/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">大 M 法</h2>

            <p className="leading-relaxed">2 段階単体法では、第 1 段階と第 2 段階で、目的関数を取り替えます。大 M 法は、2 つの目的関数を、十分大きな数 <InlineMath math="M" /> で重みづけして、1 つの LP にまとめる方法です。人工変数が正であることに、大きな罰金を課すことで、最適解では人工変数が 0 になるように誘導します。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (大 M 法)">
                <p>標準形の LP（<InlineMath math="b \ge 0" />）と、正の数 <InlineMath math="M" /> に対して、次の LP を、<b>大 M 問題</b>という。</p>
                <BlockMath math="\begin{aligned} \text{minimize} \quad & c^{\top} x + M \, \mathbf{1}^{\top} w \\ \text{subject to} \quad & A x + w = b, \quad x \ge 0, \ w \ge 0 \end{aligned}" />
                <p>これを、<InlineMath math="B = (w_1, \ldots, w_m)" /> から単体法で解く方法を<b>大 M 法</b>（big-M method）という。</p>
            </ContentBox>

            <p className="leading-relaxed">十分大きな <InlineMath math="M" /> をとれば、大 M 問題の最適解は、人工変数が 0 で、もとの問題の最適解になります。これを証明するために、基底実行可能解が有限個であることを使います。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (大 M 問題の正当性)">
                <p>標準形の LP（<InlineMath math="b \ge 0" />、<InlineMath math="A" /> の階数は <InlineMath math="m" />）が最適解をもつとする。このとき、ある <InlineMath math="M_0" /> が存在し、<InlineMath math="M \ge M_0" /> ならば、大 M 問題は最適解をもち、その最適な基底実行可能解 <InlineMath math="(x^{*}, w^{*})" /> では <InlineMath math="w^{*} = 0" /> で、<InlineMath math="x^{*}" /> はもとの LP の最適解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>大 M 問題の制約の、基底実行可能解（有限個）全体を <InlineMath math="\mathcal{V}" /> とする。<InlineMath math="a = \displaystyle\min_{(x, w) \in \mathcal{V}} c^{\top} x" /> とし、<InlineMath math="w \ne 0" /> となるものの <InlineMath math="\mathbf{1}^{\top} w" /> の最小値を <InlineMath math="\sigma > 0" /> とする。Theorem 2.4-1 (3) により、<InlineMath math="w = 0" /> となる基底実行可能解が存在するので、その <InlineMath math="c^{\top} x" /> の最大値を <InlineMath math="\beta" /> とする。</p>
                <p className="mt-2">まず、有界性を示す。大 M 問題が非有界ならば、Theorem 2.3-2 の証明で現れる方向 <InlineMath math="d = (d_x, d_w) \ge 0" />（<InlineMath math="A d_x + d_w = 0" />、<InlineMath math="c^{\top} d_x + M \mathbf{1}^{\top} d_w < 0" />）が存在する。このような <InlineMath math="d" /> は、基底と入る変数の選び方だけで決まるので、有限個の候補のなかから選ばれる。<InlineMath math="d_w = 0" /> ならば、<InlineMath math="A d_x = 0" />、<InlineMath math="d_x \ge 0" />、<InlineMath math="c^{\top} d_x < 0" /> で、もとの LP が非有界になり、仮定に反する。<InlineMath math="d_w \ne 0" /> ならば、<InlineMath math="\mathbf{1}^{\top} d_w > 0" /> なので、<InlineMath math="M \ge -c^{\top} d_x / \mathbf{1}^{\top} d_w" /> のとき、<InlineMath math="c^{\top} d_x + M \mathbf{1}^{\top} d_w \ge 0" /> となる。候補は有限個なので、ある <InlineMath math="M_1" /> 以上の <InlineMath math="M" /> では、非有界にならない。</p>
                <p className="mt-2"><InlineMath math="M \ge M_1" /> とする。Theorem 2.3-2 により、最適な基底実行可能解がある。<InlineMath math="M_0 = \max \{ M_1, (\beta - a) / \sigma \}" /> とし、<InlineMath math="M > M_0" /> とする。<InlineMath math="w \ne 0" /> の基底実行可能解の目的関数の値は、<InlineMath math="a + M \sigma > \beta" /> 以上で、<InlineMath math="w = 0" /> の基底実行可能解の値は、<InlineMath math="\beta" /> 以下なので、最適な基底実行可能解は、<InlineMath math="w^{*} = 0" /> である（<InlineMath math="M = M_0" /> の場合も、同様に示せる）。</p>
                <p className="mt-2">もとの LP の任意の実行可能解 <InlineMath math="x" /> に対して、<InlineMath math="(x, 0)" /> は大 M 問題の実行可能解で、値は <InlineMath math="c^{\top} x" /> である。最適値は <InlineMath math="c^{\top} x^{*}" /> 以下なので、<InlineMath math="c^{\top} x^{*} \le c^{\top} x" /> で、<InlineMath math="x^{*}" /> は最適解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">大 M 法の実行を、Example 2.4-2 と同じ問題で確かめます。</p>

            <ContentBox type="example" title="Example 2.4-3 (大 M 法)">
                <p>Example 2.4-1 の問題の大 M 問題で、<InlineMath math="M = 10" /> とする。<InlineMath math="B = (w_1, w_2)" /> での縮小費用係数は <InlineMath math="\bar{c}_j = c_j - M (\text{第 } j \text{ 列の和})" /> で、<InlineMath math="\bar{c}_1 = 2 - 20 = -18" />、<InlineMath math="\bar{c}_2 = 3 - 40 = -37" />、<InlineMath math="\bar{c}_3 = \bar{c}_4 = 10" /> である。最も負の <InlineMath math="x_2" /> を入れ、比率が最小の <InlineMath math="w_2" /> を出す。</p>
                <p className="mt-2">次に <InlineMath math="B = (w_1, x_2)" /> で、<InlineMath math="\bar{c}_1 = 1 - 2M/3 = -17/3" />、<InlineMath math="\bar{c}_4 = 1 - M/3 = -7/3" /> なので、<InlineMath math="x_1" /> を入れる。比率は <InlineMath math="3/2" />、<InlineMath math="3" /> で、<InlineMath math="w_1" /> が出る。第 1 段階と同じ基底の列をたどり、<InlineMath math="B = (1, 2)" /> で、<InlineMath math="\bar{c}_3 = 3/2" />、<InlineMath math="\bar{c}_4 = 1/2" />、<InlineMath math="\bar{c}_{w_1} = M - 3/2" />、<InlineMath math="\bar{c}_{w_2} = M - 1/2" /> となり、すべて 0 以上なので停止する。<InlineMath math="x = (3/2, 1/2, 0, 0)^{\top}" />、最適値 <InlineMath math="9/2" /> は、Example 2.4-2 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">どちらの方法も、人工変数を使って出発点を作る点では同じです。使い分けについて、補足します。</p>

            <ContentBox type="remark" title="2段階単体法と大 M 法の使い分け">
                <p>大 M 法は、1 回の単体法で済むという簡潔さがありますが、実際の計算では、<InlineMath math="M" /> の値の決め方が問題になります。<InlineMath math="M" /> が小さすぎると、人工変数が正のまま最適とされる可能性があり、大きすぎると、丸め誤差で、数値計算が不安定になります。そのため、計算機による実装では、<InlineMath math="M" /> の選び方に悩まない 2 段階単体法のほうが、よく使われます。</p>
                <p className="mt-2">なお、もとの LP が実行不可能なときは、2 段階単体法では第 1 段階の最適値が正になることで判定できます。大 M 法では、最適解で人工変数が正のまま残ることで判定できます。</p>
            </ContentBox>

            <p className="leading-relaxed">これで、任意の標準形の LP を、単体法で解くための準備が整いました。最後の節では、単体法の計算量、すなわち、反復の回数がどれだけかかるかを調べます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>人工変数を加えた補助問題は、<InlineMath math="x = 0" />、<InlineMath math="w = b" /> を基底実行可能解にもつ。</li>
                    <li>補助問題の最適値が 0 であることと、もとの LP が実行可能であることは同値で、最適値が 0 ならば、もとの LP の基底実行可能解が得られる。</li>
                    <li>2 段階単体法は、補助問題で出発点を求めてから、もとの問題を解く。</li>
                    <li>大 M 法は、人工変数に大きな罰金 <InlineMath math="M" /> を課して、1 回の単体法で解く。十分大きな <InlineMath math="M" /> で、正しい最適解が得られる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
