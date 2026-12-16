import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegralClosure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整な元をすべて集めると、環の「完成形」が得られます。分数体の中でこの操作をしても大きくならない環は、整閉整域とよばれます。</p>

            <p className="leading-relaxed">整閉整域は、素イデアルがよい振る舞いをする環で、整数論の整数環や、幾何学の正規な多様体の座標環がその例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉包と整閉整域</h2>

            <ContentBox type="definition" title="Definition 2.2-1 (整閉包と整閉整域)">
                <p><InlineMath math="B" /> の元で <InlineMath math="A" /> 上整なものの全体を、<InlineMath math="B" /> における <InlineMath math="A" /> の<b>整閉包（integral closure）</b>という。整域 <InlineMath math="A" /> の商体における整閉包が <InlineMath math="A" /> 自身であるとき、<InlineMath math="A" /> を<b>整閉整域（integrally closed domain）</b>という。正規整域ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (整閉でない整域)">
                <p><InlineMath math="A = \mathbb{Z}[\sqrt{5}]" /> の商体は <InlineMath math="\mathbb{Q}(\sqrt{5})" /> である。<InlineMath math="\omega = (1 + \sqrt{5})/2" /> は商体に属し <InlineMath math="\omega^2 - \omega - 1 = 0" /> を満たすが、<InlineMath math="A" /> に属さない。よって <InlineMath math="A" /> は整閉でない。</p>
            </ContentBox>

            <p className="leading-relaxed">どの環が整閉かを知る最初の手がかりは、素因数分解です。有理数の根の候補が分母の約数に限られる、という高校で学ぶ事実の一般化です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (一意分解整域は整閉)">
                <p>一意分解整域は整閉整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>商体の元 <InlineMath math="x = a/b" />（<InlineMath math="a, b" /> は共通の素因子をもたない）が <InlineMath math="x^n + c_1 x^{n-1} + \cdots + c_n = 0" /> を満たすとする。<InlineMath math="b^n" /> を掛けると <InlineMath math="a^n = -b (c_1 a^{n-1} + \cdots + c_n b^{n-1})" /> である。<InlineMath math="b" /> を割る素元があれば <InlineMath math="a" /> も割ることになる。よって <InlineMath math="b" /> は単元で、<InlineMath math="x \in A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで、多くの環が整閉であることがわかります。特に <InlineMath math="\mathbb{Z}" /> や体上の多項式環は整閉です。整閉でない例と比べてみてください。</p>

            <ContentBox type="example" title="Example 2.2-2 (整閉整域の例)">
                <p>(1) <InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Z}[i]" />、<InlineMath math="k[x_1, \ldots, x_n]" /> は一意分解整域なので整閉である。</p>
                <p className="mt-2">(2) <InlineMath math="k[t^2, t^3]" /> の商体は <InlineMath math="k(t)" /> で、<InlineMath math="t" /> は <InlineMath math="X^2 - t^2" /> の根だが <InlineMath math="k[t^2, t^3]" /> に属さない。よって整閉でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉整域の上の最小多項式</h2>

            <p className="leading-relaxed">整閉整域の上では、整かどうかを最小多項式だけで判定できます。後の下降定理にも使うので、少し強い、イデアルに関する形で示します。</p>

            <p className="leading-relaxed">イデアル <InlineMath math="\mathfrak{a} \subset A" /> に対し、<InlineMath math="x^n + a_1 x^{n-1} + \cdots + a_n = 0" />（<InlineMath math="a_i \in \mathfrak{a}" />）を満たす元を、<InlineMath math="\mathfrak{a}" /> 上整な元といいます。また <InlineMath math="\sqrt{\mathfrak{a}}" /> は、ある冪が <InlineMath math="\mathfrak{a}" /> に入る元の全体（根基）です。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (イデアル上整な元)">
                <p><InlineMath math="C" /> を <InlineMath math="B" /> における <InlineMath math="A" /> の整閉包とする。<InlineMath math="x \in B" /> が <InlineMath math="\mathfrak{a}" /> 上整であることと、<InlineMath math="x \in \sqrt{\mathfrak{a} C}" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> が <InlineMath math="\mathfrak{a}" /> 上整なら <InlineMath math="x \in C" /> で、関係式から <InlineMath math="x^n \in \mathfrak{a} C" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\displaystyle x^m = \sum a_i c_i" />（<InlineMath math="a_i \in \mathfrak{a}" />、<InlineMath math="c_i \in C" />）とする。<InlineMath math="M = A[c_1, \ldots, c_r]" /> は有限生成 <InlineMath math="A" /> 加群で、<InlineMath math="x^m M \subset \mathfrak{a} M" /> である。<InlineMath math="x^m" /> 倍写像に Lemma 2.1-1 を使い、<InlineMath math="1 \in M" /> に作用させると、<InlineMath math="x^m" /> は <InlineMath math="\mathfrak{a}" /> 上整である。よって <InlineMath math="x" /> も <InlineMath math="\mathfrak{a}" /> 上整である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">整閉整域では、この性質が最小多項式の係数にまで伝わります。証明では、最小多項式の根がすべて同じ性質をもつことを使います。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (最小多項式の係数)">
                <p><InlineMath math="A" /> を整閉整域、<InlineMath math="K" /> をその商体、<InlineMath math="L" /> を <InlineMath math="K" /> の拡大体とし、<InlineMath math="x \in L" /> がイデアル <InlineMath math="\mathfrak{a} \subset A" /> 上整であるとする。このとき <InlineMath math="x" /> の <InlineMath math="K" /> 上の最小多項式 <InlineMath math="X^r + u_1 X^{r-1} + \cdots + u_r" /> は、次を満たす。</p>
                <BlockMath math="u_1, \ldots, u_r \in \sqrt{\mathfrak{a}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最小多項式の分解体での根（<InlineMath math="x" /> の共役）<InlineMath math="x_1, \ldots, x_r" /> は、<InlineMath math="x" /> の満たすモニックな関係式をすべて満たすので、<InlineMath math="\mathfrak{a}" /> 上整である。<InlineMath math="u_i" /> は <InlineMath math="x_j" /> たちの基本対称式（の符号違い）なので、Lemma 2.2-1 により、<InlineMath math="x_j" /> を含む環における <InlineMath math="A" /> の整閉包で <InlineMath math="\mathfrak{a}" /> 上整である。<InlineMath math="u_i \in K" /> は <InlineMath math="A" /> 上整で、<InlineMath math="A" /> が整閉だから <InlineMath math="u_i \in A" /> である。再び Lemma 2.2-1 を <InlineMath math="B = K" />、<InlineMath math="C = A" /> に使うと、<InlineMath math="u_i \in \sqrt{\mathfrak{a}}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathfrak{a} = A" /> の場合は、整な元の判定法になります。最小多項式の係数が <InlineMath math="A" /> に入るかどうかを見るだけでよいのです。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (整の判定法)">
                <p><InlineMath math="A" /> を整閉整域、<InlineMath math="x" /> を商体 <InlineMath math="K" /> 上代数的な元とする。<InlineMath math="x" /> が <InlineMath math="A" /> 上整であることと、<InlineMath math="x" /> の最小多項式の係数がすべて <InlineMath math="A" /> に入ることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>係数が <InlineMath math="A" /> に入れば、最小多項式が整の関係式である。逆は Theorem 2.2-2 で <InlineMath math="\mathfrak{a} = A" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法を使うと、2 次体の整数環が決定できます。<InlineMath math="4" /> で割った余りによって、答えの形が変わることに注目してください。</p>

            <ContentBox type="example" title="Example 2.2-3 (2 次体の整数環)">
                <p><InlineMath math="d \neq 1" /> を平方因子をもたない整数とする。<InlineMath math="x = a + b \sqrt{d}" />（<InlineMath math="b \neq 0" />）の最小多項式は <InlineMath math="X^2 - 2 a X + (a^2 - d b^2)" /> なので、<InlineMath math="x" /> が整であるのは <InlineMath math="2 a" /> と <InlineMath math="a^2 - d b^2" /> が整数のときである。<InlineMath math="(2 a)^2 - d (2 b)^2" /> は <InlineMath math="4" /> の倍数なので、<InlineMath math="2 b" /> も整数で、<InlineMath math="a, b" /> がともに半整数になれるのは <InlineMath math="d \equiv 1 \pmod 4" /> のときに限る。よって整数環は、<InlineMath math="d \equiv 1 \pmod 4" /> なら <InlineMath math="\mathbb{Z}[(1 + \sqrt{d})/2]" />、そうでなければ <InlineMath math="\mathbb{Z}[\sqrt{d}]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">整閉性は、数論で素因数分解の理論が成り立つための基本条件です。第5章のデデキント環につながる話題を紹介します。</p>

            <ContentBox type="remark" title="代数的整数環">
                <p>有限次代数体 <InlineMath math="L" /> における <InlineMath math="\mathbb{Z}" /> の整閉包を、<InlineMath math="L" /> の整数環といいます。元の素因数分解は一般に成り立ちませんが、イデアルの素イデアル分解は成り立ちます。これが第5章の主題です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、整閉整域を定義し、最小多項式による判定法を得ました。次の節では、整拡大で素イデアルがどう対応するかを調べます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>商体の中で整な元を含みきっている整域が整閉整域である。</li>
                    <li>一意分解整域は整閉である。</li>
                    <li>整閉整域上では、整かどうかは最小多項式の係数で判定できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
