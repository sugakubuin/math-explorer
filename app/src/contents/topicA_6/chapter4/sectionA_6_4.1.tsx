import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CyclicCodeDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 2 章の線形符号は、符号化は行列の積、復号はシンドロームの表引きで行えました。しかし、符号が大きくなると、行列も表も大きくなり、扱いにくくなります。そこで、符号にもう 1 つの構造、「巡回的」という性質を入れます。符号語の成分を、左右に順に回しても、また符号語になる、という性質です。この性質があると、符号の構造を、1 つの多項式だけで書き表せて、符号化も復号も、簡単な回路で実現できます。</p>

            <p className="leading-relaxed">この節では、巡回符号を定め、符号語を多項式に対応させることで、巡回符号が、多項式環の剰余環のイデアルとみなせることを示します。環とイデアルの基本は、環論で学んだ内容を使います。以後、<InlineMath math="\mathbb{F}_q" /> 上の多項式環を <InlineMath math="\mathbb{F}_q[x]" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回符号</h2>

            <p className="leading-relaxed">長さ <InlineMath math="n" /> の語を、輪の形に並べたものと考え、1 つ右へ回す操作を、巡回シフトといいます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (巡回シフトと巡回符号)">
                <p>語 <InlineMath math="c = (c_0, c_1, \ldots, c_{n-1}) \in \mathbb{F}_q^n" /> に対し、</p>
                <BlockMath math="\sigma(c) = (c_{n-1}, c_0, c_1, \ldots, c_{n-2})" />
                <p>を、<InlineMath math="c" /> の<b>巡回シフト（cyclic shift）</b>という。線形符号 <InlineMath math="C \subseteq \mathbb{F}_q^n" /> が、すべての <InlineMath math="c \in C" /> について <InlineMath math="\sigma(c) \in C" /> を満たすとき、<InlineMath math="C" /> を<b>巡回符号（cyclic code）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (巡回符号の例と反例)">
                <p>長さ 3 の偶数重み符号 <InlineMath math="\{000, 011, 101, 110\}" /> は、<InlineMath math="011 \to 101 \to 110 \to 011" /> と巡回するので、巡回符号である。繰り返し符号 <InlineMath math="\{000, 111\}" /> も巡回符号である。</p>
                <p className="mt-2"><InlineMath math="\{000, 100, 011, 111\}" /> は、和で閉じた線形符号であるが、<InlineMath math="100" /> の巡回シフト <InlineMath math="010" /> が符号語でないので、巡回符号ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">巡回符号であることは、線形空間の基底について確かめれば十分です。基底の各元のシフトが符号に入っていれば、その一次結合のシフトも、シフトが線形写像なので、符号に入るからです。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (基底による判定)">
                <p>線形符号 <InlineMath math="C" /> が巡回符号であるための必要十分条件は、<InlineMath math="C" /> のある基底の各元 <InlineMath math="b" /> について、<InlineMath math="\sigma(b) \in C" /> となることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は定義から明らかである。十分性を示す。<InlineMath math="\sigma" /> は線形写像である（成分を並べ替えるだけ）。<InlineMath math="c \in C" /> を基底の一次結合 <InlineMath math="c = \sum a_i b_i" /> と書くと、<InlineMath math="\sigma(c) = \sum a_i \sigma(b_i)" /> で、各 <InlineMath math="\sigma(b_i) \in C" /> なので、<InlineMath math="\sigma(c) \in C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長さ 7 の 2 元符号で、1 つの語から出発して、その巡回シフトのすべてで張った空間を作ってみましょう。</p>

            <ContentBox type="example" title="Example 4.1-2 (1 つの語とその巡回シフトで張られる符号)">
                <p>語 <InlineMath math="1101000" /> の巡回シフトは、<InlineMath math="0110100, 0011010, 0001101, 1000110, 0100011, 1010001" /> である。最初の 4 つ <InlineMath math="1101000, 0110100, 0011010, 0001101" /> は一次独立で、残りの 3 つは、それらの一次結合になる（たとえば <InlineMath math="1000110 = 1101000 + 0110100 + 0011010" /> である）。この 4 つで張られる 4 次元の空間は、巡回符号で、<InlineMath math="[7, 4]" /> の符号である。</p>
                <p className="mt-2">この符号は、§4.2 で、ハミング符号の巡回形であることがわかる。零でない符号語の重みは 3、4、7 のみで、重みの分布は <InlineMath math="A_0 = 1, A_3 = 7, A_4 = 7, A_7 = 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多項式表示とイデアル</h2>

            <p className="leading-relaxed">巡回シフトを、多項式の言葉で表すと、驚くほど簡単になります。語 <InlineMath math="(c_0, \ldots, c_{n-1})" /> を、多項式 <InlineMath math="c_0 + c_1 x + \cdots + c_{n-1} x^{n-1}" /> に対応させます。このとき、巡回シフトは、<InlineMath math="x" /> をかけて、<InlineMath math="x^n = 1" /> とみなす操作になります。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (多項式表示)">
                <p>語 <InlineMath math="c = (c_0, \ldots, c_{n-1}) \in \mathbb{F}_q^n" /> に、多項式 <InlineMath math="\displaystyle c(x) = \sum_{i=0}^{n-1} c_i x^i" /> を対応させる。この対応は、<InlineMath math="\mathbb{F}_q^n" /> と、次数が <InlineMath math="n" /> 未満の多項式全体の間の全単射であり、剰余環</p>
                <BlockMath math="R_n = \mathbb{F}_q[x] / (x^n - 1)" />
                <p>の元と同一視できる。<InlineMath math="R_n" /> は、<InlineMath math="\mathbb{F}_q" /> 上の <InlineMath math="n" /> 次元ベクトル空間であり、環でもある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (巡回シフトは x 倍)">
                <p><InlineMath math="n = 7" />、<InlineMath math="q = 2" /> で、語 <InlineMath math="1101000" /> は <InlineMath math="1 + x + x^3" /> に対応する。<InlineMath math="x" /> をかけると <InlineMath math="x + x^2 + x^4" />、すなわち語 <InlineMath math="0110100" /> で、これは <InlineMath math="1101000" /> の巡回シフトである。</p>
                <p className="mt-2">最後の成分が 1 の語 <InlineMath math="0001101" />（<InlineMath math="x^3 + x^4 + x^6" />）に <InlineMath math="x" /> をかけると <InlineMath math="x^4 + x^5 + x^7" /> となり、<InlineMath math="R_7" /> では <InlineMath math="x^7 = 1" /> なので <InlineMath math="1 + x^4 + x^5" />、すなわち語 <InlineMath math="1000110" /> になる。これも巡回シフトである。</p>
            </ContentBox>

            <p className="leading-relaxed">巡回シフトが、<InlineMath math="R_n" /> での <InlineMath math="x" /> 倍に対応するので、巡回符号は、<InlineMath math="x" /> 倍で閉じた部分空間です。これは、イデアルの条件、つまり、すべての多項式倍で閉じていること、と同じです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (巡回符号とイデアル)">
                <p><InlineMath math="C \subseteq \mathbb{F}_q^n" /> について、次の 2 条件は同値である。</p>
                <p>(1) <InlineMath math="C" /> は巡回符号である。</p>
                <p>(2) <InlineMath math="C" /> は、<InlineMath math="R_n" /> のイデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>語 <InlineMath math="c" /> の巡回シフト <InlineMath math="\sigma(c)" /> の多項式表示は、次のようになる。</p>
                <BlockMath math="\sigma(c)(x) = c_{n-1} + c_0 x + \cdots + c_{n-2} x^{n-1} \equiv x \cdot c(x) \pmod{x^n - 1}" />
                <p>これは、<InlineMath math="x \cdot c(x) = c_0 x + \cdots + c_{n-2} x^{n-1} + c_{n-1} x^n" /> で、<InlineMath math="x^n \equiv 1" /> とすれば得られる。</p>
                <p className="mt-2">(1) ならば (2)：<InlineMath math="C" /> は線形部分空間で、<InlineMath math="x" /> 倍で閉じている。したがって、<InlineMath math="x^j" /> 倍でも閉じており、その一次結合として、任意の多項式 <InlineMath math="a(x)" /> による <InlineMath math="a(x) c(x)" /> でも閉じている。よってイデアルである。</p>
                <p className="mt-2">(2) ならば (1)：イデアルは部分空間であり、<InlineMath math="x" /> 倍で閉じているので、巡回シフトで閉じている。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">長さ 3 の 2 元の場合に、イデアルを全部書き出して、巡回符号が、ちょうどいくつあるかを数えてみましょう。</p>

            <ContentBox type="example" title="Example 4.1-4 (n = 3 の巡回符号とイデアル)">
                <p><InlineMath math="R_3 = \mathbb{F}_2[x]/(x^3 - 1)" /> のイデアルは、次の 4 個である。</p>
                <p><InlineMath math="(1) = R_3" />（符号は語全体）、<InlineMath math="(x + 1)" />（偶数重み符号 <InlineMath math="\{000, 110, 011, 101\}" />）、<InlineMath math="(x^2 + x + 1)" />（繰り返し符号 <InlineMath math="\{000, 111\}" />）、<InlineMath math="(0)" />（零符号 <InlineMath math="\{000\}" />）。</p>
                <p className="mt-2">これらは、<InlineMath math="x^3 - 1 = (x + 1)(x^2 + x + 1)" /> の 4 個の約数に対応しており（次の節）、長さ 3 の 2 元巡回符号は、ちょうどこの 4 個である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="環論の言葉で線形符号を見る">
                <p>この節の同一視により、巡回符号の問題は、剰余環 <InlineMath math="R_n" /> のイデアルを調べる問題になります。<InlineMath math="\mathbb{F}_q[x]" /> は単項イデアル整域なので、<InlineMath math="R_n" /> のイデアルも、すべて 1 つの元で生成されます。これが、次の節の生成多項式の存在の背景です。この見方は、符号理論と環論の、最も美しい接点の 1 つです。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、巡回符号を、巡回シフトで閉じた線形符号として定め、多項式表示で、剰余環 <InlineMath math="R_n" /> のイデアルとみなせることを示しました。次の節では、イデアルが 1 つの多項式（生成多項式）で決まることを使って、巡回符号を分類します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>巡回符号は、巡回シフト <InlineMath math="\sigma" /> で閉じた線形符号である（Definition 4.1-1）。</li>
                    <li>基底の各元のシフトが符号に入っていれば、巡回符号である（Proposition 4.1-1）。</li>
                    <li>語を多項式に対応させると、巡回シフトは <InlineMath math="x" /> 倍になる（Definition 4.1-2）。</li>
                    <li>巡回符号は <InlineMath math="R_n = \mathbb{F}_q[x]/(x^n - 1)" /> のイデアルである（Theorem 4.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
