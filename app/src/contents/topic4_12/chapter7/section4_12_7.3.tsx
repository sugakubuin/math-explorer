import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PadicIntegers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">完備化の代表例が、<InlineMath math="p" /> 進整数環 <InlineMath math="\mathbb{Z}_p" /> と形式的べき級数環 <InlineMath math="k[[x]]" /> です。整数を素数で、多項式を <InlineMath math="x" /> で完備化したものです。</p>

            <p className="leading-relaxed">どちらも離散付値環で、完備です。そこでは、解析学のように、近似解を少しずつ改良して厳密な解を得ることができます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">p進整数環</h2>

            <ContentBox type="definition" title="Definition 7.3-1 (p進整数環)">
                <p>整数環の <InlineMath math="(p)" /> 進完備化を <b><InlineMath math="p" /> 進整数環</b> <InlineMath math="\mathbb{Z}_p" /> という。その商体を <b><InlineMath math="p" /> 進数体</b> <InlineMath math="\mathbb{Q}_p" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (p進展開)">
                <p><InlineMath math="\mathbb{Z}_3" /> では <InlineMath math="-1 = 2 + 2 \cdot 3 + 2 \cdot 3^2 + \cdots" /> である。実際 <InlineMath math="2 (1 + 3 + \cdots + 3^{n-1}) = 3^n - 1" /> なので、部分和は <InlineMath math="3^n" /> を法として <InlineMath math="-1" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="p" /> 進整数は、<InlineMath math="p" /> の冪の無限級数として展開できます。小数の展開を、左向きに無限に延ばしたようなものです。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (p進整数の構造)">
                <p><InlineMath math="\mathbb{Z}_p" /> の元は、<InlineMath math="0 \leq a_i < p" /> の整数による級数として一意に書ける。また <InlineMath math="\mathbb{Z}_p" /> は、一意化元 <InlineMath math="p" /> をもつ DVR である。</p>
                <BlockMath math="x = a_0 + a_1 p + a_2 p^2 + \cdots" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Z}_p/p^n \mathbb{Z}_p \cong \mathbb{Z}/p^n" />（Theorem 7.2-1）の剰余を <InlineMath math="p" /> 進法で表すと、桁は <InlineMath math="n" /> によらず定まる。<InlineMath math="x \neq 0" /> なら、最初の <InlineMath math="0" /> でない桁の番号 <InlineMath math="v" /> により <InlineMath math="x = p^v u" /> で、<InlineMath math="u \notin p \mathbb{Z}_p" /> は Proposition 7.2-1 により単元である。<InlineMath math="p^n \neq 0" /> なので <InlineMath math="\mathbb{Z}_p" /> は整域で、<InlineMath math="v" /> が商体の離散付値を定め、その付値環は <InlineMath math="\mathbb{Z}_p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じことが、体上の形式的べき級数環でも成り立ちます。係数の体が、剰余の代表の役割をします。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (形式的べき級数環)">
                <p><InlineMath math="k[[x]]" /> は、<InlineMath math="k[x]" /> の <InlineMath math="(x)" /> 進完備化で、<InlineMath math="x" /> を一意化元とする完備な DVR である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定数項が <InlineMath math="0" /> でない級数は単元なので、<InlineMath math="0" /> でない元は <InlineMath math="x^v u" />（<InlineMath math="u" /> は単元）と書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘンゼルの補題</h2>

            <p className="leading-relaxed">完備性の最も重要な帰結がヘンゼルの補題です。剰余体の上の単根が、もとの環の根に持ち上がります。ニュートン法を代数で行うことにあたります。</p>

            <ContentBox type="theorem" title="Theorem 7.3-2 (ヘンゼルの補題)">
                <p><InlineMath math="(A, \mathfrak{m})" /> を <InlineMath math="\mathfrak{m}" /> 進完備な局所環、<InlineMath math="f \in A[x]" /> とする。<InlineMath math="a \in A" /> が <InlineMath math="f(a) \in \mathfrak{m}" />、<InlineMath math="f'(a) \notin \mathfrak{m}" /> を満たすならば、<InlineMath math="f(b) = 0" /> かつ <InlineMath math="b \equiv a \pmod{\mathfrak{m}}" /> となる <InlineMath math="b \in A" /> がただ 1 つある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a_1 = a" />、<InlineMath math="a_{n+1} = a_n - f(a_n)/f'(a_n)" /> とする。<InlineMath math="f'(a_n) \equiv f'(a)" /> は単元である。<InlineMath math="f(x + h) = f(x) + f'(x) h + h^2 g(x, h)" /> と展開すると、<InlineMath math="f(a_{n+1}) \in (f(a_n))^2" /> なので、<InlineMath math="f(a_n) \in \mathfrak{m}^{n}" /> である。<InlineMath math="(a_n)" /> はコーシー列で、極限 <InlineMath math="b" /> は <InlineMath math="f(b) = 0" /> を満たす。一意性は、別の根 <InlineMath math="b'" /> に対して <InlineMath math="0 = f(b') - f(b) = (b' - b)(f'(b) + (b' - b) c)" /> で、右の因子が単元であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、<InlineMath math="p" /> 進数での方程式が解けるかどうかは、<InlineMath math="p" /> を法とした有限の計算に帰着できます。</p>

            <ContentBox type="example" title="Example 7.3-2 (5進数における負の1の平方根)">
                <p><InlineMath math="f = x^2 + 1" />、<InlineMath math="a = 2" /> とすると <InlineMath math="f(2) = 5" />、<InlineMath math="f'(2) = 4" /> なので、<InlineMath math="\mathbb{Z}_5" /> に <InlineMath math="i^2 = -1" /> となる <InlineMath math="i \equiv 2" /> がある。次の近似は <InlineMath math="a_2 = 2 - 5/4" /> で、<InlineMath math="\bmod 25" /> では <InlineMath math="7" /> である。実際 <InlineMath math="7^2 = 49 \equiv -1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">完備な環では、解析のような近似の方法が使えます。整数論で使われる原理との関係を補足します。</p>

            <ContentBox type="remark" title="局所大域原理との関係">
                <p>有理数の絶対値は、本質的に通常の絶対値と <InlineMath math="p" /> 進絶対値だけです。二次形式の有理数解の存在は、すべての完備化で解があることで判定できます。これは数論の局所大域原理の例です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、<InlineMath math="p" /> 進整数環とべき級数環を調べ、ヘンゼルの補題を示しました。次の節では、ネーター環の完備化の性質を調べます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{Z}_p" /> は <InlineMath math="p" /> 進展開をもつ完備な DVR である。</li>
                    <li><InlineMath math="k[[x]]" /> は <InlineMath math="k[x]" /> の完備化で、完備な DVR である。</li>
                    <li>ヘンゼルの補題により、剰余体上の単根は持ち上がる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
