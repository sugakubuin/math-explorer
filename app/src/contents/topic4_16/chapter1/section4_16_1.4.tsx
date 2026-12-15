import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4162 } from '../figures/Figures';

export default function HenselLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素数の冪を法とする合同式を解くには、どうすればよいでしょうか。すべての剰余類を試すのは、冪が大きいと現実的ではありません。実は、素数を法とする解が分かれば、多くの場合、冪を1つずつ上げながら解を組み立てられます。この方法は、方程式の近似解を改良するニュートン法と同じ考え方です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解の持ち上げ</h2>

            <p className="leading-relaxed">法 <InlineMath math="p^e" /> の解 <InlineMath math="a" /> を少し修正して、法 <InlineMath math="p^{e+1}" /> の解にすることを考えます。修正量は <InlineMath math="p^e" /> の倍数にとれば、もとの性質は保たれます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (ヘンゼルの補題)">
                <p><InlineMath math="f(x)" /> を整数係数の多項式、<InlineMath math="p" /> を素数とする。整数 <InlineMath math="a" /> が <InlineMath math="f(a) \equiv 0 \pmod p" /> かつ <InlineMath math="f'(a) \not\equiv 0 \pmod p" /> を満たすならば、各 <InlineMath math="e \geq 1" /> に対して、次を満たす <InlineMath math="a_e" /> が法 <InlineMath math="p^e" /> でただ1つ存在する。</p>
                <BlockMath math="f(a_e) \equiv 0 \pmod{p^e}, \quad a_e \equiv a \pmod p" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e" /> についての帰納法で示す。<InlineMath math="e = 1" /> は仮定である。<InlineMath math="a_e" /> が一意に定まったとする。法 <InlineMath math="p^{e+1}" /> の解 <InlineMath math="b" /> は法 <InlineMath math="p^e" /> の解でもあるから、<InlineMath math="b = a_e + t p^e" /> の形である。整数係数の多項式のテイラー展開により</p>
                <BlockMath math="f(a_e + t p^e) \equiv f(a_e) + f'(a_e) t p^e \pmod{p^{e+1}}" />
                <p className="mt-2">である。<InlineMath math="f(a_e) = c p^e" /> と書くと、条件は <InlineMath math="c + f'(a_e) t \equiv 0 \pmod p" /> になる。<InlineMath math="f'(a_e) \equiv f'(a) \not\equiv 0" /> だから、<InlineMath math="t" /> は法 <InlineMath math="p" /> でただ1つ定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は、解を求める手順そのものです。1段ごとに、1次の合同式を1回解くだけで済みます。</p>

            <ContentBox type="example" title="Example 1.4-1 (7の冪を法とする平方根)">
                <p><InlineMath math="f(x) = x^2 - 2" />、<InlineMath math="p = 7" /> とする。<InlineMath math="a = 3" /> は解で、<InlineMath math="f'(3) = 6" /> は <InlineMath math="7" /> で割れない。<InlineMath math="f(3 + 7t) \equiv 7 + 42t \pmod{49}" /> から <InlineMath math="1 + 6t \equiv 0" />、よって <InlineMath math="t \equiv 1" /> で <InlineMath math="a_2 = 10" /> である。次に <InlineMath math="f(10 + 49t) \equiv 98 + 20 \cdot 49 t \pmod{343}" /> から <InlineMath math="t \equiv 2" />、<InlineMath math="a_3 = 108" /> である。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<><InlineMath math="2" /> の平方根の持ち上げ。<InlineMath math="7" /> を法とする2つの解から、<InlineMath math="49" />、<InlineMath math="343" /> を法とする解がそれぞれ1つずつ決まる。</>}>
                <Fig4162 />
            </Figure>

            <p className="leading-relaxed">導関数が <InlineMath math="p" /> で割れる場合には、この一意性は崩れます。解が増えることも、なくなることもあります。</p>

            <ContentBox type="example" title="Example 1.4-2 (導関数が割れる場合)">
                <p><InlineMath math="f(x) = x^2 - 1" />、<InlineMath math="p = 2" /> では <InlineMath math="f'(x) = 2x" /> がいつも <InlineMath math="2" /> で割れる。<InlineMath math="e \geq 3" /> のとき、法 <InlineMath math="2^e" /> の解は <InlineMath math="\pm 1, \pm (1 + 2^{e-1})" /> の4個で、法 <InlineMath math="2" /> の解 <InlineMath math="1" /> だけからは決まらない。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、持ち上げが一意でない場合には、解を1段ずつ調べ直す必要があります。一意性が保証される条件は、方程式の解が法を素数としたときに重解でない、という条件だと言い換えることもできます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">p進整数への導入</h2>

            <p className="leading-relaxed">持ち上げを限りなく続けると、すべての冪を法とする解の列が得られます。この列そのものを1つの数とみなすのが、p進整数の考え方です。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (p進整数)">
                <p>剰余類の列 <InlineMath math="(a_1, a_2, a_3, \ldots)" /> で、<InlineMath math="a_e \in \mathbb{Z}/p^e\mathbb{Z}" /> かつ次を満たすものを <b><InlineMath math="p" /> 進整数</b>（<InlineMath math="p" />-adic integer）という。</p>
                <BlockMath math="a_{e+1} \equiv a_e \pmod{p^e}" />
                <p className="mt-2">全体を <InlineMath math="\mathbb{Z}_p" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (整数とマイナス1の表示)">
                <p>整数 <InlineMath math="n" /> は列 <InlineMath math="(n \bmod p, n \bmod p^2, \ldots)" /> を定める。<InlineMath math="-1" /> に対応する列は <InlineMath math="(p - 1, p^2 - 1, p^3 - 1, \ldots)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">剰余類ごとに足し算と掛け算ができるので、<InlineMath math="p" /> 進整数の全体は環になります。整数のどれにも対応しない元も含まれます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (p進整数環の単元)">
                <p><InlineMath math="\mathbb{Z}_p" /> は成分ごとの和と積で可換環になる。<InlineMath math="a \in \mathbb{Z}_p" /> が単元であるための必要十分条件は、<InlineMath math="a_1 \neq 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整合条件は和と積で保たれるので環になる。<InlineMath math="a" /> が単元ならば <InlineMath math="a_1" /> は <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> の単元で <InlineMath math="0" /> でない。逆に <InlineMath math="a_1 \neq 0" /> ならば、各 <InlineMath math="a_e" /> は <InlineMath math="p" /> で割れないので <InlineMath math="\mathbb{Z}/p^e\mathbb{Z}" /> で逆元 <InlineMath math="b_e" /> をもつ。逆元は一意だから <InlineMath math="b_{e+1} \equiv b_e \pmod{p^e}" /> であり、<InlineMath math="b" /> は <InlineMath math="a" /> の逆元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単元かどうかが第1成分だけで決まるのは、ヘンゼルの補題と同じ構造の現れです。法を素数とする段階で可逆ならば、高い冪でも可逆になります。最後に、整数にも有理数にもない元が、実際に含まれていることを見ます。</p>

            <ContentBox type="example" title="Example 1.4-4 (7進整数としての平方根)">
                <p>Theorem 1.4-1 の <InlineMath math="a_e" /> は <InlineMath math="a_{e+1} \equiv a_e \pmod{7^e}" /> を満たすので、列 <InlineMath math="(3, 10, 108, \ldots)" /> は <InlineMath math="\mathbb{Z}_7" /> の元 <InlineMath math="\alpha" /> で <InlineMath math="\alpha^2 = 2" /> を満たす。有理数にはない平方根が、<InlineMath math="\mathbb{Z}_7" /> の中にある。</p>
            </ContentBox>

            <p className="leading-relaxed">ヘンゼルの補題は、<InlineMath math="p" /> 進整数の言葉で言えば、素数を法とする単根が <InlineMath math="\mathbb{Z}_p" /> の根に一意に持ち上がる、という主張です。</p>

            <ContentBox type="remark" title="ヘンゼルと局所大域原理">
                <p>ヘンゼルは、関数の冪級数展開にならって p 進数を考えました。<InlineMath math="\mathbb{Z}_p" /> の商体を p 進数体といいます。2次形式が有理数で非自明な零点をもつことを、実数とすべての p 進数での零点の有無で判定するハッセ・ミンコフスキーの定理は、p 進数の威力を示す代表例です。</p>
            </ContentBox>

            <p className="leading-relaxed">解を1桁ずつ決めていくこの構成は、十進小数で平方根を近似していく計算とよく似ています。ただし、近さの測り方が異なり、高い冪で割り切れる差ほど小さいと考えます。この近さの感覚に慣れると、p進整数は自然な対象に見えてきます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>導関数が <InlineMath math="p" /> で割れない解は、素数の冪を法とする解に一意に持ち上がる（Theorem 1.4-1）。</li>
                    <li>持ち上げは、1段ごとに1次の合同式を解けばよい。</li>
                    <li>整合的な剰余類の列が <InlineMath math="p" /> 進整数で、<InlineMath math="a_1 \neq 0" /> のものが単元である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
