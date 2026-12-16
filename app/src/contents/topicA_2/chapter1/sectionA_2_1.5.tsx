import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_5_1 } from '../figures/Figures';

export default function IntegerPartitions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、集合 <InlineMath math="[n]" /> をブロックに分けました。この節では、集合ではなく整数 <InlineMath math="n" /> そのものを、正の整数の和に分ける方法を数えます。たとえば <InlineMath math="4" /> は、<InlineMath math="4" />、<InlineMath math="3 + 1" />、<InlineMath math="2 + 2" />、<InlineMath math="2 + 1 + 1" />、<InlineMath math="1 + 1 + 1 + 1" /> の5通りに分けられます。和の順序は区別しません。</p>

            <p className="leading-relaxed">集合の分割では元に名前がありましたが、整数の分割では <InlineMath math="1" /> の1つ1つに区別がありません。そのため、二項係数のような簡単な公式はなく、分割の個数 <InlineMath math="p(n)" /> は意外なほど扱いにくい数です。</p>

            <p className="leading-relaxed">この節では、分割をヤング図形という箱の図で表し、図を転置するだけで分割どうしの等式が証明できることを見ます。最後に、分割の個数を多項式の積の係数として表し、第2章の母関数につなげます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整数の分割とヤング図形</h2>

            <p className="leading-relaxed">和の順序を区別しないので、部分を大きい順に並べた列で分割を表すことにします。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (整数の分割と分割数)">
                <p>正の整数の列 <InlineMath math="\lambda = (\lambda_1, \lambda_2, \ldots, \lambda_\ell)" /> で、</p>
                <BlockMath math="\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_\ell, \qquad \lambda_1 + \cdots + \lambda_\ell = n" />
                <p>をみたすものを <InlineMath math="n" /> の <b>分割（partition）</b>といい、<InlineMath math="\lambda \vdash n" /> と書く。各 <InlineMath math="\lambda_i" /> を <b>部分（part）</b>、<InlineMath math="\ell" /> を部分の個数という。<InlineMath math="n" /> の分割の個数を <b>分割数</b>といい、<InlineMath math="p(n)" /> と書く。<InlineMath math="p(0) = 1" />（空の列だけ）とする。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.5-1 (<InlineMath math="5" /> の分割)</span>}>
                <p><InlineMath math="5" /> の分割は次の7個で、<InlineMath math="p(5) = 7" /> である。</p>
                <BlockMath math="\begin{aligned} &(5),\ (4,1),\ (3,2),\ (3,1,1), \\ &(2,2,1),\ (2,1,1,1),\ (1,1,1,1,1) \end{aligned}" />
            </ContentBox>

            <p className="leading-relaxed">分割を目で見えるようにするのが、ヤング図形です。部分を箱の個数とする行を、上から順に左詰めで並べます。こうすると、行で読むか列で読むかの2通りの読み方ができます。</p>

            <ContentBox type="definition" title="Definition 1.5-2 (ヤング図形と共役な分割)">
                <p>分割 <InlineMath math="\lambda = (\lambda_1, \ldots, \lambda_\ell)" /> に対して、第 <InlineMath math="i" /> 行に <InlineMath math="\lambda_i" /> 個の正方形の箱を左詰めに並べた図を、<InlineMath math="\lambda" /> の <b>ヤング図形（Young diagram）</b>という（箱の代わりに点を並べたものはフェラーズ図形（Ferrers diagram）と呼ばれる）。</p>
                <p className="mt-2">ヤング図形を左上から右下への対角線で折り返した図の、各行の箱の個数を並べた分割を、<InlineMath math="\lambda" /> の <b>共役（conjugate）</b>な分割といい、<InlineMath math="\lambda'" /> と書く。<InlineMath math="\lambda'_j" /> は <InlineMath math="\lambda" /> のヤング図形の第 <InlineMath math="j" /> 列の箱の個数、すなわち <InlineMath math="\lambda_i \ge j" /> となる <InlineMath math="i" /> の個数である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.5-2 (<InlineMath math="(4,2,1)" /> の共役)</span>}>
                <p><InlineMath math="\lambda = (4,2,1) \vdash 7" /> のヤング図形は、上から4個、2個、1個の箱の行である。列ごとに数えると、第1列が3個、第2列が2個、第3列と第4列が1個ずつなので、<InlineMath math="\lambda' = (3,2,1,1)" /> である。<InlineMath math="(\lambda')' = \lambda" /> も確かめられる。</p>
            </ContentBox>

            <Figure label="Figure 1.5-1" caption={<>Example 1.5-2 の分割 <InlineMath math="(4,2,1)" />（左）と、対角線で折り返した共役な分割 <InlineMath math="(3,2,1,1)" />（右）のヤング図形</>}>
                <Fig1_5_1 />
            </Figure>

            <p className="leading-relaxed">図から分かるように、共役をとると、部分の個数（行の数）と最大の部分（第1行の長さ）が入れ替わります。共役を2回とると元に戻るので、共役は分割の集合の上の全単射です。これを使うと、次の命題がすぐに証明できます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (部分の個数と最大の部分)">
                <p><InlineMath math="n" /> の分割のうち、部分の個数が <InlineMath math="k" /> 以下のものの個数と、最大の部分が <InlineMath math="k" /> 以下のものの個数は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda" /> の部分の個数はヤング図形の行の数で、これは <InlineMath math="\lambda'" /> の第1行の長さ、すなわち <InlineMath math="\lambda'" /> の最大の部分である。よって共役をとる写像 <InlineMath math="\lambda \mapsto \lambda'" /> は、部分が <InlineMath math="k" /> 個以下の分割を、最大の部分が <InlineMath math="k" /> 以下の分割に写す。<InlineMath math="(\lambda')' = \lambda" /> なので、これは全単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">共役をとると、部分の個数と最大の部分の役割が入れ替わります。小さな場合で、実際に対応を見ておきます。</p>

            <ContentBox type="example" title={<span>Example 1.5-3 (<InlineMath math="n = 5" />, <InlineMath math="k = 2" /> の確認)</span>}>
                <p>部分が2個以下の <InlineMath math="5" /> の分割は <InlineMath math="(5), (4,1), (3,2)" /> の3個である。最大の部分が2以下のものは <InlineMath math="(2,2,1), (2,1,1,1), (1,1,1,1,1)" /> の3個で、それぞれ順に前者の共役になっている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分割と母関数の接続</h2>

            <p className="leading-relaxed">分割には、一見無関係な2種類の制限が同じ個数を与えるという、不思議な等式がたくさんあります。最も古いものは、オイラーが示した次の定理です。<InlineMath math="6" /> の分割で確かめると、相異なる部分への分割も、奇数の部分への分割も、どちらも4個になります。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (オイラーの分割定理)">
                <p><InlineMath math="n" /> の分割のうち、部分がすべて相異なるものの個数と、部分がすべて奇数であるものの個数は等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正の整数は、奇数と <InlineMath math="2" /> の冪（べき）の積 <InlineMath math="o \cdot 2^a" />（<InlineMath math="o" /> は奇数、<InlineMath math="a \ge 0" />）にただ1通りに書ける。また正の整数は、相異なる <InlineMath math="2" /> の冪の和にただ1通りに書ける（2進法による表し方）。この2つを使って全単射を作る（グレイシャーの全単射）。</p>
                <p className="mt-2">部分がすべて奇数の分割で、奇数 <InlineMath math="o" /> が <InlineMath math="m_o" /> 回現れるとする。<InlineMath math="m_o = 2^{a_1} + \cdots + 2^{a_r}"/>（<InlineMath math="a_1 > \cdots > a_r" />）と2進法で書き、<InlineMath math="m_o" /> 個の <InlineMath math="o" /> を <InlineMath math="o \cdot 2^{a_1}, \ldots, o \cdot 2^{a_r}" /> の <InlineMath math="r" /> 個の部分に置き換える。和は変わらない。これをすべての <InlineMath math="o" /> について行うと、部分 <InlineMath math="o \cdot 2^a" /> は <InlineMath math="(o, a)" /> の組ごとに高々1回しか現れず、上の一意性からすべて相異なる。</p>
                <p className="mt-2">逆に、部分が相異なる分割の各部分を <InlineMath math="o \cdot 2^a" /> と書き、同じ <InlineMath math="o" /> をもつ部分 <InlineMath math="o \cdot 2^{a_1}, \ldots, o \cdot 2^{a_r}" /> を、<InlineMath math="o" /> を <InlineMath math="2^{a_1} + \cdots + 2^{a_r}" /> 個並べたものに置き換えると、部分がすべて奇数の分割になる。2進法の表し方の一意性より、2つの操作は互いに逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の全単射は、奇数の部分を2の冪ごとにまとめるものでした。<InlineMath math="n = 6" /> で対応を書き出してみます。</p>

            <ContentBox type="example" title={<span>Example 1.5-4 (<InlineMath math="n = 6" /> の場合)</span>}>
                <p>部分がすべて奇数の <InlineMath math="6" /> の分割と、それにグレイシャーの全単射で対応する分割は次のとおりである。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="(5,1) \mapsto (5,1)" /></li>
                    <li><InlineMath math="(3,3) \mapsto (6)" />（<InlineMath math="3" /> が2個、<InlineMath math="2 = 2^1" />）</li>
                    <li><InlineMath math="(3,1,1,1) \mapsto (3,2,1)" />（<InlineMath math="1" /> が3個、<InlineMath math="3 = 2^1 + 2^0" />）</li>
                    <li><InlineMath math="(1,1,1,1,1,1) \mapsto (4,2)" />（<InlineMath math="6 = 2^2 + 2^1" />）</li>
                </ul>
                <p>右側の4個が、部分が相異なる <InlineMath math="6" /> の分割のすべてである。</p>
            </ContentBox>

            <p className="leading-relaxed">オイラー自身は、この定理を全単射ではなく、無限積の等式として証明しました。その考え方の出発点が、分割の個数を多項式の積の係数として読むことです。<InlineMath math="1 + x^k + x^{2k} + \cdots" /> の項 <InlineMath math="x^{jk}" /> を選ぶことを、「部分 <InlineMath math="k" /> を <InlineMath math="j" /> 個使う」ことと読みます。</p>

            <ContentBox type="proposition" title="Proposition 1.5-2 (分割数を多項式の係数で表す)">
                <p><InlineMath math="n \ge 0" />、<InlineMath math="m \ge 1" /> とする。<InlineMath math="n" /> の分割のうち、部分がすべて <InlineMath math="m" /> 以下のものの個数は、次の多項式の <InlineMath math="x^n" /> の係数に等しい。ここで <InlineMath math="\lfloor n/k \rfloor" /> は <InlineMath math="n/k" /> 以下の最大の整数を表す（床関数）。</p>
                <BlockMath math="\prod_{k=1}^{m}\bigl(1 + x^k + x^{2k} + \cdots + x^{k\lfloor n/k\rfloor}\bigr)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>部分がすべて <InlineMath math="m" /> 以下の分割は、各 <InlineMath math="k \in [m]" /> を部分として何回使うかを表す非負整数の組 <InlineMath math="(j_1, \ldots, j_m)" /> で、<InlineMath math="1 \cdot j_1 + 2 \cdot j_2 + \cdots + m \cdot j_m = n" /> をみたすものと1対1に対応する。このとき <InlineMath math="k j_k \le n" /> なので <InlineMath math="j_k \le \lfloor n/k \rfloor" /> である。</p>
                <p className="mt-2">一方、積を展開すると、各因子 <InlineMath math="k" /> から項 <InlineMath math="x^{k j_k}" />（<InlineMath math="0 \le j_k \le \lfloor n/k \rfloor" />）を1つずつ選んで掛けた項の和になり、その項は <InlineMath math="x^{j_1 + 2j_2 + \cdots + m j_m}" /> である。よって <InlineMath math="x^n" /> の係数は、上の条件をみたす組の個数に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積を展開したときの係数が、分割の個数になっていることを、小さな数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 1.5-5 (<InlineMath math="m = 2" />, <InlineMath math="n = 4" />)</span>}>
                <p>多項式は <InlineMath math="(1 + x + x^2 + x^3 + x^4)(1 + x^2 + x^4)" /> である。<InlineMath math="x^4" /> を作る選び方は、<InlineMath math="x^4 \cdot 1" />、<InlineMath math="x^2 \cdot x^2" />、<InlineMath math="1 \cdot x^4" /> の3通りで、係数は <InlineMath math="3" /> である。これらはそれぞれ、分割 <InlineMath math="(1,1,1,1)" />、<InlineMath math="(2,1,1)" />、<InlineMath math="(2,2)" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">この命題で <InlineMath math="m \ge n" /> とすれば、部分の大きさの制限はなくなり、係数は <InlineMath math="p(n)" /> そのものになります。ただし、<InlineMath math="n" /> ごとに別の多項式を用意するのは不便です。すべての <InlineMath math="n" /> をまとめて扱うには、因子を無限に続けた <InlineMath math="(1 + x^k + x^{2k} + \cdots)" /> の無限積を考えたくなります。それを正確に扱う枠組みが、第2章の形式的冪級数（けいしきてきべききゅうすう）です。</p>

            <ContentBox type="remark" title="分割数の増え方">
                <p>分割数は <InlineMath math="p(10) = 42" />、<InlineMath math="p(100) = 190569292" /> と急速に増えます。ハーディとラマヌジャンは1918年に、<InlineMath math="n" /> が大きいとき <InlineMath math="p(n)" /> がおよそ <InlineMath math="\dfrac{1}{4n\sqrt{3}}e^{\pi\sqrt{2n/3}}" /> であることを示しました。単純な数え上げの量の振る舞いに <InlineMath math="\pi" /> と <InlineMath math="e" /> が現れるのは驚くべきことで、母関数を解析的に調べることで得られた結果です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、整数の分割をヤング図形で表し、共役によってオイラーの定理と同じ種類の等式が示せることを見ました。また、分割の個数が多項式の積の係数として読めることを確かめました。ヤング図形は、第6章で対称群の表現論とつながる重要な対象として再び登場します。これで第1章を終え、次の章では数列全体を1つの級数にまとめる母関数を学びます。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> の分割は部分を大きい順に並べた列で、その個数が分割数 <InlineMath math="p(n)" /> である</li>
                    <li>ヤング図形を折り返すと共役な分割が得られ、部分の個数と最大の部分が入れ替わる</li>
                    <li>相異なる部分への分割と奇数の部分への分割は同数である（オイラーの分割定理）</li>
                    <li>部分が <InlineMath math="m" /> 以下の分割の個数は、多項式 <InlineMath math="\displaystyle \prod_{k \le m}(1 + x^k + x^{2k} + \cdots)" /> の係数である</li>
                </ul>
            </ContentBox>
        </section>
    );
}
