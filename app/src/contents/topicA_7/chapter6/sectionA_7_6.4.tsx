import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_4_1 } from '../figures/Figures';

export default function ShamirSecretSharing() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">非常に重要な秘密（たとえば、暗号通貨の秘密鍵や、組織の署名鍵）を、1 人の人や 1 台の機械に預けるのは、危険です。紛失すれば取り戻せず、盗まれれば悪用されます。そこで、秘密を複数の「分け前」に分けて、複数の人に預け、一定数以上が集まったときだけ復元できるようにする、秘密分散（secret sharing）が使われます。</p>

            <p className="leading-relaxed">この節では、最も基本的な方式である、シャミアの秘密分散を学びます。構成は、「<InlineMath math="k - 1" /> 次の多項式は、<InlineMath math="k" /> 個の点で決まる」という、補間の性質だけにもとづきます。復元できることと、<InlineMath math="k - 1" /> 個では何も分からないことを、証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">秘密分散の構成と復元</h2>

            <ContentBox type="definition" title="Definition 6.4-1 (k-out-of-n 秘密分散)">
                <p><InlineMath math="1 \le k \le n" /> とする。<b><InlineMath math="k" />-out-of-<InlineMath math="n" /> 秘密分散</b>は、秘密 <InlineMath math="s" /> を <InlineMath math="n" /> 個の<b>分け前（share）</b> <InlineMath math="s_1, \ldots, s_n" /> に分ける方式で、次の 2 つを満たす。</p>
                <p>(1) 復元可能性：任意の <InlineMath math="k" /> 個の分け前から、<InlineMath math="s" /> を復元できる。</p>
                <p>(2) 完全秘匿性：任意の <InlineMath math="k - 1" /> 個の分け前は、<InlineMath math="s" /> について、何の情報も与えない（分け前の分布が、<InlineMath math="s" /> によらない）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (F_17 上の 3-out-of-5)">
                <p>素体 <InlineMath math="\mathbb{F}_{17}" /> で、<InlineMath math="k = 3" />、<InlineMath math="n = 5" />、秘密 <InlineMath math="s = 13" /> とする。<InlineMath math="s" /> を定数項とし、残りの係数を一様に選んだ 2 次式 <InlineMath math="f(x) = 13 + 2x + 10x^2" /> を作る。分け前は、<InlineMath math="(i, f(i))" />（<InlineMath math="i = 1, \ldots, 5" />）である。</p>
                <BlockMath math="\begin{aligned} f(1) &= 25 \equiv 8, & f(2) &= 57 \equiv 6, \\ f(3) &= 109 \equiv 7, & f(4) &= 181 \equiv 11, \\ f(5) &= 273 \equiv 1 \end{aligned}" />
                <p>5 人の分け前は、<InlineMath math="(1, 8), (2, 6), (3, 7), (4, 11), (5, 1)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 6.4-1" caption={<>Example 6.4-1 の分け前。<InlineMath math="\mathbb{F}_{17}" /> 上の 2 次式 <InlineMath math="f(x) = 13 + 2x + 10x^2" /> の <InlineMath math="x = 0" />（秘密 13）と <InlineMath math="x = 1, \ldots, 5" />（分け前）での値。</>}>
                <Fig6_4_1 />
            </Figure>

            <p className="leading-relaxed">この構成が復元可能であることを示します。核心は、体上の <InlineMath math="k - 1" /> 次以下の多項式が、<InlineMath math="k" /> 個の点で、一意に決まることです。ラグランジュ補間で、復元の式も得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ラグランジュ補間による復元)">
                <p><InlineMath math="\mathbb{F}_p" /> 上の <InlineMath math="k - 1" /> 次以下の多項式 <InlineMath math="f" /> について、相異なる <InlineMath math="x_1, \ldots, x_k" /> での値 <InlineMath math="y_i = f(x_i)" /> から、秘密 <InlineMath math="f(0)" /> が復元できる。具体的には、</p>
                <BlockMath math="f(0) = \sum_{i=1}^{k} y_i \prod_{j \ne i} \frac{x_j}{x_j - x_i}" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相異なる <InlineMath math="x_i" /> について、ラグランジュ基底多項式 <InlineMath math="\displaystyle L_i(x) = \prod_{j \ne i} (x - x_j)/(x_i - x_j)" /> は、<InlineMath math="k - 1" /> 次で、<InlineMath math="L_i(x_i) = 1" />、<InlineMath math="L_i(x_j) = 0" />（<InlineMath math="j \ne i" />）を満たす。したがって、<InlineMath math="\displaystyle g(x) = \sum_i y_i L_i(x)" /> は、<InlineMath math="k - 1" /> 次以下で、すべての <InlineMath math="x_i" /> で <InlineMath math="g(x_i) = y_i = f(x_i)" /> を満たす。</p>
                <p className="mt-2"><InlineMath math="f - g" /> は、<InlineMath math="k - 1" /> 次以下で、<InlineMath math="k" /> 個の相異なる点で 0 になる。体の上の 0 でない <InlineMath math="d" /> 次多項式の根は、高々 <InlineMath math="d" /> 個なので、<InlineMath math="f - g = 0" />、すなわち <InlineMath math="f = g" /> である。よって、<InlineMath math="\displaystyle f(0) = g(0) = \sum_i y_i L_i(0)" /> で、<InlineMath math="\displaystyle L_i(0) = \prod_{j \ne i} x_j / (x_j - x_i)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この式を、先ほどの例の、3 人分の分け前で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-2 (3 つの分け前からの復元)">
                <p>分け前 <InlineMath math="(1, 8)" />、<InlineMath math="(3, 7)" />、<InlineMath math="(5, 1)" /> から、秘密を復元する。係数 <InlineMath math="\displaystyle L_i(0) = \prod_{j \ne i} x_j/(x_j - x_i)" /> は、</p>
                <BlockMath math="\begin{aligned} L_1(0) &= \frac{3 \cdot 5}{(3-1)(5-1)} = \frac{15}{8} \equiv 4, \\ L_3(0) &= \frac{1 \cdot 5}{(1-3)(5-3)} = \frac{5}{-4} \equiv 3, \\ L_5(0) &= \frac{1 \cdot 3}{(1-5)(3-5)} = \frac{3}{8} \equiv 11 \end{aligned}" />
                <p>である（<InlineMath math="8^{-1} \equiv 15" />、<InlineMath math="4^{-1} \equiv 13 \pmod{17}" />）。したがって、</p>
                <BlockMath math="f(0) = 8 \cdot 4 + 7 \cdot 3 + 1 \cdot 11 = 64 \equiv 13 \pmod{17}" />
                <p>で、秘密 13 が復元できた。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全秘匿性</h2>

            <p className="leading-relaxed">復元できるだけでは、秘密分散として不十分です。<InlineMath math="k - 1" /> 人が集まっても、秘密が分からないことが必要です。シャミアの方式は、この意味で完全で、計算量の仮定を、まったく必要としません。ワンタイムパッドと同じ、情報理論的な安全性です。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (k-1 個の分け前の秘匿性)">
                <p><InlineMath math="k - 1" /> 個の分け前 <InlineMath math="(x_1, y_1), \ldots, (x_{k-1}, y_{k-1})" />（<InlineMath math="x_i" /> は相異なり、0 でない）は、秘密 <InlineMath math="s" /> について、何の情報も与えない。すなわち、これらの分け前を見た後でも、<InlineMath math="s" /> は <InlineMath math="\mathbb{F}_p" /> の一様な元と、同じ確率で、どの値でもありうる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の候補 <InlineMath math="s' \in \mathbb{F}_p" /> を取る。<InlineMath math="k" /> 個の点 <InlineMath math="(0, s'), (x_1, y_1), \ldots, (x_{k-1}, y_{k-1})" /> は、<InlineMath math="x" /> 座標が相異なるので、Theorem 6.4-1 の証明の補間により、これらを通る <InlineMath math="k - 1" /> 次以下の多項式が、ちょうど 1 つ存在する。</p>
                <p className="mt-2">秘密が <InlineMath math="s'" /> のとき、分け前の多項式は、<InlineMath math="f(0) = s'" /> を満たす、<InlineMath math="p^{k-1}" /> 個の多項式から、一様に選ばれる。そのうち、観測した分け前と整合するのは、ちょうど 1 つである。この確率は、<InlineMath math="s'" /> によらず <InlineMath math="p^{-(k-1)}" /> で一定である。よって、観測の確率が、秘密の値に依存せず、分け前は <InlineMath math="s" /> について何の情報も与えない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-3 (2 つの分け前と 2 つの秘密の候補)">
                <p>Example 6.4-1 で、2 人が分け前 <InlineMath math="(1, 8)" />、<InlineMath math="(2, 6)" /> を持ち寄ったとする。秘密の候補 <InlineMath math="s' = 13" /> では、<InlineMath math="(0, 13), (1, 8), (2, 6)" /> を通る 2 次式は <InlineMath math="13 + 2x + 10x^2" /> である。</p>
                <p className="mt-2">別の候補 <InlineMath math="s' = 0" /> でも、<InlineMath math="(0, 0), (1, 8), (2, 6)" /> を通る 2 次式がある。<InlineMath math="ax + bx^2" /> とおくと、<InlineMath math="a + b = 8" />、<InlineMath math="2a + 4b = 6" /> から <InlineMath math="a = 13, b = 12" /> で、<InlineMath math="13x + 12x^2" /> である（確かめ：<InlineMath math="x = 1" /> で <InlineMath math="25 \equiv 8" />、<InlineMath math="x = 2" /> で <InlineMath math="74 \equiv 6" />）。2 つの分け前は、秘密が 13 でも 0 でも、同じように整合し、2 人には区別がつかない。</p>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つの重要な性質は、分け前が、加法と整合することです。分け前を、足してから復元すると、秘密の和が復元できます。これは、秘密を明かさないまま、秘密の和を計算する、多者間の計算の出発点です。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (加法準同型性)">
                <p>多項式 <InlineMath math="f, g" /> による、秘密 <InlineMath math="s, t" /> の分け前を、それぞれ <InlineMath math="(i, f(i))" />、<InlineMath math="(i, g(i))" /> とする。同じ番号の分け前を足した <InlineMath math="(i, f(i) + g(i))" /> は、秘密 <InlineMath math="s + t" /> の分け前になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h = f + g" /> は、<InlineMath math="k - 1" /> 次以下の多項式で、<InlineMath math="h(0) = f(0) + g(0) = s + t" /> である。分け前は <InlineMath math="h(i) = f(i) + g(i)" /> で、これは、<InlineMath math="h" /> の評価値である。したがって、Theorem 6.4-1 により、任意の <InlineMath math="k" /> 個から <InlineMath math="s + t" /> が復元できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 6.4-4 (分け前を足して和を復元する)">
                <p>別の秘密 <InlineMath math="t = 5" /> を、<InlineMath math="g(x) = 5 + 3x + 4x^2" /> で分けると、分け前は <InlineMath math="(1, 12)" />、<InlineMath math="(3, 16)" />、<InlineMath math="(5, 1)" /> である（それぞれ <InlineMath math="g(1) = 12" />、<InlineMath math="g(3) = 50 \equiv 16" />、<InlineMath math="g(5) = 120 \equiv 1" />）。</p>
                <p className="mt-2">各人が、2 つの分け前を足す。<InlineMath math="(1, 8 + 12) = (1, 3)" />、<InlineMath math="(3, 7 + 16) = (3, 6)" />、<InlineMath math="(5, 1 + 1) = (5, 2)" /> となる。Example 6.4-2 の係数 <InlineMath math="4, 3, 11" /> で、<InlineMath math="3 \cdot 4 + 6 \cdot 3 + 2 \cdot 11 = 52 \equiv 1 \pmod{17}" />。これは <InlineMath math="13 + 5 = 18 \equiv 1" /> に一致する。個々の秘密を知らずに、和が求まった。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="検証可能秘密分散と、多者間計算">
                <p>シャミアの方式は、分け前を配る人（ディーラー）が正直であることを、仮定しています。ディーラーが、一貫しない分け前を配ると、復元できなくなります。この問題に対して、分け前の正しさを、コミットメント（次の節）を使って検証する、検証可能秘密分散（VSS）があります。</p>
                <p className="mt-2">加法準同型性は、多者間の安全な計算（secure multi-party computation）の基礎です。複数の人が、それぞれの入力を秘密分散して、分け前のまま、加算や乗算を行い、最後に結果だけを復元します。電子投票や、データを明かさずに共同で統計を取る応用があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、シャミアの秘密分散の構成と、復元可能性、完全秘匿性を証明しました。次の節では、値を隠して約束する、コミットメントスキームを扱います。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="k" />-out-of-<InlineMath math="n" /> 秘密分散は、任意の <InlineMath math="k" /> 個から復元でき、<InlineMath math="k - 1" /> 個では何も分からない（Definition 6.4-1）。</li>
                    <li>シャミアの方式は、<InlineMath math="k - 1" /> 次式の定数項に秘密を置き、ラグランジュ補間で復元する（Theorem 6.4-1）。</li>
                    <li><InlineMath math="k - 1" /> 個の分け前は、秘密の候補のどれとも整合し、情報を与えない（Theorem 6.4-2）。</li>
                    <li>同じ番号の分け前を足すと、秘密の和の分け前になる（Proposition 6.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
