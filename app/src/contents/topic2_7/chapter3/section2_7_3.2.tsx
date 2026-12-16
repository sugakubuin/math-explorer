import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalTheoremOfArithmetic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §3.1 で、素数が整数の「部品」であることを見ました。本節では、<InlineMath math="2" /> 以上のすべての整数が素数の積に分解でき、しかもその分解が順序を除いてただ一通りであることを証明します。この算術の基本定理によって、整数の約数や最大公約数を素因数の指数で記述できるようになります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素因数分解の存在</h2>

            <p>
                まず、素数の積で表すことに名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (素因数分解)">
                <p><InlineMath math="2" /> 以上の整数 <InlineMath math="n" /> を素数の積 <InlineMath math="n = p_1 p_2 \cdots p_r" /> で表すことを、<InlineMath math="n" /> の<b>素因数分解（prime factorization）</b>という（<InlineMath math="n" /> が素数なら <InlineMath math="r = 1" /> とする）。同じ素数をまとめて</p>
                <BlockMath math="n = p_1^{e_1} p_2^{e_2} \cdots p_k^{e_k} \quad (p_1 < p_2 < \cdots < p_k \text{ は素数}, \ e_i \geq 1)" />
                <p className="mt-2">と書いたものを<b>標準形</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (素因数分解の計算)">
                <p>(1) <InlineMath math="360" /> を小さい素数で順に割ると、<InlineMath math="360 = 2 \times 180 = 2^2 \times 90 = 2^3 \times 45 = 2^3 \times 3 \times 15 = 2^3 \times 3^2 \times 5" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="1001" /> は <InlineMath math="2, 3, 5" /> で割り切れず、<InlineMath math="7" /> で割ると <InlineMath math="1001 = 7 \times 143 = 7 \times 11 \times 13" /> である。</p>

            </ContentBox>

            <p>
                例の計算では「小さい素数で割る」ことをくり返しました。この手順がいつでもうまくいくことが、次の定理の内容です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (素因数分解の存在)">
                <p><InlineMath math="2" /> 以上の整数はすべて素数の積で表せる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>強い数学的帰納法で示す。<InlineMath math="n \geq 2" /> とし、<InlineMath math="2 \leq m < n" /> のすべての整数 <InlineMath math="m" /> が素数の積で表せると仮定する。</p>
                <p className="mt-2"><InlineMath math="n" /> が素数なら、<InlineMath math="n" /> 自身が一つの素数の積である。</p>
                <p className="mt-2"><InlineMath math="n" /> が合成数なら、<InlineMath math="n = ab" />、<InlineMath math="1 < a < n" /> と書け、<InlineMath math="1 < b < n" /> でもある。帰納法の仮定より <InlineMath math="a" /> と <InlineMath math="b" /> はそれぞれ素数の積で表せるので、それらを並べると <InlineMath math="n = ab" /> も素数の積で表せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素因数分解の一意性</h2>

            <p>
                <InlineMath math="360" /> を <InlineMath math="2 \times 180" /> と分けても <InlineMath math="3 \times 120" /> と分けても、最終的に得られる素数の組は同じでしょうか。経験的には当たり前に思えますが、これは証明を要する定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (算術の基本定理)">
                <p><InlineMath math="2" /> 以上の整数の素因数分解は、因数の順序を除いてただ一通りである。すなわち、素数の積として</p>
                <BlockMath math="p_1 p_2 \cdots p_r = q_1 q_2 \cdots q_s \quad (p_1 \leq \cdots \leq p_r, \ q_1 \leq \cdots \leq q_s)" />
                <p className="mt-2">と2通りに表されたならば、<InlineMath math="r = s" /> かつすべての <InlineMath math="i" /> について <InlineMath math="p_i = q_i" /> である。この定理を<b>算術の基本定理（fundamental theorem of arithmetic）</b>または<b>素因数分解の一意性</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> についての帰納法で示す。</p>
                <p className="mt-2"><InlineMath math="p_1 \mid q_1 q_2 \cdots q_s" /> なので、Corollary 3.1-1 よりある <InlineMath math="j" /> で <InlineMath math="p_1 \mid q_j" /> である。<InlineMath math="q_j" /> は素数で正の約数は <InlineMath math="1" /> と <InlineMath math="q_j" /> だけであり、<InlineMath math="p_1 \geq 2" /> なので <InlineMath math="p_1 = q_j" /> である。したがって <InlineMath math="p_1 \geq q_1" /> である。同じ議論を <InlineMath math="q_1" /> について行うと <InlineMath math="q_1 \geq p_1" /> なので、<InlineMath math="p_1 = q_1" /> である。</p>
                <p className="mt-2"><InlineMath math="r = 1" /> のとき、両辺を <InlineMath math="p_1 = q_1" /> で割ると <InlineMath math="1 = q_2 \cdots q_s" /> となる。素数は <InlineMath math="2" /> 以上なので右辺に因数が残っていてはならず、<InlineMath math="s = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="r \geq 2" /> のとき、両辺を <InlineMath math="p_1 = q_1" /> で割ると <InlineMath math="p_2 \cdots p_r = q_2 \cdots q_s" /> である。左辺は <InlineMath math="2" /> 以上なので <InlineMath math="s \geq 2" /> であり、これは <InlineMath math="r - 1" /> 個の素数の積の2通りの表示である。帰納法の仮定より <InlineMath math="r - 1 = s - 1" /> かつ <InlineMath math="p_i = q_i" />（<InlineMath math="i = 2, \ldots, r" />）であり、主張が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一意性の証明で本質的だったのは、素数が積を割り切る性質（Theorem 3.1-1）でした。この性質がない世界では、一意性が成り立たないことがあります。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (一意性が崩れる世界)">
                <p><InlineMath math="4" /> で割って <InlineMath math="1" /> 余る正の整数の集合 <InlineMath math="H = \{1, 5, 9, 13, 17, 21, \ldots, 49, \ldots\}" /> を考える。<InlineMath math="(4a + 1)(4b + 1) = 4(4ab + a + b) + 1" /> なので、<InlineMath math="H" /> は掛け算で閉じている。<InlineMath math="H" /> の中だけで考えて、<InlineMath math="1" /> と自分以外の <InlineMath math="H" /> の元の積に分解できない元を「<InlineMath math="H" /> の素数」と呼ぶと、<InlineMath math="9, 21, 49" /> はいずれも <InlineMath math="H" /> の素数である。例えば <InlineMath math="9 = 3 \times 3" /> だが <InlineMath math="3 \notin H" /> である。ところが</p>
                <BlockMath math="441 = 9 \times 49 = 21 \times 21" />
                <p className="mt-2">であり、<InlineMath math="441" /> は <InlineMath math="H" /> の素数の積として2通りに表される。<InlineMath math="H" /> の素数 <InlineMath math="21" /> は <InlineMath math="9 \times 49" /> を割り切るが、<InlineMath math="9" /> も <InlineMath math="49" /> も割り切らない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素因数分解と約数・最大公約数</h2>

            <p>
                素因数分解が一意なので、整数の約数を素因数の指数で完全に記述できます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (約数の形と個数)">
                <p><InlineMath math="n = p_1^{e_1} \cdots p_k^{e_k}" /> を標準形とする。<InlineMath math="n" /> の正の約数は</p>
                <BlockMath math="p_1^{f_1} \cdots p_k^{f_k} \quad (0 \leq f_i \leq e_i)" />
                <p className="mt-2">の形のものに限り、その個数は <InlineMath math="(e_1 + 1)(e_2 + 1) \cdots (e_k + 1)" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>上の形の数が <InlineMath math="n" /> を割り切ることは、<InlineMath math="n = p_1^{f_1} \cdots p_k^{f_k} \cdot p_1^{e_1 - f_1} \cdots p_k^{e_k - f_k}" /> から明らかである。</p>
                <p className="mt-2">逆に <InlineMath math="c" /> を <InlineMath math="n" /> の正の約数とし、<InlineMath math="n = cm" /> とする。<InlineMath math="c = 1" /> なら <InlineMath math="f_i = 0" /> とすればよい。<InlineMath math="c \geq 2" /> のとき、<InlineMath math="c" /> の素因数 <InlineMath math="q" /> は <InlineMath math="n" /> を割り切り、<InlineMath math="n" /> は素数 <InlineMath math="p_1, \ldots, p_k" /> を（重複を許して）掛けたものなので、Corollary 3.1-1 よりある <InlineMath math="p_i" /> について <InlineMath math="q \mid p_i" /> である。<InlineMath math="p_i" /> は素数で <InlineMath math="q \geq 2" /> なので <InlineMath math="q = p_i" /> である。したがって <InlineMath math="c = p_1^{f_1} \cdots p_k^{f_k}" />（<InlineMath math="f_i \geq 0" />）と書け、同様に <InlineMath math="m = p_1^{g_1} \cdots p_k^{g_k}" /> と書ける。<InlineMath math="n = cm" /> の両辺の素因数分解を比べると、算術の基本定理（Theorem 3.2-2）より <InlineMath math="f_i + g_i = e_i" /> であり、<InlineMath math="g_i \geq 0" /> から <InlineMath math="f_i \leq e_i" /> である。</p>
                <p className="mt-2">最後に、指数の組 <InlineMath math="(f_1, \ldots, f_k)" /> が異なれば、一意性より異なる約数を与える。各 <InlineMath math="f_i" /> の選び方は <InlineMath math="e_i + 1" /> 通りなので、約数の個数は <InlineMath math="(e_1 + 1) \cdots (e_k + 1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、約数を書き出さなくても個数がわかります。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (約数の列挙と個数)">
                <p>(1) <InlineMath math="12 = 2^2 \times 3" /> の正の約数は <InlineMath math="2^{f_1} 3^{f_2}" />（<InlineMath math="0 \leq f_1 \leq 2" />、<InlineMath math="0 \leq f_2 \leq 1" />）の形で、<InlineMath math="1, 2, 4, 3, 6, 12" /> の <InlineMath math="(2 + 1)(1 + 1) = 6" /> 個である。</p>
                <p className="mt-2">(2) <InlineMath math="360 = 2^3 \times 3^2 \times 5" /> の正の約数の個数は <InlineMath math="(3 + 1)(2 + 1)(1 + 1) = 24" /> である。</p>

            </ContentBox>

            <p>
                二つの整数の約数をそれぞれ素因数の指数で記述すれば、公約数や公倍数も指数で記述できます。<InlineMath math="a" /> と <InlineMath math="b" /> の素因数をまとめて <InlineMath math="p_1, \ldots, p_k" /> とし、現れない素数の指数は <InlineMath math="0" /> とします。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (素因数分解による最大公約数と最小公倍数)">
                <p>正の整数 <InlineMath math="a = p_1^{e_1} \cdots p_k^{e_k}" />、<InlineMath math="b = p_1^{f_1} \cdots p_k^{f_k}" />（<InlineMath math="e_i, f_i \geq 0" />）について</p>
                <BlockMath math="\begin{aligned} \gcd(a, b) &= \prod_{i=1}^{k} p_i^{\min(e_i, f_i)}, \\ \mathrm{lcm}(a, b) &= \prod_{i=1}^{k} p_i^{\max(e_i, f_i)} \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.2-1 より、<InlineMath math="a" /> の正の約数は指数が <InlineMath math="e_i" /> 以下のもの、<InlineMath math="b" /> の正の約数は指数が <InlineMath math="f_i" /> 以下のものである。したがって正の公約数は <InlineMath math="p_1^{g_1} \cdots p_k^{g_k}" />（<InlineMath math="0 \leq g_i \leq \min(e_i, f_i)" />）の形のものであり、その中で最大なのはすべての <InlineMath math="g_i" /> を最大にとった <InlineMath math="\prod p_i^{\min(e_i, f_i)}" /> である。</p>
                <p className="mt-2">公倍数 <InlineMath math="M > 0" /> について、<InlineMath math="a \mid M" /> と <InlineMath math="b \mid M" /> から、Proposition 3.2-1 を <InlineMath math="M" /> に適用すると <InlineMath math="M" /> の素因数分解で <InlineMath math="p_i" /> の指数は <InlineMath math="e_i" /> 以上かつ <InlineMath math="f_i" /> 以上、すなわち <InlineMath math="\max(e_i, f_i)" /> 以上である。よって <InlineMath math="M \geq \prod p_i^{\max(e_i, f_i)}" /> であり、右辺自身は <InlineMath math="a" /> と <InlineMath math="b" /> の公倍数なので、これが最小公倍数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\min(e, f) + \max(e, f) = e + f" /> なので、この命題から Theorem 1.2-1 の関係 <InlineMath math="\gcd(a, b) \cdot \mathrm{lcm}(a, b) = ab" /> も読み取れます。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (指数による計算)">
                <p><InlineMath math="360 = 2^3 \times 3^2 \times 5^1 \times 7^0" />、<InlineMath math="504 = 2^3 \times 3^2 \times 5^0 \times 7^1" /> である。Proposition 3.2-2 より</p>
                <BlockMath math="\begin{aligned} \gcd(360, 504) &= 2^3 \times 3^2 = 72, \\ \mathrm{lcm}(360, 504) &= 2^3 \times 3^2 \times 5 \times 7 \\ &= 2520 \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="72 \times 2520 = 181440 = 360 \times 504" /> であり、Theorem 1.2-1 が成り立っている。</p>

            </ContentBox>

            <p>
                素因数分解を使うと最大公約数がすぐに求まりますが、実際の計算では互除法の方がはるかに優れています。その理由を説明します。
            </p>

            <ContentBox type="remark" title="素因数分解と計算の難しさ">
                <p>Proposition 3.2-2 は理論的にはとても見通しのよい公式ですが、計算に使うには素因数分解が必要です。大きな整数の素因数分解は非常に難しく、数百桁の数を分解する効率的な方法は知られていません。一方、互除法はラメの定理（Theorem 1.4-1）により桁数に比例する手間で最大公約数を求めます。「掛け算や最大公約数は易しいが、素因数分解は難しい」というこの非対称性こそが、§5.3 で学ぶ RSA 暗号の安全性の根拠です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「算術の基本定理」の内容を、次にまとめます。続く §3.3 では「ルジャンドルの公式」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="2" /> 以上の整数はすべて素数の積で表せる（Theorem 3.2-1）。</li>
                    <li>その表し方は因数の順序を除いてただ一通りである（算術の基本定理、Theorem 3.2-2）。一意性の核心は Theorem 3.1-1 である。</li>
                    <li><InlineMath math="n = \prod p_i^{e_i}" /> の正の約数は <InlineMath math="\prod p_i^{f_i}" />（<InlineMath math="0 \leq f_i \leq e_i" />）で、その個数は <InlineMath math="\prod (e_i + 1)" /> である（Proposition 3.2-1）。</li>
                    <li>最大公約数は指数の最小値、最小公倍数は指数の最大値で与えられる（Proposition 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
