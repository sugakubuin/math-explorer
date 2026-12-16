import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LinearCongruenceEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §4.3 で逆元の存在条件がわかりました。本節では、それを応用して1次合同方程式 <InlineMath math="ax \equiv b \pmod{m}" /> を解き、解の存在条件と解の個数を決定します。後半では、複数の法についての連立合同式を一つにまとめる中国剰余定理を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次合同方程式</h2>

            <p>
                方程式 <InlineMath math="3x = 6" /> の解は <InlineMath math="x = 2" /> だけですが、合同式 <InlineMath math="3x \equiv 6 \pmod{9}" /> はどうでしょうか。剰余類の世界では、解が一つとは限りません。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (1次合同方程式)">
                <p>正の整数 <InlineMath math="m" /> と整数 <InlineMath math="a, b" /> について、合同式</p>
                <BlockMath math="ax \equiv b \pmod{m}" />
                <p className="mt-2">をみたす整数 <InlineMath math="x" /> を求める問題を<b>1次合同方程式（linear congruence）</b>という。<InlineMath math="x" /> が解なら <InlineMath math="x" /> と合同な整数もすべて解になるので（Theorem 4.1-1）、解は <InlineMath math="m" /> を法とする剰余類として数え、「<InlineMath math="m" /> を法として <InlineMath math="k" /> 個の解がある」のようにいう。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (代入による解法)">
                <p><InlineMath math="3x \equiv 6 \pmod{9}" /> を解く。<InlineMath math="x = 0, 1, \ldots, 8" /> を代入すると <InlineMath math="3x" /> は <InlineMath math="0, 3, 6, 9, 12, 15, 18, 21, 24" /> で、<InlineMath math="9" /> を法として <InlineMath math="6" /> と合同になるのは <InlineMath math="x = 2" />（<InlineMath math="6" />）、<InlineMath math="x = 5" />（<InlineMath math="15" />）、<InlineMath math="x = 8" />（<InlineMath math="24" />）である。よって解は</p>
                <BlockMath math="x \equiv 2, 5, 8 \pmod{9}" />
                <p className="mt-2">の <InlineMath math="3" /> 個であり、まとめて <InlineMath math="x \equiv 2 \pmod{3}" /> とも書ける。</p>

            </ContentBox>

            <p>
                例では <InlineMath math="\gcd(3, 9) = 3" /> 個の解がありました。これは偶然ではありません。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (1次合同方程式の可解性と解の個数)">
                <p><InlineMath math="m" /> を正の整数とし、<InlineMath math="d = \gcd(a, m)" /> とする（<InlineMath math="a \neq 0" />）。1次合同方程式 <InlineMath math="ax \equiv b \pmod{m}" /> が解をもつための必要十分条件は <InlineMath math="d \mid b" /> である。このとき、一つの解を <InlineMath math="x_0" /> とすると解全体は</p>
                <BlockMath math="x \equiv x_0 + \frac{m}{d}t \pmod{m} \quad (t = 0, 1, \ldots, d - 1)" />
                <p className="mt-2">であり、<InlineMath math="m" /> を法としてちょうど <InlineMath math="d" /> 個の解がある。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ax \equiv b \pmod{m}" /> をみたす整数 <InlineMath math="x" /> があることは、<InlineMath math="ax - b = my'" /> となる整数 <InlineMath math="y'" /> があること、すなわち1次不定方程式 <InlineMath math="ax + my = b" />（<InlineMath math="y = -y'" />）が整数解をもつことと同値である。Theorem 2.2-1 より、これは <InlineMath math="d \mid b" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="d \mid b" /> とし、<InlineMath math="x_0" /> を一つの解とする。整数 <InlineMath math="x" /> が解であることは <InlineMath math="a(x - x_0) \equiv 0 \pmod{m}" />、すなわち <InlineMath math="m \mid a(x - x_0)" /> と同値である。両辺を <InlineMath math="d" /> で割ると <InlineMath math="(m/d) \mid (a/d)(x - x_0)" /> と同値になり、Corollary 2.4-1 より <InlineMath math="m/d" /> と <InlineMath math="a/d" /> は互いに素なので、ユークリッドの補題（Proposition 2.4-1）よりこれは <InlineMath math="(m/d) \mid (x - x_0)" /> と同値である。よって解全体は <InlineMath math="x = x_0 + (m/d)s" />（<InlineMath math="s \in \mathbb{Z}" />）である。</p>
                <p className="mt-2"><InlineMath math="s" /> を <InlineMath math="d" /> で割って <InlineMath math="s = dk + t" />（<InlineMath math="0 \leq t \leq d - 1" />）とすると、<InlineMath math="x = x_0 + (m/d)t + mk \equiv x_0 + (m/d)t \pmod{m}" /> である。さらに <InlineMath math="0 \leq t < t' \leq d - 1" /> なら <InlineMath math="0 < (m/d)(t' - t) < m" /> なので、これらは <InlineMath math="m" /> を法として互いに合同でない。よって解はちょうど <InlineMath math="d" /> 個である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際に解くときは、まず全体を <InlineMath math="d" /> で割り、逆元を使って解きます。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (解が複数ある場合)">
                <p><InlineMath math="12x \equiv 18 \pmod{30}" /> を解く。<InlineMath math="d = \gcd(12, 30) = 6" /> は <InlineMath math="18" /> を割り切るので、解は <InlineMath math="30" /> を法として <InlineMath math="6" /> 個ある。証明の議論より、これは両辺と法を <InlineMath math="6" /> で割った <InlineMath math="2x \equiv 3 \pmod{5}" /> と同値である。<InlineMath math="\mathbb{Z}/5\mathbb{Z}" /> で <InlineMath math="\overline{2}^{-1} = \overline{3}" /> なので <InlineMath math="x \equiv 3 \times 3 = 9 \equiv 4 \pmod{5}" /> である。よって <InlineMath math="30" /> を法とする解は</p>
                <BlockMath math="x \equiv 4, 9, 14, 19, 24, 29 \pmod{30}" />
                <p className="mt-2">である。検算すると <InlineMath math="12 \times 4 = 48 = 30 + 18" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (解がない場合)">
                <p><InlineMath math="4x \equiv 3 \pmod{6}" /> は、<InlineMath math="\gcd(4, 6) = 2" /> が <InlineMath math="3" /> を割り切らないので解をもたない。実際 <InlineMath math="4x - 3" /> はいつも奇数なので、<InlineMath math="6" /> の倍数になることはない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中国剰余定理</h2>

            <p>
                「<InlineMath math="3" /> で割ると <InlineMath math="2" /> 余り、<InlineMath math="5" /> で割ると <InlineMath math="3" /> 余り、<InlineMath math="7" /> で割ると <InlineMath math="2" /> 余る数は何か」という問題は、古代中国の数学書に現れる有名な問題です。法が互いに素であれば、このような連立合同式は必ず解をもち、解は一通りに決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (中国剰余定理)">
                <p><InlineMath math="m_1, \ldots, m_k" /> を2つずつ互いに素な正の整数とし、<InlineMath math="M = m_1 m_2 \cdots m_k" /> とする。任意の整数 <InlineMath math="a_1, \ldots, a_k" /> に対し、連立合同式</p>
                <BlockMath math="x \equiv a_1 \pmod{m_1}, \quad x \equiv a_2 \pmod{m_2}, \quad \ldots, \quad x \equiv a_k \pmod{m_k}" />
                <p className="mt-2">は解をもち、解は <InlineMath math="M" /> を法としてただ一つである。この定理を<b>中国剰余定理（Chinese remainder theorem, CRT）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。<InlineMath math="M_i = M / m_i" /> とおく。<InlineMath math="M_i" /> は <InlineMath math="m_j" />（<InlineMath math="j \neq i" />）の積であり、各 <InlineMath math="m_j" /> は <InlineMath math="m_i" /> と互いに素なので、Proposition 2.4-2 をくり返し使うと <InlineMath math="\gcd(M_i, m_i) = 1" /> である。Theorem 4.3-1 より <InlineMath math="M_i y_i \equiv 1 \pmod{m_i}" /> となる整数 <InlineMath math="y_i" /> がある。</p>
                <BlockMath math="x = a_1 M_1 y_1 + a_2 M_2 y_2 + \cdots + a_k M_k y_k" />
                <p className="mt-2">とおく。<InlineMath math="j \neq i" /> なら <InlineMath math="m_i \mid M_j" /> なので、<InlineMath math="m_i" /> を法として <InlineMath math="i" /> 番目以外の項は <InlineMath math="0" /> と合同であり、<InlineMath math="x \equiv a_i M_i y_i \equiv a_i \pmod{m_i}" /> である。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="x, x'" /> がともに解なら、各 <InlineMath math="i" /> について <InlineMath math="x - x' \equiv 0 \pmod{m_i}" />、すなわち <InlineMath math="m_i \mid (x - x')" /> である。<InlineMath math="k" /> についての帰納法で <InlineMath math="m_1 \cdots m_k \mid (x - x')" /> を示す。<InlineMath math="m_1 \cdots m_{k-1} \mid (x - x')" /> と仮定すると、Proposition 2.4-2 より <InlineMath math="\gcd(m_1 \cdots m_{k-1}, m_k) = 1" /> なので、Proposition 2.4-3 より <InlineMath math="m_1 \cdots m_k \mid (x - x')" /> である。よって <InlineMath math="x \equiv x' \pmod{M}" /> である。逆に <InlineMath math="x" /> が解で <InlineMath math="x' \equiv x \pmod{M}" /> なら <InlineMath math="x'" /> も解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明は解の構成方法そのものを与えています。冒頭の問題を解いてみます。
            </p>

            <ContentBox type="example" title="Example 4.4-4 (中国剰余定理による計算)">
                <p><InlineMath math="x \equiv 2 \pmod{3}" />、<InlineMath math="x \equiv 3 \pmod{5}" />、<InlineMath math="x \equiv 2 \pmod{7}" /> を解く。<InlineMath math="M = 105" />、<InlineMath math="M_1 = 35" />、<InlineMath math="M_2 = 21" />、<InlineMath math="M_3 = 15" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="35 \equiv 2 \pmod{3}" /> で、<InlineMath math="2 \times 2 = 4 \equiv 1" /> なので <InlineMath math="y_1 = 2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="21 \equiv 1 \pmod{5}" /> なので <InlineMath math="y_2 = 1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="15 \equiv 1 \pmod{7}" /> なので <InlineMath math="y_3 = 1" /> である。</p>
                <p className="mt-2">よって</p>
                <BlockMath math="\begin{aligned} x &= 2 \cdot 35 \cdot 2 + 3 \cdot 21 \cdot 1 + 2 \cdot 15 \cdot 1 \\ &= 140 + 63 + 30 = 233 \equiv 23 \pmod{105} \end{aligned}" />
                <p className="mt-2">である。検算すると <InlineMath math="23 = 3 \times 7 + 2 = 5 \times 4 + 3 = 7 \times 3 + 2" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.4-5 (法が互いに素でない場合)">
                <p><InlineMath math="x \equiv 1 \pmod{4}" /> と <InlineMath math="x \equiv 2 \pmod{6}" /> を同時にみたす整数はない。前者から <InlineMath math="x" /> は奇数、後者から <InlineMath math="x" /> は偶数となって矛盾するからである。<InlineMath math="\gcd(4, 6) = 2" /> なので中国剰余定理の仮定をみたしておらず、解の存在は保証されない。</p>

            </ContentBox>

            <p>
                中国剰余定理は、古典的な数学の問題であると同時に、現代の計算技術でも使われています。
            </p>

            <ContentBox type="remark" title="孫子算経と中国剰余定理の応用">
                <p>Example 4.4-4 の問題は、3〜5世紀ごろの中国の数学書『孫子算経』に「物不知数（物の数を知らず）」として現れ、答え <InlineMath math="23" /> も記されています。定理の名前はこれに由来します。中国剰余定理は、大きな <InlineMath math="M" /> を法とする計算を、小さな法 <InlineMath math="m_1, \ldots, m_k" /> での独立な計算に分解できることを意味します。コンピュータでは、巨大な整数の計算を小さな法での並列計算に分けて高速化するのに使われ、RSA 暗号の復号の高速化にも応用されています。理論面では、§6.2 でオイラー関数の乗法性を証明する鍵になります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「1次合同方程式の解法」について見てきました。最後に、要点をまとめておきます。次の第5章では「フェルマーの小定理」を学びます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="d = \gcd(a, m)" /> とすると、<InlineMath math="ax \equiv b \pmod{m}" /> が解をもつための必要十分条件は <InlineMath math="d \mid b" /> であり、そのとき <InlineMath math="m" /> を法としてちょうど <InlineMath math="d" /> 個の解がある（Theorem 4.4-1）。</li>
                    <li>法 <InlineMath math="m_1, \ldots, m_k" /> が2つずつ互いに素なら、連立合同式 <InlineMath math="x \equiv a_i \pmod{m_i}" /> は <InlineMath math="M = m_1 \cdots m_k" /> を法としてただ一つの解をもつ（中国剰余定理、Theorem 4.4-2）。</li>
                    <li>解は <InlineMath math="M_i = M/m_i" /> の逆元 <InlineMath math="y_i" /> を使って <InlineMath math="x = \sum a_i M_i y_i" /> と構成できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
