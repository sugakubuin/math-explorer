import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalSolutionByContinuedFractions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §9.1 では、正の解が一つあれば無限に解が得られることを見ました。しかし、そもそも正の解が存在するのか、どうすれば見つかるのかは未解決です。本節では Chapter 8 の連分数を使ってこの二つの問題を解決します。正の解は必ず存在し、それは <InlineMath math="\sqrt{d}" /> の近似分数の中に現れます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="\sqrt{d}" /> の連分数展開とノルム</h2>

            <p>
                <InlineMath math="x^2 - dy^2 = 1" /> を <InlineMath math="y^2" /> で割ると <InlineMath math="(x/y)^2 - d = 1/y^2" /> となるので、解の比 <InlineMath math="x/y" /> は <InlineMath math="\sqrt{d}" /> のとても良い近似です。そこで <InlineMath math="\sqrt{d}" /> の近似分数を調べます。展開には、Theorem 8.4-2 の証明で使った整数の漸化式が便利です。
            </p>

            <ContentBox type="definition" title={<span>Definition 9.2-1 (<InlineMath math="\sqrt{d}" /> の展開の漸化式)</span>}>
                <p>平方数でない正の整数 <InlineMath math="d" /> に対し、整数 <InlineMath math="P_k" />、<InlineMath math="Q_k" /> と部分商 <InlineMath math="a_k" /> を</p>
                <BlockMath math="\begin{aligned} P_0 &= 0, \quad Q_0 = 1, \quad a_k = \left\lfloor \frac{P_k + \sqrt{d}}{Q_k} \right\rfloor, \\ P_{k+1} &= a_k Q_k - P_k, \quad Q_{k+1} = \frac{d - P_{k+1}^2}{Q_k} \end{aligned}" />
                <p className="mt-2">で定める。これを<b><InlineMath math="\sqrt{d}" /> の展開の漸化式</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 9.2-1 (<InlineMath math="d = 7" /> の場合)</span>}>
                <p><InlineMath math="2 < \sqrt{7} < 3" /> に注意して漸化式を計算すると、次の表を得る（Example 8.4-5 と同じ計算である）。</p>
                <BlockMath math="\begin{array}{c|cccccc} k & 0 & 1 & 2 & 3 & 4 & 5 \\ \hline P_k & 0 & 2 & 1 & 1 & 2 & 2 \\ Q_k & 1 & 3 & 2 & 3 & 1 & 3 \\ a_k & 2 & 1 & 1 & 1 & 4 & 1 \end{array}" />
                <p className="mt-2"><InlineMath math="(P_5, Q_5) = (P_1, Q_1)" /> なので以後くり返し、<InlineMath math="\sqrt{7} = [2; \overline{1, 1, 1, 4}]" /> である。</p>

            </ContentBox>

            <p>
                この漸化式の <InlineMath math="Q_k" /> は、近似分数のノルムと直接結びついています。
            </p>

            <ContentBox type="proposition" title="Proposition 9.2-1 (近似分数のノルム)">
                <p>Definition 9.2-1 の <InlineMath math="P_k" />、<InlineMath math="Q_k" /> は整数で <InlineMath math="Q_k \neq 0" /> であり、<InlineMath math="\sqrt{d}" /> の完全商は <InlineMath math="x_k = (P_k + \sqrt{d})/Q_k" /> である。さらに、<InlineMath math="\sqrt{d}" /> の近似分数を <InlineMath math="p_k/q_k" /> とすると、すべての <InlineMath math="k \geq 1" /> について</p>
                <BlockMath math="p_{k-1}^2 - d q_{k-1}^2 = (-1)^k Q_k" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P_0 = 0" />、<InlineMath math="Q_0 = 1" /> は <InlineMath math="Q_0 \mid d - P_0^2" /> をみたすので、Theorem 8.4-2 の証明の第2段と同じ帰納法により、<InlineMath math="P_k" />、<InlineMath math="Q_k" /> は整数で <InlineMath math="Q_k \neq 0" />、<InlineMath math="x_k = (P_k + \sqrt{d})/Q_k" /> である。</p>
                <p className="mt-2"><InlineMath math="k \geq 1" /> とする。Proposition 8.2-1 と Theorem 8.1-2 より <InlineMath math="\sqrt{d} = (x_k p_{k-1} + p_{k-2})/(x_k q_{k-1} + q_{k-2})" /> である。<InlineMath math="x_k = (P_k + \sqrt{d})/Q_k" /> を代入して分母を払うと</p>
                <BlockMath math="\begin{aligned} \sqrt{d}\left((P_k + \sqrt{d}) q_{k-1} + Q_k q_{k-2}\right) &= (P_k + \sqrt{d}) p_{k-1} \\ &\quad + Q_k p_{k-2} \end{aligned}" />
                <p className="mt-2">であり、左辺は <InlineMath math="d q_{k-1} + (P_k q_{k-1} + Q_k q_{k-2})\sqrt{d}" /> である。両辺の有理部分と <InlineMath math="\sqrt{d}" /> の係数を比べると（Lemma 8.4-1 (3)）</p>
                <BlockMath math="\begin{aligned} d q_{k-1} &= P_k p_{k-1} + Q_k p_{k-2}, \\ p_{k-1} &= P_k q_{k-1} + Q_k q_{k-2} \end{aligned}" />
                <p className="mt-2">を得る。第2式に <InlineMath math="p_{k-1}" />、第1式に <InlineMath math="q_{k-1}" /> を掛けて引くと</p>
                <BlockMath math="\begin{aligned} p_{k-1}^2 - d q_{k-1}^2 &= Q_k (p_{k-1} q_{k-2} - p_{k-2} q_{k-1}) \\ &= Q_k \cdot (-1)^{k-2} = (-1)^k Q_k \end{aligned}" />
                <p className="mt-2">である。ここで Theorem 8.1-3 を <InlineMath math="k - 1" /> について使った。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\sqrt{7}" /> の表で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 9.2-2 (<InlineMath math="\sqrt{7}" /> の近似分数のノルム)</span>}>
                <p><InlineMath math="\sqrt{7} = [2; 1, 1, 1, 4, \ldots]" /> の近似分数は <InlineMath math="2/1, 3/1, 5/2, 8/3" /> である。ノルムを計算すると</p>
                <BlockMath math="\begin{aligned} 2^2 - 7 \cdot 1^2 &= -3 = (-1)^1 Q_1, & 3^2 - 7 \cdot 1^2 &= 2 = (-1)^2 Q_2, \\ 5^2 - 7 \cdot 2^2 &= -3 = (-1)^3 Q_3, & 8^2 - 7 \cdot 3^2 &= 1 = (-1)^4 Q_4 \end{aligned}" />
                <p className="mt-2">であり、Proposition 9.2-1 のとおりである。特に <InlineMath math="Q_4 = 1" /> から <InlineMath math="(8, 3)" /> がペル方程式 <InlineMath math="x^2 - 7y^2 = 1" /> の正の解になる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本解の存在と構成</h2>

            <p>
                まず、正の解がいつでも存在することを証明します。証明では連分数の代わりに Corollary 8.3-1 を使い、ノルムが同じ値になる数を二つ選んで割り算します。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (解の存在)">
                <p>平方数でない正の整数 <InlineMath math="d" /> について、ペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> は正の解をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>第1段：ノルムの小さい元が無限にあること。</b><InlineMath math="\sqrt{d}" /> は無理数（Lemma 8.4-1）なので、Corollary 8.3-1 より <InlineMath math="|\sqrt{d} - p/q| < 1/q^2" /> をみたす既約分数 <InlineMath math="p/q" />（<InlineMath math="q \geq 1" />）が無限に存在する。<InlineMath math="\sqrt{d} > 1" /> なので <InlineMath math="p/q > \sqrt{d} - 1 > 0" />、すなわち <InlineMath math="p \geq 1" /> である。このとき <InlineMath math="|p - q\sqrt{d}| < 1/q" /> であり</p>
                <BlockMath math="|p + q\sqrt{d}| \leq |p - q\sqrt{d}| + 2q\sqrt{d} < \frac{1}{q} + 2q\sqrt{d}" />
                <p className="mt-2">なので</p>
                <BlockMath math="\begin{aligned} |p^2 - dq^2| &= |p - q\sqrt{d}| \cdot |p + q\sqrt{d}| \\ &< \frac{1}{q}\left(\frac{1}{q} + 2q\sqrt{d}\right) = \frac{1}{q^2} + 2\sqrt{d} \\ &\leq 1 + 2\sqrt{d} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="p^2 - dq^2" /> は <InlineMath math="0" /> でない整数（<InlineMath math="\sqrt{d}" /> が無理数だから）で、その絶対値は <InlineMath math="1 + 2\sqrt{d}" /> 未満なので、とりうる値は有限個である。よって、ある <InlineMath math="0" /> でない整数 <InlineMath math="N" /> について <InlineMath math="p^2 - dq^2 = N" /> となる組 <InlineMath math="(p, q)" /> が無限に存在する。</p>
                <p className="mt-2"><b>第2段：合同な2組の商。</b>これら無限個の組を、<InlineMath math="p" /> と <InlineMath math="q" /> を <InlineMath math="|N|" /> で割った余りの組（<InlineMath math="N^2" /> 通り）で分類すると、鳩の巣原理により、異なる2組 <InlineMath math="(p_1, q_1) \neq (p_2, q_2)" /> で <InlineMath math="p_1 \equiv p_2" />、<InlineMath math="q_1 \equiv q_2 \pmod{|N|}" /> をみたすものがある。<InlineMath math="\alpha_i = p_i + q_i\sqrt{d}" /> とおくと <InlineMath math="N(\alpha_i) = N" /> であり</p>
                <BlockMath math="\alpha_1 \alpha_2' = (p_1 p_2 - d q_1 q_2) + (q_1 p_2 - p_1 q_2)\sqrt{d}" />
                <p className="mt-2">である。<InlineMath math="|N|" /> を法として <InlineMath math="p_1 p_2 - d q_1 q_2 \equiv p_1^2 - d q_1^2 = N \equiv 0" />、<InlineMath math="q_1 p_2 - p_1 q_2 \equiv q_1 p_1 - p_1 q_1 = 0" /> なので、<InlineMath math="\gamma = \alpha_1 \alpha_2' / N = x + y\sqrt{d}" /> の <InlineMath math="x, y" /> は整数である。Proposition 9.1-2 と <InlineMath math="N(\alpha_2') = N(\alpha_2)" /> より</p>
                <BlockMath math="N(\gamma) = \frac{N(\alpha_1) N(\alpha_2')}{N^2} = \frac{N \cdot N}{N^2} = 1" />
                <p className="mt-2">である。</p>
                <p className="mt-2"><b>第3段：解が自明でないこと。</b><InlineMath math="y = 0" /> なら <InlineMath math="x = \pm 1" /> なので <InlineMath math="\alpha_1 \alpha_2' = \pm N = \pm \alpha_2 \alpha_2'" />、すなわち <InlineMath math="\alpha_1 = \pm \alpha_2" /> である。<InlineMath math="\alpha_1, \alpha_2 > 0" /> より <InlineMath math="\alpha_1 = \alpha_2" /> となり、表示の一意性から <InlineMath math="(p_1, q_1) = (p_2, q_2)" /> となって矛盾する。よって <InlineMath math="y \neq 0" /> であり、<InlineMath math="x^2 = 1 + dy^2 > 1" /> より <InlineMath math="x \neq 0" /> である。したがって <InlineMath math="(|x|, |y|)" /> は正の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                存在がわかったので、次は解の見つけ方です。正の解の比は必ず <InlineMath math="\sqrt{d}" /> の近似分数になります。
            </p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (解は近似分数から得られる)">
                <p><InlineMath math="(x, y)" /> が <InlineMath math="x^2 - dy^2 = 1" /> または <InlineMath math="x^2 - dy^2 = -1" /> の正の解ならば、<InlineMath math="x/y" /> は <InlineMath math="\sqrt{d}" /> の近似分数であり、ある <InlineMath math="k" /> について <InlineMath math="x = p_k" />、<InlineMath math="y = q_k" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^2 - dy^2 = \pm 1" /> より <InlineMath math="x" /> と <InlineMath math="y" /> の公約数は <InlineMath math="1" /> を割り切るので、<InlineMath math="x/y" /> は既約分数である。<InlineMath math="d \geq 2" />、<InlineMath math="y \geq 1" /> より <InlineMath math="x^2 = dy^2 \pm 1 \geq 2y^2 - 1 \geq y^2" /> なので <InlineMath math="x \geq y" /> である。よって</p>
                <BlockMath math="x + y\sqrt{d} \geq y + y\sqrt{d} = y(1 + \sqrt{d}) > 2y" />
                <p className="mt-2">であり</p>
                <BlockMath math="\left| \sqrt{d} - \frac{x}{y} \right| = \frac{|x^2 - dy^2|}{y(x + y\sqrt{d})} = \frac{1}{y(x + y\sqrt{d})} < \frac{1}{2y^2}" />
                <p className="mt-2">である。ルジャンドルの判定法（Theorem 8.3-4）より <InlineMath math="x/y" /> は <InlineMath math="\sqrt{d}" /> の近似分数であり、どちらも既約分数で分母が正なので、ある <InlineMath math="k" /> について <InlineMath math="x = p_k" />、<InlineMath math="y = q_k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                正の解の中で最も小さいものに名前をつけます。§9.3 で、すべての解がこの解から作られることを示します。
            </p>

            <ContentBox type="definition" title="Definition 9.2-2 (基本解)">
                <p>ペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> の正の解のうち、<InlineMath math="y" /> が最小のものを<b>基本解（fundamental solution）</b>という。正の解では <InlineMath math="x = \sqrt{dy^2 + 1}" /> は <InlineMath math="y" /> について増加するので、<InlineMath math="x" /> が最小のもの、<InlineMath math="x + y\sqrt{d}" /> が最小のものと言っても同じである。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 9.2-3 (基本解の例)">
                <p><InlineMath math="y = 1, 2, 3, \ldots" /> の順に <InlineMath math="dy^2 + 1" /> が平方数になるかを調べる。</p>
                <p className="mt-2">(1) <InlineMath math="d = 2" />：<InlineMath math="y = 1" /> で <InlineMath math="3" />、<InlineMath math="y = 2" /> で <InlineMath math="9 = 3^2" /> なので、基本解は <InlineMath math="(3, 2)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="d = 3" />：<InlineMath math="y = 1" /> で <InlineMath math="4 = 2^2" /> なので、基本解は <InlineMath math="(2, 1)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="d = 7" />：<InlineMath math="y = 1, 2, 3" /> で <InlineMath math="8, 29, 64 = 8^2" /> なので、基本解は <InlineMath math="(8, 3)" /> である。これは Example 9.2-2 で近似分数から得た解と一致する。</p>

            </ContentBox>

            <p>
                Theorem 9.2-1 と Theorem 9.2-2 を合わせると、基本解を求める確実な手順が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (基本解の求め方)">
                <p><InlineMath math="\sqrt{d}" /> の近似分数 <InlineMath math="p_k/q_k" /> を <InlineMath math="k = 0, 1, 2, \ldots" /> の順に調べ、最初に <InlineMath math="p_k^2 - dq_k^2 = 1" /> となるものをとると、<InlineMath math="(p_k, q_k)" /> が基本解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.2-1 より正の解が存在するので、基本解 <InlineMath math="(x_1, y_1)" /> が存在する。Theorem 9.2-2 より、ある <InlineMath math="m" /> について <InlineMath math="(x_1, y_1) = (p_m, q_m)" /> である。</p>
                <p className="mt-2"><InlineMath math="d \geq 2" /> より <InlineMath math="a_0 = \lfloor \sqrt{d} \rfloor \geq 1" /> なので、<InlineMath math="p_0 = a_0 \geq 1" />、<InlineMath math="p_1 = a_1 a_0 + 1 > p_0" /> であり、<InlineMath math="k \geq 2" /> では <InlineMath math="p_k \geq p_{k-1} + p_{k-2} > p_{k-1}" /> である。よって <InlineMath math="p_k" /> は <InlineMath math="k" /> について狭義単調増加である。もし <InlineMath math="k < m" /> で <InlineMath math="p_k^2 - dq_k^2 = 1" /> なら、<InlineMath math="(p_k, q_k)" /> は正の解で <InlineMath math="p_k < p_m = x_1" /> となり、基本解の <InlineMath math="x" /> が最小であることに反する。したがって <InlineMath math="k = m" /> が、ノルムが <InlineMath math="1" /> となる最初の番号である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="d = 13" /> では、基本解が少し大きくなります。
            </p>

            <ContentBox type="example" title={<span>Example 9.2-4 (<InlineMath math="d = 13" /> の基本解)</span>}>
                <p><InlineMath math="\sqrt{13} = 3.605\ldots" /> に Definition 9.2-1 の漸化式を適用すると</p>
                <BlockMath math="\begin{array}{c|cccccc} k & 0 & 1 & 2 & 3 & 4 & 5 \\ \hline P_k & 0 & 3 & 1 & 2 & 1 & 3 \\ Q_k & 1 & 4 & 3 & 3 & 4 & 1 \\ a_k & 3 & 1 & 1 & 1 & 1 & 6 \end{array}" />
                <p className="mt-2">となり、<InlineMath math="(P_6, Q_6) = (3, 4) = (P_1, Q_1)" /> なので <InlineMath math="\sqrt{13} = [3; \overline{1, 1, 1, 1, 6}]" /> である。近似分数とノルムを順に計算すると次のようになる。</p>
                <BlockMath math="\begin{array}{c|cccccccccc} k & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 \\ \hline p_k & 3 & 4 & 7 & 11 & 18 & 119 & 137 & 256 & 393 & 649 \\ q_k & 1 & 1 & 2 & 3 & 5 & 33 & 38 & 71 & 109 & 180 \\ p_k^2 - 13q_k^2 & -4 & 3 & -3 & 4 & -1 & 4 & -3 & 3 & -4 & 1 \end{array}" />
                <p className="mt-2">最初にノルムが <InlineMath math="1" /> になるのは <InlineMath math="k = 9" /> なので、Corollary 9.2-1 より基本解は <InlineMath math="(649, 180)" /> である。実際 <InlineMath math="649^2 = 421201" />、<InlineMath math="13 \times 180^2 = 421200" /> である。途中の <InlineMath math="k = 4" /> では <InlineMath math="18^2 - 13 \times 5^2 = -1" /> となっている。</p>

            </ContentBox>

            <p>
                <InlineMath math="d = 7" /> では第3近似分数、<InlineMath math="d = 13" /> では第9近似分数が基本解でした。どこで基本解が現れるかは、周期の長さで決まります。
            </p>

            <ContentBox type="remark" title="周期の長さと基本解の大きさ">
                <p>Proposition 9.2-1 より、ノルムが <InlineMath math="\pm 1" /> になるのは <InlineMath math="Q_k = 1" /> となる番号、すなわち周期の区切り目です。このことから、<InlineMath math="\sqrt{d}" /> の連分数の周期の長さを <InlineMath math="l" /> とすると、<InlineMath math="l" /> が偶数なら <InlineMath math="p_{l-1}/q_{l-1}" />、<InlineMath math="l" /> が奇数なら <InlineMath math="p_{2l-1}/q_{2l-1}" /> が基本解を与えることが知られています。<InlineMath math="d = 7" /> は <InlineMath math="l = 4" /> で <InlineMath math="p_3/q_3 = 8/3" />、<InlineMath math="d = 13" /> は <InlineMath math="l = 5" /> で <InlineMath math="p_9/q_9 = 649/180" /> です。周期が長いと基本解は非常に大きくなることがあり、<InlineMath math="d = 61" /> の基本解は</p>
                <BlockMath math="(x, y) = (1766319049, \ 226153980)" />
                <p className="mt-2">です（<InlineMath math="\sqrt{61}" /> の周期は <InlineMath math="11" /> です）。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「連分数による基本解の構成」を学びました。大切な点を次に整理します。続く §9.3 では「解全体の構造」に進みます。
            </p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sqrt{d}" /> の展開は <InlineMath math="P_{k+1} = a_k Q_k - P_k" />、<InlineMath math="Q_{k+1} = (d - P_{k+1}^2)/Q_k" /> の整数の漸化式で計算でき、近似分数は <InlineMath math="p_{k-1}^2 - dq_{k-1}^2 = (-1)^k Q_k" /> をみたす（Proposition 9.2-1）。</li>
                    <li>ペル方程式は必ず正の解をもつ（Theorem 9.2-1）。</li>
                    <li><InlineMath math="x^2 - dy^2 = \pm 1" /> の正の解 <InlineMath math="(x, y)" /> について、<InlineMath math="x/y" /> は <InlineMath math="\sqrt{d}" /> の近似分数である（Theorem 9.2-2）。</li>
                    <li><InlineMath math="y" /> が最小の正の解を基本解といい、近似分数を順に調べて最初にノルムが <InlineMath math="1" /> となるものとして求まる（Corollary 9.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
