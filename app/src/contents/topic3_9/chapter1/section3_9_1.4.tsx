import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InvertibleElementsAndFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}" /> では <InlineMath math="0" /> 以外のすべての数で割り算ができますが、<InlineMath math="\mathbb{Z}" /> で逆数をもつのは <InlineMath math="\pm 1" /> だけです。この節では、積について逆元をもつ元（単元）を調べ、単元全体が群をなすことを示します。さらに、<InlineMath math="0" /> 以外のすべての元が単元である環として体と斜体を定義し、有限整域は体であることを証明します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単元群</h2>

            <p className="leading-relaxed">
                乗法について逆元をもつ元を、可逆元または単元と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (単元と単元群)">
                <p>環 <InlineMath math="R" /> の元 <InlineMath math="a" /> について、<InlineMath math="ab = ba = 1" /> となる <InlineMath math="b \in R" /> が存在するとき、<InlineMath math="a" /> を<b>可逆元</b>または<b>単元</b>（unit）といい、<InlineMath math="b" /> を <InlineMath math="a" /> の逆元と呼んで <InlineMath math="a^{-1}" /> と書く（逆元は一意である）。単元全体の集合を <InlineMath math="R^\times" /> と書き、<InlineMath math="R" /> の<b>単元群</b>（unit group、乗法群）という。<InlineMath math="R^*" /> と書く文献もある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (単元群の例)">
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="ab = 1" /> となるのは <InlineMath math="a = b = \pm 1" /> のときだけなので <InlineMath math="\mathbb{Z}^\times = \{\pm 1\}" /> である。</p>
                <p className="mt-2"><InlineMath math="\mathbb{Z}[i]" /> で <InlineMath math="\alpha\beta = 1" /> なら、絶対値の 2 乗をとって <InlineMath math="|\alpha|^2|\beta|^2 = 1" /> である。<InlineMath math="|a + bi|^2 = a^2 + b^2" /> は正の整数なので <InlineMath math="|\alpha|^2 = 1" /> となり、<InlineMath math="\alpha \in \{\pm 1, \pm i\}" /> である。逆にこれらは単元なので <InlineMath math="\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}" /> である。</p>
                <p className="mt-2"><InlineMath math="M_2(\mathbb{R})" /> の単元は逆行列をもつ行列、すなわち行列式が <InlineMath math="0" /> でない行列であり、<InlineMath math="M_2(\mathbb{R})^\times = GL_2(\mathbb{R})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単元全体は乗法について群をなします。群論で学んだ <InlineMath math="GL_n" /> や <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> は、この構成の例です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.4-1 (<InlineMath math="R^\times" /> は群)</span>}>
                <p>環 <InlineMath math="R" /> の単元群 <InlineMath math="R^\times" /> は、<InlineMath math="R" /> の乗法について群をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a, b \in R^\times" /> とする。</p>
                <BlockMath math="(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aa^{-1} = 1" />
                <p>であり、同様に <InlineMath math="(b^{-1}a^{-1})(ab) = 1" /> なので <InlineMath math="ab \in R^\times" /> である。結合律は <InlineMath math="R" /> の乗法から引き継がれ、<InlineMath math="1 \in R^\times" /> が単位元、<InlineMath math="a^{-1}" /> が <InlineMath math="a" /> の逆元である（<InlineMath math="a^{-1}" /> も単元で、その逆元は <InlineMath math="a" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余類環の単元群は、整数論で重要な役割を果たします。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-2 (<InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" />)</span>}>
                <p><InlineMath math="\gcd(a, n) = 1" /> ならベズーの等式（2-7 整数論I）より <InlineMath math="ax + ny = 1" /> となる整数 <InlineMath math="x, y" /> があり、<InlineMath math="\bar{a}\bar{x} = \bar{1}" /> である。逆に <InlineMath math="\bar{a}\bar{x} = \bar{1}" /> なら <InlineMath math="ax - 1" /> は <InlineMath math="n" /> の倍数なので、<InlineMath math="\gcd(a, n)" /> は <InlineMath math="1" /> を割り、<InlineMath math="1" /> である。よって</p>
                <BlockMath math="(\mathbb{Z}/n\mathbb{Z})^\times = \{\bar{a} \mid \gcd(a, n) = 1\}" />
                <p>である。たとえば <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar{1}, \bar{3}, \bar{5}, \bar{7}\}" /> で、どの元も 2 乗すると <InlineMath math="\bar{1}" /> になる。<InlineMath math="(\mathbb{Z}/12\mathbb{Z})^\times = \{\bar{1}, \bar{5}, \bar{7}, \overline{11}\}" /> も同様である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単元と零因子は両立しません。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (単元は零因子でない)">
                <p>環 <InlineMath math="R" /> の単元は零因子でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> を単元とし、<InlineMath math="ab = 0" /> とする。左から <InlineMath math="a^{-1}" /> をかけると <InlineMath math="b = a^{-1}ab = a^{-1}0 = 0" /> である。<InlineMath math="ba = 0" /> の場合も右から <InlineMath math="a^{-1}" /> をかけて <InlineMath math="b = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> では、単元と零因子でちょうど <InlineMath math="0" /> 以外の元が尽くされます。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (単元でも零因子でもない元)">
                <p>Proposition 1.3-1 と Example 1.4-2 より、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の <InlineMath math="0" /> でない元 <InlineMath math="\bar{a}" /> は、<InlineMath math="\gcd(a, n) = 1" /> なら単元、<InlineMath math="\gcd(a, n) > 1" /> なら零因子であり、必ずどちらか一方である。一方、<InlineMath math="\mathbb{Z}" /> の <InlineMath math="2" /> は単元でも零因子でもない。したがって一般の環では、<InlineMath math="0" /> でない元が単元と零因子に分かれるとは限らない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体と斜体</h2>

            <p className="leading-relaxed">
                <InlineMath math="0" /> 以外のすべての元が単元である環では、<InlineMath math="0" /> 以外の元による割り算が自由にできます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (体と斜体)">
                <p><InlineMath math="1 \neq 0" /> を満たす環 <InlineMath math="R" /> で、<InlineMath math="0" /> 以外のすべての元が単元であるもの、すなわち <InlineMath math="R^\times = R \setminus \{0\}" /> となるものを<b>斜体</b>（division ring、可除環、skew field）という。可換な斜体を<b>体</b>（field）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (体と四元数体)">
                <p><InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" /> は体である。素数 <InlineMath math="p" /> について、Example 1.4-2 より <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の <InlineMath math="0" /> でない元はすべて単元なので、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> は体である。これを <InlineMath math="\mathbb{F}_p" /> とも書く。</p>
                <p className="mt-2"><b>ハミルトンの四元数</b>（quaternion）の全体 <InlineMath math="\mathbb{H}" /> は、<InlineMath math="1, i, j, k" /> を基底とする 4 次元実ベクトル空間に</p>
                <BlockMath math="\begin{aligned} i^2 = j^2 = k^2 &= -1 \\ ij = -ji &= k \end{aligned}" />
                <p>（ここから <InlineMath math="jk = -kj = i" />、<InlineMath math="ki = -ik = j" />）を満たす積を入れた環である。<InlineMath math="q = a + bi + cj + dk" /> の共役を <InlineMath math="\bar{q} = a - bi - cj - dk" /> とすると、直接の計算で</p>
                <BlockMath math="q\bar{q} = \bar{q}q = a^2 + b^2 + c^2 + d^2" />
                <p>となる。<InlineMath math="q \neq 0" /> ならこれは正の実数なので、<InlineMath math="q^{-1} = \bar{q}/(a^2 + b^2 + c^2 + d^2)" /> が逆元である。よって <InlineMath math="\mathbb{H}" /> は斜体であり、<InlineMath math="ij \neq ji" /> なので体ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単元は零因子でないので、体は整域の特別な場合です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (体は整域)">
                <p>体は整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>体 <InlineMath math="F" /> は <InlineMath math="1 \neq 0" /> を満たす可換環であり、<InlineMath math="0" /> でない元はすべて単元なので、Proposition 1.4-2 より零因子でない。よって <InlineMath math="F" /> は整域である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> は整域ですが体ではないので、逆は成り立ちません。しかし、有限個の元しかもたない場合には逆が成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (有限整域は体)">
                <p>有限個の元からなる整域は体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> を有限整域とし、<InlineMath math="a \in D" />、<InlineMath math="a \neq 0" /> とする。写像 <InlineMath math="\mu_a : D \to D" />、<InlineMath math="x \mapsto ax" /> を考える。<InlineMath math="ax = ay" /> なら消去法則（Proposition 1.3-2）より <InlineMath math="x = y" /> なので、<InlineMath math="\mu_a" /> は単射である。<InlineMath math="D" /> は有限集合なので、単射 <InlineMath math="\mu_a" /> は全射でもある。よって <InlineMath math="ab = 1" /> となる <InlineMath math="b \in D" /> が存在し、<InlineMath math="D" /> は可換なので <InlineMath math="ba = 1" /> でもある。したがって <InlineMath math="0" /> でない元はすべて単元であり、<InlineMath math="D" /> は体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                証明は逆元の存在を示すだけで、逆元を具体的に与えるものではありません。小さな例で実際に逆元を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-5 (<InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> の逆元)</span>}>
                <p><InlineMath math="\mathbb{Z}/7\mathbb{Z}" /> は 7 が素数なので整域であり（Proposition 1.3-1）、Theorem 1.4-1 より体である。実際、各元の逆元は</p>
                <BlockMath math="\begin{aligned} 1^{-1} &= 1, \quad 2^{-1} = 4, \quad 3^{-1} = 5 \\ 4^{-1} &= 2, \quad 5^{-1} = 3, \quad 6^{-1} = 6 \end{aligned}" />
                <p>である（バーを省略した）。たとえば <InlineMath math="3 \cdot 5 = 15 = 2 \cdot 7 + 1" />、<InlineMath math="6 \cdot 6 = 36 = 5 \cdot 7 + 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.4-1 の証明は可換性を最後に使っただけでした。非可換な場合については、次の驚くべき事実が知られています。
            </p>

            <ContentBox type="remark" title="有限斜体は体である">
                <p>Theorem 1.4-1 と同じ議論で、零因子をもたない有限環は斜体であることが示せます。さらに、有限斜体は必ず可換になり、体であることが知られています。これをウェダーバーンの小定理といい、§12.4 で証明します。したがって四元数体 <InlineMath math="\mathbb{H}" /> のような非可換な斜体は、必ず無限個の元をもちます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>積について逆元をもつ元を単元といい、単元全体 <InlineMath math="R^\times" /> は乗法について群をなす。</li>
                    <li><InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> は <InlineMath math="n" /> と互いに素な剰余類全体である。</li>
                    <li>単元は零因子でない。</li>
                    <li><InlineMath math="0" /> 以外の元がすべて単元である環を斜体、可換な斜体を体という。四元数 <InlineMath math="\mathbb{H}" /> は体でない斜体である。</li>
                    <li>体は整域であり、有限整域は体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
