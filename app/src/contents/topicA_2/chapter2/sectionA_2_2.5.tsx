import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BellNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§1.4 では、集合 <InlineMath math="[n]" /> をちょうど <InlineMath math="k" /> 個のブロックに分ける方法の数 <InlineMath math="S(n,k)" /> を考えました。ブロックの個数を決めずに、分割の総数を数えたものがベル数です。<InlineMath math="n" /> 人を、人数も組の数も自由にグループに分ける方法の数と言ってもかまいません。</p>

            <p className="leading-relaxed">ベル数には二項係数を使った漸化式があり、これは前の節の二項畳み込みの形をしています。そこで指数型母関数を使うと、漸化式は母関数についての微分方程式になります。この節の目標は、その微分方程式を解いて、ベル数の指数型母関数が <InlineMath math="e^{e^x - 1}" /> という形になることを証明することです。</p>

            <p className="leading-relaxed">そのためには、形式的冪級数に別の級数を代入する操作（合成）と、その微分の公式（連鎖律）が必要になります。これらを、収束を使わずに準備します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベル数と漸化式</h2>

            <p className="leading-relaxed">まず定義と最初の値を確認します。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (ベル数)">
                <p><InlineMath math="[n]" /> の分割の総数を <b>ベル数（Bell number）</b>といい、<InlineMath math="B_n" /> と書く。第2種スターリング数を使うと次のように書ける。<InlineMath math="B_0 = 1" /> である。</p>
                <BlockMath math="B_n = \sum_{k=0}^{n}S(n, k)" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (最初の値)">
                <p><InlineMath math="[3]" /> の分割は <InlineMath math="\{1,2,3\}" />、<InlineMath math="\{1\}\{2,3\}" />、<InlineMath math="\{2\}\{1,3\}" />、<InlineMath math="\{3\}\{1,2\}" />、<InlineMath math="\{1\}\{2\}\{3\}" /> の5個で、<InlineMath math="B_3 = 5" /> である。<InlineMath math="B_4 = S(4,1) + S(4,2) + S(4,3) + S(4,4) = 1 + 7 + 6 + 1 = 15" /> である。最初の値は次のとおりである。</p>
                <BlockMath math="B_0, B_1, \ldots, B_5 = 1, 1, 2, 5, 15, 52" />
            </ContentBox>

            <p className="leading-relaxed">ベル数を順に計算するには、スターリング数を経由しなくても、次の漸化式が使えます。最後の元がどのブロックに入るかに注目します。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (ベル数の漸化式)">
                <p><InlineMath math="n \ge 0" /> に対して、次が成り立つ。</p>
                <BlockMath math="B_{n+1} = \sum_{k=0}^{n}\binom{n}{k}B_k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n+1]" /> の分割を、元 <InlineMath math="n+1" /> を含むブロック <InlineMath math="B" /> で分類する。<InlineMath math="B \setminus \{n+1\}" /> は <InlineMath math="[n]" /> の部分集合で、その大きさを <InlineMath math="n - k" /> とする。残りの <InlineMath math="k" /> 個の元は、<InlineMath math="B" /> 以外のブロックに任意に分割され、その方法は <InlineMath math="B_k" /> 通りである。<InlineMath math="B \setminus \{n+1\}" /> の選び方は <InlineMath math="\binom{n}{n-k} = \binom{n}{k}" /> 通りなので、和の法則と積の法則より等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式を使うと、小さいほうからベル数を順に計算できます。</p>

            <ContentBox type="example" title={<span>Example 2.5-2 (<InlineMath math="B_4" /> と <InlineMath math="B_5" /> の計算)</span>}>
                <p>漸化式で <InlineMath math="n = 3" /> と <InlineMath math="n = 4" /> とすると、次のようになり、Example 2.5-1 の値と一致する。</p>
                <BlockMath math="\begin{aligned} B_4 &= 1 \cdot 1 + 3 \cdot 1 + 3 \cdot 2 + 1 \cdot 5 = 15, \\ B_5 &= 1 + 4 + 12 + 20 + 15 = 52 \end{aligned}" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベル数の指数型母関数</h2>

            <p className="leading-relaxed">漸化式の右辺は、数列 <InlineMath math="(B_k)" /> と数列 <InlineMath math="(1)" /> の二項畳み込みです。左辺の <InlineMath math="B_{n+1}" /> は、指数型母関数では微分に対応します。実際、<InlineMath math="\displaystyle \hat{A} = \sum a_n x^n/n!" /> の形式微分は <InlineMath math="\displaystyle \sum a_{n+1}x^n/n!" /> です。こうして母関数の微分方程式が得られます。その解を書くために、級数への代入を定義します。</p>

            <ContentBox type="definition" title="Definition 2.5-2 (級数の合成)">
                <p>形式的冪級数 <InlineMath math="\displaystyle A = \sum_k a_k x^k" /> と、定数項が <InlineMath math="0" /> の形式的冪級数 <InlineMath math="F" /> に対して、<InlineMath math="A" /> に <InlineMath math="F" /> を代入した級数 <InlineMath math="A(F)" /> を、次で定める。</p>
                <BlockMath math="A(F) = \sum_{k \ge 0}a_k F^k" />
                <p><InlineMath math="F^k" /> の項は <InlineMath math="x^k" /> 以上の次数しかもたないので、<InlineMath math="A(F)" /> の <InlineMath math="x^n" /> の係数は有限和 <InlineMath math="\displaystyle \sum_{k \le n}a_k F^k" /> の係数として決まる。<InlineMath math="A = e^x" /> のとき、<InlineMath math="A(F)" /> を <InlineMath math="e^F" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.5-3 (<InlineMath math="e^{e^x - 1}" /> の最初の係数)</span>}>
                <p><InlineMath math="F = e^x - 1 = x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots" /> とする。<InlineMath math="x^3" /> までを求めるには、<InlineMath math="e^F = 1 + F + F^2/2 + F^3/6 + \cdots" /> の最初の4項でよい。<InlineMath math="F^2 = x^2 + x^3 + \cdots" />、<InlineMath math="F^3 = x^3 + \cdots" /> なので、次を得る。</p>
                <BlockMath math="\begin{aligned} e^{e^x - 1} &= 1 + x + \Bigl(\frac{1}{2} + \frac{1}{2}\Bigr)x^2 \\ &\quad + \Bigl(\frac{1}{6} + \frac{1}{2} + \frac{1}{6}\Bigr)x^3 + \cdots \\ &= 1 + x + x^2 + \frac{5}{6}x^3 + \cdots \end{aligned}" />
                <p>係数に <InlineMath math="n!" /> を掛けると <InlineMath math="1, 1, 2, 5" /> で、<InlineMath math="B_0, \ldots, B_3" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">例の一致がすべての係数で成り立つことを示すために、合成の微分の公式を準備します。関数の場合の連鎖律と同じ形ですが、証明は係数の計算だけで行います。</p>

            <ContentBox type="lemma" title="Lemma 2.5-1 (連鎖律)">
                <p>形式的冪級数 <InlineMath math="A" /> と、定数項が <InlineMath math="0" /> の形式的冪級数 <InlineMath math="F" /> に対して、次が成り立つ。</p>
                <BlockMath math="\bigl(A(F)\bigr)' = A'(F)\,F'" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="k \ge 1" /> で <InlineMath math="(F^k)' = kF^{k-1}F'" /> を <InlineMath math="k" /> に関する帰納法で示す。<InlineMath math="k = 1" /> は明らかで、<InlineMath math="k" /> で成り立てば、積の法則（Proposition 2.1-3）より <InlineMath math="(F^{k+1})' = (F^k)'F + F^kF' = (k+1)F^kF'" /> である。</p>
                <p className="mt-2">次に <InlineMath math="x^n" /> の係数を比べる。<InlineMath math="(A(F))'" /> の <InlineMath math="x^n" /> の係数は、<InlineMath math="A(F)" /> の <InlineMath math="x^{n+1}" /> の係数で決まり、それは有限和 <InlineMath math="\displaystyle P = \sum_{k \le n+1}a_kF^k" /> の係数に等しい。よって</p>
                <BlockMath math="[x^n]\bigl(A(F)\bigr)' = [x^n]P' = [x^n]\sum_{k=1}^{n+1}k a_k F^{k-1}F'" />
                <p>である。<InlineMath math="k > n + 1" /> の項 <InlineMath math="ka_kF^{k-1}F'" /> は <InlineMath math="x^{n+1}" /> 以上の次数しかもたないので、和を <InlineMath math="k" /> 全体に広げても <InlineMath math="x^n" /> の係数は変わらない。広げた和は <InlineMath math="A'(F)F'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで主定理を証明できます。方針は、ベル数の指数型母関数と <InlineMath math="e^{e^x - 1}" /> が、同じ微分方程式と同じ定数項をもつことを示し、その方程式の解が1つしかないことを使うことです。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (ベル数の指数型母関数)">
                <p>ベル数の指数型母関数について、次が成り立つ。</p>
                <BlockMath math="\hat{B}(x) = \sum_{n \ge 0}B_n\frac{x^n}{n!} = e^{e^x - 1}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \hat{B}' = \sum_n B_{n+1}x^n/n!" /> であり、Theorem 2.5-1 と Proposition 2.4-2 より、これは <InlineMath math="e^x" />（数列 <InlineMath math="(1)" /> の指数型母関数）と <InlineMath math="\hat{B}" /> の積である。よって <InlineMath math="\hat{B}' = e^x\hat{B}" />、<InlineMath math="\hat{B}(0) = B_0 = 1" /> である。</p>
                <p className="mt-2">一方 <InlineMath math="E = e^{e^x - 1}" /> とおく。<InlineMath math="e^x" /> の形式微分は係数を比べると <InlineMath math="e^x" /> 自身である。Lemma 2.5-1 を <InlineMath math="A = e^x" />、<InlineMath math="F = e^x - 1" /> に使うと、<InlineMath math="E' = e^{F}F' = E\,e^x" /> を得る。定数項は <InlineMath math="E(0) = 1" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="Y' = e^xY" /> と <InlineMath math="Y(0) = 1" /> をみたす級数 <InlineMath math="\displaystyle Y = \sum y_n x^n" /> はただ1つであることを示す。<InlineMath math="x^n" /> の係数を比べると、次が成り立つ。</p>
                <BlockMath math="(n+1)\,y_{n+1} = \sum_{k=0}^{n}\frac{y_k}{(n-k)!}" />
                <p>よって <InlineMath math="y_0 = 1" /> から <InlineMath math="y_1, y_2, \ldots" /> が順に決まる。<InlineMath math="\hat{B}" /> と <InlineMath math="E" /> はともにこの条件をみたすので、等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の係数を、Example 2.5-3 より1つ先の <InlineMath math="x^4" /> まで計算して確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.5-4 (<InlineMath math="x^4" /> の係数)</span>}>
                <p><InlineMath math="F = x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \cdots" /> の冪の <InlineMath math="x^4" /> の係数は、<InlineMath math="F" /> で <InlineMath math="\frac{1}{24}" />、<InlineMath math="F^2" /> で <InlineMath math="\frac{1}{4} + \frac{1}{3} = \frac{7}{12}" />、<InlineMath math="F^3" /> で <InlineMath math="\frac{3}{2}" />、<InlineMath math="F^4" /> で <InlineMath math="1" /> である。よって <InlineMath math="e^F" /> の <InlineMath math="x^4" /> の係数は次のとおりである。</p>
                <BlockMath math="\frac{1}{24} + \frac{7}{24} + \frac{1}{4} + \frac{1}{24} = \frac{15}{24}" />
                <p><InlineMath math="4! = 24" /> を掛けると <InlineMath math="B_4 = 15" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ考え方で、ブロックの個数 <InlineMath math="k" /> を固定した場合の指数型母関数も求まります。こちらは微分方程式を使わず、§1.1 の全射の個数の公式から直接導けます。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (スターリング数の指数型母関数)">
                <p><InlineMath math="k \ge 0" /> を固定すると、次が成り立つ。</p>
                <BlockMath math="\sum_{n \ge 0}S(n,k)\frac{x^n}{n!} = \frac{(e^x - 1)^k}{k!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理と Proposition 2.4-1（<InlineMath math="(e^x)^j = e^{jx}" />）より、次が成り立つ。</p>
                <BlockMath math="(e^x - 1)^k = \sum_{j=0}^{k}\binom{k}{j}(-1)^{k-j}e^{jx}" />
                <p>右辺の <InlineMath math="x^n/n!" /> の係数は <InlineMath math="\displaystyle \sum_j (-1)^{k-j}\binom{k}{j}j^n" /> で、<InlineMath math="j" /> を <InlineMath math="k - j" /> に置き換えると、Theorem 1.1-2 の全射の個数の式になる。Theorem 1.4-4 (1) より、それは <InlineMath math="k!\,S(n,k)" /> である。両辺を <InlineMath math="k!" /> で割って主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系の式を、小さな <InlineMath math="k" /> で具体的に展開してみます。</p>

            <ContentBox type="example" title={<span>Example 2.5-5 (<InlineMath math="k = 2" /> の場合)</span>}>
                <p><InlineMath math="(e^x - 1)^2/2 = (e^{2x} - 2e^x + 1)/2" /> なので、<InlineMath math="n \ge 1" /> で次を得る。</p>
                <BlockMath math="S(n, 2) = \frac{2^n - 2}{2} = 2^{n-1} - 1" />
                <p><InlineMath math="n = 4" /> では <InlineMath math="S(4,2) = 7" /> で、Example 1.4-4 と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">分割をブロックの個数で分けて数えた結果を足し合わせると、ベル数の母関数に戻るはずです。</p>

            <ContentBox type="remark" title="指数公式">
                <p>Corollary 2.5-1 をすべての <InlineMath math="k" /> について足すと、<InlineMath math="\displaystyle \sum_k (e^x - 1)^k/k! = e^{e^x - 1}" /> となり、Theorem 2.5-2 の別証明になります。これは、「分割とは空でないブロックの集まりであり、1つのブロック（空でない集合）の指数型母関数が <InlineMath math="e^x - 1" /> である」ことの反映です。一般に、連結な部分の集まりとして作られるラベル付き構造の指数型母関数は、連結な部分の指数型母関数 <InlineMath math="\hat{C}" /> を使って <InlineMath math="e^{\hat{C}}" /> と書けます。これを指数公式（exponential formula）といい、置換をサイクルの集まりとみる見方などにも使われます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ベル数の漸化式から指数型母関数の微分方程式を導き、合成と連鎖律を準備して、その解が <InlineMath math="e^{e^x - 1}" /> であることを証明しました。次の節では、同じく微分方程式を使って、交互順列の個数の指数型母関数が三角関数の正割と正接で表されることを示します。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベル数 <InlineMath math="B_n" /> は <InlineMath math="[n]" /> の分割の総数で、<InlineMath math="\displaystyle B_{n+1} = \sum_k\binom{n}{k}B_k" /> をみたす</li>
                    <li>定数項が <InlineMath math="0" /> の級数は代入でき、連鎖律 <InlineMath math="(A(F))' = A'(F)F'" /> が成り立つ</li>
                    <li>ベル数の指数型母関数は <InlineMath math="e^{e^x - 1}" /> で、微分方程式 <InlineMath math="Y' = e^xY" /> の解の一意性から示される</li>
                    <li><InlineMath math="k" /> を固定した <InlineMath math="S(n,k)" /> の指数型母関数は <InlineMath math="(e^x - 1)^k/k!" /> である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
