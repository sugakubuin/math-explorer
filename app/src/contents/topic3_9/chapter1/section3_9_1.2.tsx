import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RingExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                環の理論を学ぶ前に、代表的な環の例を揃えておきます。数の環、剰余類環、多項式環、行列環、直積環、関数環は、この科目を通じて繰り返し現れます。それぞれの環が可換かどうか、どのような元を含むかを比べながら見ていきます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数の環と剰余類環</h2>

            <p className="leading-relaxed">
                最初に、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の演算が代表元の取り方によらないことを確かめます。加法については剰余群（2-8 群論I）として既に分かっているので、乗法が問題になります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 1.2-1 (<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の環構造)</span>}>
                <p>正の整数 <InlineMath math="n" /> について、<InlineMath math="\bar{a}\,\bar{b} = \overline{ab}" /> は代表元の取り方によらずに定まり、<InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> は剰余類の和と積で可換環になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \equiv a'" />、<InlineMath math="b \equiv b' \pmod n" /> とする。</p>
                <BlockMath math="ab - a'b' = a(b - b') + (a - a')b'" />
                <p>の右辺の 2 項はともに <InlineMath math="n" /> の倍数なので、<InlineMath math="ab \equiv a'b' \pmod n" /> である。よって積は well-defined である。環の各公理（結合律、分配法則、可換性、単位元 <InlineMath math="\bar{1}" />）は、代表元の整数について成り立つ等式に剰余類をとれば得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                小さな <InlineMath math="n" /> について、乗法表を書いてみます。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-1 (<InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> の乗法表)</span>}>
                <p><InlineMath math="\mathbb{Z}/4\mathbb{Z}" /> の乗法表は次のとおりである（バーを省略する）。</p>
                <BlockMath math="\begin{array}{c|cccc} \times & 0 & 1 & 2 & 3 \\ \hline 0 & 0 & 0 & 0 & 0 \\ 1 & 0 & 1 & 2 & 3 \\ 2 & 0 & 2 & 0 & 2 \\ 3 & 0 & 3 & 2 & 1 \end{array}" />
                <p><InlineMath math="2 \times 2 = 0" /> となる点が整数と異なる。また <InlineMath math="3 \times 3 = 1" /> なので、<InlineMath math="3" /> は積について逆元をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、整数に平方根を 1 つ付け加えた環を導入します。ガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> はその特別な場合で、第 5 章以降で素因数分解の舞台になります。
            </p>

            <ContentBox type="definition" title={<span>Definition 1.2-1 (二次整数環 <InlineMath math="\mathbb{Z}[\sqrt{d}]" />)</span>}>
                <p>平方数でない整数 <InlineMath math="d" /> について、<InlineMath math="\mathbb{C}" /> の部分集合</p>
                <BlockMath math="\mathbb{Z}[\sqrt{d}] = \{a + b\sqrt{d} \mid a, b \in \mathbb{Z}\}" />
                <p>を考える。ここで <InlineMath math="d < 0" /> のとき <InlineMath math="\sqrt{d} = i\sqrt{-d}" /> とする。これは <InlineMath math="\mathbb{C}" /> の部分環であり、<InlineMath math="\mathbb{Z}[\sqrt{d}]" /> と書く。<InlineMath math="d = -1" /> のときがガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (積で閉じることの確認)">
                <p>一般に <InlineMath math="(a + b\sqrt{d})(c + e\sqrt{d}) = (ac + bed) + (ae + bc)\sqrt{d}" /> であり、係数は整数なので積で閉じる。差で閉じること、<InlineMath math="1" /> を含むことは明らかである。</p>
                <p className="mt-2"><InlineMath math="d = 2" /> のとき、<InlineMath math="(1 + \sqrt{2})(-1 + \sqrt{2}) = -1 + 2 = 1" /> となる。<InlineMath math="d = -5" /> のとき、</p>
                <BlockMath math="(1 + \sqrt{-5})(1 - \sqrt{-5}) = 1 + 5 = 6" />
                <p>である。この等式は §7.2 で、素因数分解の一意性が成り立たない例として再び現れる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式環・行列環・直積環・関数環</h2>

            <p className="leading-relaxed">
                環 <InlineMath math="R" /> の元を係数とする多項式全体 <InlineMath math="R[x]" /> は、多項式の和と積で環になります。厳密な構成は §4.1 で行い、ここでは計算に慣れておきます。
            </p>

            <ContentBox type="example" title={<span>Example 1.2-3 (多項式環 <InlineMath math="\mathbb{Z}[x]" />)</span>}>
                <p><InlineMath math="\mathbb{Z}[x]" /> で <InlineMath math="f = 1 + 2x" />、<InlineMath math="g = 3 - x + x^2" /> とすると</p>
                <BlockMath math="\begin{aligned} fg &= 3 - x + x^2 + 6x - 2x^2 + 2x^3 \\ &= 3 + 5x - x^2 + 2x^3 \end{aligned}" />
                <p>であり、<InlineMath math="f" /> の次数 1 と <InlineMath math="g" /> の次数 2 の和が <InlineMath math="fg" /> の次数 3 になっている。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-4 (行列環 <InlineMath math="M_n(R)" />)</span>}>
                <p>環 <InlineMath math="R" /> の元を成分とする <InlineMath math="n \times n" /> 行列全体 <InlineMath math="M_n(R)" /> は、行列の和と積で環になり、単位元は単位行列である。<InlineMath math="M_2(\mathbb{Z}/2\mathbb{Z})" /> は各成分が 2 通りなので <InlineMath math="2^4 = 16" /> 個の元をもつ有限環である。Example 1.1-2 と同じ行列 <InlineMath math="A, B" /> を成分 <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> で考えると <InlineMath math="AB \neq BA" /> なので、非可換環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの環から、成分ごとに演算する新しい環を作ることができます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-2 (直積環)">
                <p>環 <InlineMath math="R, S" /> について、直積集合 <InlineMath math="R \times S" /> に</p>
                <BlockMath math="\begin{aligned} (r, s) + (r', s') &= (r + r', s + s') \\ (r, s)(r', s') &= (rr', ss') \end{aligned}" />
                <p>と演算を定めたものは環になる。これを <InlineMath math="R" /> と <InlineMath math="S" /> の<b>直積環</b>（direct product）という。零元は <InlineMath math="(0, 0)" />、単位元は <InlineMath math="(1, 1)" /> である。3 個以上の環の直積も同様に定める。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-5 (<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" />)</span>}>
                <p><InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> は 6 個の元をもつ可換環である。たとえば <InlineMath math="(1, 2)(1, 2) = (1, 4) = (1, 1)" /> である。また</p>
                <BlockMath math="(1, 0)(0, 1) = (0, 0)" />
                <p>となり、<InlineMath math="0" /> でない 2 つの元の積が <InlineMath math="0" /> になる。このような元は §1.3 で零因子として扱う。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-6 (関数環 <InlineMath math="C([0, 1])" />)</span>}>
                <p>区間 <InlineMath math="[0, 1]" /> 上の実数値連続関数全体 <InlineMath math="C([0, 1])" /> に、各点ごとの和 <InlineMath math="(f + g)(t) = f(t) + g(t)" /> と積 <InlineMath math="(fg)(t) = f(t)g(t)" /> を入れる。連続関数の和と積は連続であり、各公理は各点での実数の計算規則から従う。零元は定数関数 <InlineMath math="0" />、単位元は定数関数 <InlineMath math="1" /> で、可換環である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                これらの例は、大きく 2 つの系統に分かれます。
            </p>

            <ContentBox type="remark" title="可換環と非可換環の 2 つの流れ">
                <p>数の環、剰余類環、多項式環、関数環は可換環であり、その理論は整数論や代数幾何学の基礎として 4-12 可換環論へ発展します。本コースでも第 2 章から第 11 章までは主に可換環を扱います。一方、行列環や四元数（§1.4）は非可換環の代表で、第 12 章では行列環を基本単位として非可換環の構造を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の積は代表元によらずに定まり、可換環になる。</li>
                    <li>二次整数環 <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> は <InlineMath math="\mathbb{C}" /> の部分環である。</li>
                    <li>多項式環 <InlineMath math="R[x]" />、行列環 <InlineMath math="M_n(R)" />、直積環 <InlineMath math="R \times S" />、関数環 <InlineMath math="C([0, 1])" /> も環である。</li>
                    <li>行列環は非可換であり、直積環では <InlineMath math="0" /> でない元の積が <InlineMath math="0" /> になりうる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
