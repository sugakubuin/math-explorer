import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrderOfElements() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §2.2 では、元 <InlineMath math="a" /> の累乗が有限個しかない場合に、<InlineMath math="a^n = e" /> となる最小の正の整数 <InlineMath math="n" /> が <InlineMath math="\langle a \rangle" /> の大きさを決めることを見ました。本節ではこの <InlineMath math="n" /> を元の位数と呼び、累乗や積の位数を計算する規則を導きます。最後に、有限巡回群の生成元と部分群を、位数を使って完全に記述します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位数の定義</h2>

            <p>
                元の位数は、その元を何回掛けると単位元に戻るかを表す量です。
            </p>

            <ContentBox type="definition" title="Definition 2.3-1 (元の位数)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> について、<InlineMath math="a^n = e" /> となる最小の正の整数 <InlineMath math="n" /> を <InlineMath math="a" /> の<b>位数（order of an element）</b>といい、<InlineMath math="\mathrm{ord}(a)" /> と書く。記号 <InlineMath math="|a|" />、<InlineMath math="o(a)" /> も使われる。そのような正の整数が存在しないとき、<InlineMath math="a" /> の位数は無限大であるといい、<InlineMath math="\mathrm{ord}(a) = \infty" /> と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (位数の計算)">
                <p>(1) <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の各元の位数は次のとおりである。</p>
                <BlockMath math="\begin{aligned} \mathrm{ord}(\overline{0}) &= 1, \ \mathrm{ord}(\overline{1}) = 6, \ \mathrm{ord}(\overline{2}) \\ &= 3, \ \mathrm{ord}(\overline{3}) = 2, \ \mathrm{ord}(\overline{4}) \\ &= 3, \ \mathrm{ord}(\overline{5}) = 6 \end{aligned}" />
                <p className="mt-2">たとえば <InlineMath math="\overline{4}" /> の倍数は <InlineMath math="\overline{4}, \overline{2}, \overline{0}" /> と進むので位数は <InlineMath math="3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="S_3" /> では <InlineMath math="\mathrm{ord}(e) = 1" />、互換 3 個の位数は <InlineMath math="2" />、<InlineMath math="(1\,2\,3)" /> と <InlineMath math="(1\,3\,2)" /> の位数は <InlineMath math="3" /> である（Example 1.4-5 (1)）。</p>
                <p className="mt-2">(3) <InlineMath math="GL_2(\mathbb{R})" /> で <InlineMath math="90^\circ" /> 回転の行列 <InlineMath math="R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" /> は <InlineMath math="R^2 = -I" />、<InlineMath math="R^4 = I" /> なので位数 <InlineMath math="4" /> である。一方 <InlineMath math="U = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は、帰納法で <InlineMath math="U^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}" /> となり、<InlineMath math="n \geq 1" /> で <InlineMath math="U^n \neq I" /> なので位数は無限大である。</p>
                <p className="mt-2">(4) <InlineMath math="(\mathbb{Z}, +)" /> では、<InlineMath math="0" /> 以外の元の位数はすべて無限大である。</p>

            </ContentBox>

            <p>
                Theorem 2.2-1 を言い換えると、位数について次の基本性質が得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (位数の基本性質)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> の位数が有限で <InlineMath math="\mathrm{ord}(a) = n" /> のとき、整数 <InlineMath math="m" /> について</p>
                <BlockMath math="a^m = e \iff n \mid m" />
                <p className="mt-2">が成り立つ。また、<InlineMath math="\mathrm{ord}(a)" /> が有限か無限かによらず <InlineMath math="|\langle a \rangle| = \mathrm{ord}(a)" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{ord}(a) = n" /> は、Theorem 2.2-1 (2) の最小の正の整数 <InlineMath math="n" /> にほかならない。同定理の <InlineMath math="a^k = a^l \Leftrightarrow k \equiv l \pmod{n}" /> を <InlineMath math="k = m" />、<InlineMath math="l = 0" /> に使うと、<InlineMath math="a^m = e \Leftrightarrow n \mid m" /> を得る。同定理より <InlineMath math="\langle a \rangle" /> はちょうど <InlineMath math="n" /> 個の元からなる。<InlineMath math="\mathrm{ord}(a) = \infty" /> なら Theorem 2.2-1 (1) が成り立ち、<InlineMath math="\langle a \rangle" /> は無限群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この性質により、<InlineMath math="a^m = e" /> となるかどうかは <InlineMath math="m" /> が位数の倍数かどうかで判定できます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-2 (<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times}" /> での確認)</span>}>
                <p><InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times}" /> で <InlineMath math="\overline{2}" /> の累乗を求めると、<InlineMath math="2^2 = 4" />、<InlineMath math="2^3 = 8 \equiv 1" /> なので <InlineMath math="\mathrm{ord}(\overline{2}) = 3" /> である。Proposition 2.3-1 より <InlineMath math="\overline{2}^m = \overline{1}" /> となるのは <InlineMath math="3 \mid m" /> のときに限る。実際 <InlineMath math="2^6 = 64 = 9 \cdot 7 + 1 \equiv 1" /> であり、<InlineMath math="2^4 = 16 \equiv 2 \neq 1" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">累乗と積の位数</h2>

            <p>
                位数 <InlineMath math="n" /> の元 <InlineMath math="a" /> の累乗 <InlineMath math="a^k" /> の位数は、<InlineMath math="n" /> と <InlineMath math="k" /> の最大公約数で決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (累乗の位数)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> が <InlineMath math="\mathrm{ord}(a) = n" />（有限）をみたすとき、整数 <InlineMath math="k" /> について</p>
                <BlockMath math="\mathrm{ord}(a^k) = \frac{n}{\gcd(n, k)}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = \gcd(n, k)" /> とおく。正の整数 <InlineMath math="m" /> について、Proposition 2.3-1 より</p>
                <BlockMath math="(a^k)^m = a^{km} = e \iff n \mid km \iff \frac{n}{d} \,\Big|\, \frac{k}{d} m" />
                <p className="mt-2">である。<InlineMath math="\gcd(n/d, k/d) = 1" /> なので、整数論の互いに素な整数の性質より、最後の条件は <InlineMath math="\frac{n}{d} \mid m" /> と同値である。よって <InlineMath math="(a^k)^m = e" /> となる最小の正の整数 <InlineMath math="m" /> は <InlineMath math="n/d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                公式を使うと、位数の計算が割り算だけで済みます。
            </p>

            <ContentBox type="example" title="Example 2.3-3 (累乗の位数の計算)">
                <p><InlineMath math="\mathrm{ord}(a) = 12" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\gcd(12, 8) = 4" /> より <InlineMath math="\mathrm{ord}(a^8) = 12/4 = 3" /> である。実際 <InlineMath math="(a^8)^3 = a^{24} = (a^{12})^2 = e" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\gcd(12, 9) = 3" /> より <InlineMath math="\mathrm{ord}(a^9) = 4" /> である。実際 <InlineMath math="(a^9)^2 = a^{18} = a^6 \neq e" />、<InlineMath math="(a^9)^4 = a^{36} = e" /> である。</p>

            </ContentBox>

            <p>
                次に、逆元や共役元の位数がもとの元と変わらないことを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (位数が変わらない操作)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b, g" /> について、次が成り立つ（位数が無限大の場合も含む）。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{ord}(a^{-1}) = \mathrm{ord}(a)" /></p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{ord}(gag^{-1}) = \mathrm{ord}(a)" /></p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{ord}(ab) = \mathrm{ord}(ba)" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>どの場合も、すべての正の整数 <InlineMath math="n" /> について「一方の <InlineMath math="n" /> 乗が <InlineMath math="e" /> <InlineMath math="\Leftrightarrow" /> 他方の <InlineMath math="n" /> 乗が <InlineMath math="e" />」を示せば、位数が等しい（ともに無限大の場合を含む）ことがわかる。</p>
                <p className="mt-2">(1) Proposition 1.4-6 (3) より <InlineMath math="(a^{-1})^n = (a^n)^{-1}" /> であり、これが <InlineMath math="e" /> になるのは <InlineMath math="a^n = e" /> のときに限る。</p>
                <p className="mt-2">(2) <InlineMath math="n" /> についての帰納法で <InlineMath math="(gag^{-1})^n = ga^n g^{-1}" /> を示す。<InlineMath math="n = 1" /> では両辺は同じ式であり、<InlineMath math="n" /> で成り立つなら <InlineMath math="(gag^{-1})^{n+1} = ga^n g^{-1} gag^{-1} = ga^{n+1}g^{-1}" /> である。<InlineMath math="ga^n g^{-1} = e" /> は、左から <InlineMath math="g^{-1}" />、右から <InlineMath math="g" /> を掛けて <InlineMath math="a^n = e" /> と同値である。</p>
                <p className="mt-2">(3) <InlineMath math="ba = a^{-1}(ab)a" /> なので、(2) で <InlineMath math="g = a^{-1}" /> とすれば <InlineMath math="\mathrm{ord}(ba) = \mathrm{ord}(ab)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一方、積 <InlineMath math="ab" /> の位数は、<InlineMath math="a" /> と <InlineMath math="b" /> の位数だけからは決まりません。
            </p>

            <ContentBox type="example" title="Example 2.3-4 (積の位数が予測できない例)">
                <p>(1) <InlineMath math="S_3" /> で <InlineMath math="(1\,2)" /> と <InlineMath math="(1\,3)" /> はどちらも位数 <InlineMath math="2" /> だが、積 <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> の位数は <InlineMath math="3" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="GL_2(\mathbb{R})" /> で <InlineMath math="A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}" />（位数 <InlineMath math="4" />）と <InlineMath math="B = \begin{pmatrix} 0 & 1 \\ -1 & -1 \end{pmatrix}" /> を考える。</p>
                <BlockMath math="B^2 = \begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix}, \qquad B^3 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">より <InlineMath math="B" /> の位数は <InlineMath math="3" /> である。ところが</p>
                <BlockMath math="AB = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">であり、Example 2.3-1 (3) よりこの位数は無限大である。</p>

            </ContentBox>

            <p>
                ただし、二つの元が可換で、位数が互いに素ならば、積の位数は位数の積になります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.3-4 (可換で位数が互いに素な元の積)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> が <InlineMath math="ab = ba" /> をみたし、<InlineMath math="\mathrm{ord}(a) = m" />、<InlineMath math="\mathrm{ord}(b) = n" />、<InlineMath math="\gcd(m, n) = 1" /> ならば、<InlineMath math="\mathrm{ord}(ab) = mn" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a, b" /> は可換なので、Proposition 1.4-7 と同じ帰納法により正の整数 <InlineMath math="k" /> について <InlineMath math="(ab)^k = a^k b^k" /> である。とくに <InlineMath math="(ab)^{mn} = (a^m)^n (b^n)^m = e" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="(ab)^k = e" /> とする。<InlineMath math="c = a^k = b^{-k}" /> とおくと、<InlineMath math="c^m = (a^m)^k = e" />、<InlineMath math="c^n = (b^n)^{-k} = e" /> である。Proposition 2.3-1 より <InlineMath math="\mathrm{ord}(c)" /> は <InlineMath math="m" /> と <InlineMath math="n" /> の両方を割り切るので <InlineMath math="\mathrm{ord}(c) = 1" />、すなわち <InlineMath math="c = e" /> である。よって <InlineMath math="a^k = e" />、<InlineMath math="b^k = e" /> であり、<InlineMath math="m \mid k" />、<InlineMath math="n \mid k" /> である。<InlineMath math="\gcd(m, n) = 1" /> なので <InlineMath math="mn \mid k" /> である（整数論）。以上より <InlineMath math="\mathrm{ord}(ab) = mn" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、直積群が巡回群になることを確かめられます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-5 (<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> の位数 6 の元)</span>}>
                <p><InlineMath math="G = \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> で、<InlineMath math="a = (\overline{1}, \overline{0})" /> の位数は <InlineMath math="2" />、<InlineMath math="b = (\overline{0}, \overline{1})" /> の位数は <InlineMath math="3" /> であり、<InlineMath math="G" /> はアーベル群なので <InlineMath math="a, b" /> は可換である。Proposition 2.3-4 より <InlineMath math="a + b = (\overline{1}, \overline{1})" /> の位数は <InlineMath math="6" /> である。実際、その倍数を順に求めると</p>
                <BlockMath math="(\overline{1}, \overline{1}), (\overline{0}, \overline{2}), (\overline{1}, \overline{0}), (\overline{0}, \overline{1}), (\overline{1}, \overline{2}), (\overline{0}, \overline{0})" />
                <p className="mt-2">となり、<InlineMath math="G" /> の 6 個の元をすべて巡る。よって <InlineMath math="G = \langle (\overline{1}, \overline{1}) \rangle" /> は巡回群である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限巡回群の生成元と部分群</h2>

            <p>
                位数の公式を使うと、有限巡回群のどの元が生成元になるか、またどのような部分群があるかが完全にわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (有限巡回群の生成元)">
                <p><InlineMath math="G = \langle a \rangle" /> を位数 <InlineMath math="n" /> の巡回群とする。整数 <InlineMath math="k" /> について、<InlineMath math="a^k" /> が <InlineMath math="G" /> の生成元であることと <InlineMath math="\gcd(n, k) = 1" /> であることは同値である。とくに <InlineMath math="G" /> の生成元はちょうど <InlineMath math="\phi(n)" /> 個ある。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\langle a^k \rangle \subset G" /> であり、Proposition 2.3-1 より <InlineMath math="|\langle a^k \rangle| = \mathrm{ord}(a^k)" /> である。<InlineMath math="G" /> は有限なので、<InlineMath math="\langle a^k \rangle = G" /> は <InlineMath math="\mathrm{ord}(a^k) = n" /> と同値である。Proposition 2.3-2 より、これは <InlineMath math="\gcd(n, k) = 1" /> と同値である。</p>
                <p className="mt-2"><InlineMath math="G" /> の元は <InlineMath math="a^k" />（<InlineMath math="1 \leq k \leq n" />）とただ一通りに書けるので（Theorem 2.2-1、<InlineMath math="a^n = a^0" />）、生成元の個数は <InlineMath math="1 \leq k \leq n" /> で <InlineMath math="\gcd(n, k) = 1" /> となる <InlineMath math="k" /> の個数、すなわち <InlineMath math="\phi(n)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に当てはめると、生成元は <InlineMath math="n" /> と互いに素な剰余類です。
            </p>

            <ContentBox type="example" title="Example 2.3-6 (生成元の列挙)">
                <p>(1) <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> の生成元は <InlineMath math="\overline{1}, \overline{3}, \overline{5}, \overline{7}" /> の 4 個であり、<InlineMath math="\phi(8) = 4" /> と一致する。たとえば <InlineMath math="\overline{3}" /> の倍数は <InlineMath math="\overline{3}, \overline{6}, \overline{1}, \overline{4}, \overline{7}, \overline{2}, \overline{5}, \overline{0}" /> とすべての元を巡る。一方 <InlineMath math="\overline{2}" /> は <InlineMath math="\gcd(8, 2) = 2" /> なので生成元ではなく、<InlineMath math="\langle \overline{2} \rangle = \{\overline{0}, \overline{2}, \overline{4}, \overline{6}\}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の生成元は <InlineMath math="\overline{1}, \overline{5}, \overline{7}, \overline{11}" /> の 4 個であり、<InlineMath math="\phi(12) = 4" /> と一致する。</p>

            </ContentBox>

            <p>
                次に部分群を調べます。有限巡回群の部分群は、位数ごとにちょうど一つずつ存在します。
            </p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (有限巡回群の部分群)">
                <p><InlineMath math="G = \langle a \rangle" /> を位数 <InlineMath math="n" /> の巡回群とする。<InlineMath math="n" /> の正の約数 <InlineMath math="d" /> のそれぞれについて、<InlineMath math="G" /> は位数 <InlineMath math="d" /> の部分群をちょうど一つもち、それは <InlineMath math="\langle a^{n/d} \rangle" /> である。また、<InlineMath math="G" /> の部分群の位数は <InlineMath math="n" /> の約数に限る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：Proposition 2.3-2 より <InlineMath math="\mathrm{ord}(a^{n/d}) = n / \gcd(n, n/d) = n/(n/d) = d" /> なので、Proposition 2.3-1 より <InlineMath math="|\langle a^{n/d} \rangle| = d" /> である。</p>
                <p className="mt-2">一意性と位数の制限：<InlineMath math="H \leq G" /> とする。<InlineMath math="H = \{e\}" /> なら位数 <InlineMath math="1" /> で、<InlineMath math="\langle a^n \rangle = \{e\}" /> と一致する。<InlineMath math="H \neq \{e\}" /> なら Theorem 2.2-2 より <InlineMath math="H = \langle a^m \rangle" /> であり、<InlineMath math="m" /> は <InlineMath math="a^m \in H" /> となる最小の正の整数である。<InlineMath math="a^n = e \in H" /> なので、同定理より <InlineMath math="m \mid n" /> である。Proposition 2.3-2 より <InlineMath math="|H| = n/\gcd(n, m) = n/m" /> であり、これは <InlineMath math="n" /> の約数である。<InlineMath math="|H| = d" /> なら <InlineMath math="m = n/d" />、すなわち <InlineMath math="H = \langle a^{n/d} \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                定理に従って、具体的に部分群を書き出してみます。
            </p>

            <ContentBox type="example" title={<span>Example 2.3-7 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群)</span>}>
                <p><InlineMath math="12" /> の正の約数は <InlineMath math="1, 2, 3, 4, 6, 12" /> なので、<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の部分群はちょうど 6 個あり、次のとおりである。</p>
                <BlockMath math="\begin{aligned} d = 1 &: \{\overline{0}\}, \\ d = 2 &: \langle \overline{6} \rangle = \{\overline{0}, \overline{6}\}, \\ d = 3 &: \langle \overline{4} \rangle = \{\overline{0}, \overline{4}, \overline{8}\}, \\ d = 4 &: \langle \overline{3} \rangle = \{\overline{0}, \overline{3}, \overline{6}, \overline{9}\}, \\ d = 6 &: \langle \overline{2} \rangle = \{\overline{0}, \overline{2}, \overline{4}, \overline{6}, \overline{8}, \overline{10}\}, \\ d = 12 &: \mathbb{Z}/12\mathbb{Z} \end{aligned}" />

            </ContentBox>

            <p>
                二つの定理を組み合わせると、整数論のオイラーの <InlineMath math="\phi" /> 関数の公式を、群論の立場から見直すことができます。
            </p>

            <ContentBox type="remark" title={<span>位数で数える <InlineMath math="\phi" /> の合計公式</span>}>
                <p><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の <InlineMath math="n" /> 個の元を位数で分類してみます。位数 <InlineMath math="d" /> の元は <InlineMath math="d \mid n" /> をみたし（Theorem 2.3-2）、それが生成する位数 <InlineMath math="d" /> の部分群はただ一つです。したがって位数 <InlineMath math="d" /> の元は、その唯一の部分群（位数 <InlineMath math="d" /> の巡回群）の生成元であり、Theorem 2.3-1 よりちょうど <InlineMath math="\phi(d)" /> 個あります。これを <InlineMath math="n" /> の約数 <InlineMath math="d" /> すべてについて足すと <InlineMath math="\displaystyle \sum_{d \mid n} \phi(d) = n" /> が得られます。整数論の公式が、元の位数による数え上げとして理解できるわけです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「元の位数」の内容を、次にまとめます。続く §2.4 では「部分群の共通部分と生成」に進みます。
            </p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="a^n = e" /> となる最小の正の整数 <InlineMath math="n" /> を元 <InlineMath math="a" /> の位数 <InlineMath math="\mathrm{ord}(a)" /> といい、<InlineMath math="|\langle a \rangle| = \mathrm{ord}(a)" /> である。<InlineMath math="\mathrm{ord}(a) = n" /> なら <InlineMath math="a^m = e \Leftrightarrow n \mid m" /> である。</li>
                    <li><InlineMath math="\mathrm{ord}(a^k) = n/\gcd(n, k)" /> であり、逆元・共役元の位数はもとの元と等しく、<InlineMath math="\mathrm{ord}(ab) = \mathrm{ord}(ba)" /> である。</li>
                    <li>積の位数は一般には因子の位数から決まらないが、可換で位数が互いに素なら <InlineMath math="\mathrm{ord}(ab) = \mathrm{ord}(a)\,\mathrm{ord}(b)" /> である。</li>
                    <li>位数 <InlineMath math="n" /> の巡回群 <InlineMath math="\langle a \rangle" /> の生成元は <InlineMath math="\gcd(n, k) = 1" /> となる <InlineMath math="a^k" /> で <InlineMath math="\phi(n)" /> 個あり、部分群は <InlineMath math="n" /> の約数 <InlineMath math="d" /> ごとに <InlineMath math="\langle a^{n/d} \rangle" /> がただ一つある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
