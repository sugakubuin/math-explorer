import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EpsilonDeltaDifferentiability() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                連続性の厳密な定義に続いて、本節では<strong>微分可能性</strong>の <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> による定式化を行います。
                微分可能性は連続性よりも強い条件であることを厳密に証明し、
                「連続だが微分不可能」な関数の具体例を通じて両者の違いを明確にします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能性の厳密な定義</h2>

            <p>
                微分とは、グラフの接線の傾きを求める操作でした。接線の傾きは、2点を通る割線の傾きの極限として捉えられます。この考えを極限を用いて厳密に述べたものが、次の微分可能性の定義です。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (微分可能性)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で<b>微分可能</b>であるとは、次の極限が存在し有限値をとることをいう：
                </p>
                <BlockMath math="f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}" />
                <p className="leading-relaxed">
                    この極限値 <InlineMath math="f'(a)" /> を <InlineMath math="f" /> の点 <InlineMath math="a" /> における<b>導関数</b>（微分係数）と呼ぶ。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> の言葉で書けば、ある実数 <InlineMath math="f'(a)" /> が存在して、
                </p>
                <BlockMath math="\begin{aligned} &\forall \varepsilon > 0, \; \exists \delta > 0 \; \text{ s.t. } \; 0 < |h| < \delta \\ &\implies \left|\frac{f(a + h) - f(a)}{h} - f'(a)\right| < \varepsilon \end{aligned}" />
                <p className="leading-relaxed">
                    が成り立つことと同値である。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (微分係数の計算)">
                <p><InlineMath math="f(x) = x^2" /> の点 <InlineMath math="a" /> での微分係数を求める。<InlineMath math="\dfrac{(a + h)^2 - a^2}{h} = 2a + h" /> であり、<InlineMath math="h \to 0" /> のとき <InlineMath math="2a" /> に収束するので、<InlineMath math="f'(a) = 2a" /> である。<InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> では、<InlineMath math="0 < |h| < \delta = \varepsilon" /> ならば <InlineMath math="|(2a + h) - 2a| = |h| < \varepsilon" /> となる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (平方根の微分係数)">
                <p><InlineMath math="f(x) = \sqrt{x}" /> の <InlineMath math="a > 0" /> での微分係数を求める。分子を有理化して</p>
                <BlockMath math="\dfrac{\sqrt{a + h} - \sqrt{a}}{h} = \dfrac{1}{\sqrt{a + h} + \sqrt{a}}" />
                <p className="mt-2">を得る。<InlineMath math="h \to 0" /> のとき <InlineMath math="\sqrt{a + h} \to \sqrt{a}" /> であるから、極限の商の規則より <InlineMath math="f'(a) = \dfrac{1}{2\sqrt{a}}" /> である。</p>
            </ContentBox>

            <p>
                微分可能性の本質は「局所的に線形近似できる」ことにあります。
                関数が点 <InlineMath math="a" /> の近くで接線（一次関数）によってよく近似できるということです。
                この解釈は、次の命題でより明確になります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (微分可能性の一次近似による特徴づけ)">
                <p><InlineMath math="f" /> が <InlineMath math="a" /> の近くで定義されているとする。<InlineMath math="f" /> が <InlineMath math="a" /> で微分可能であることは、ある定数 <InlineMath math="A" /> と、<InlineMath math="h \to 0" /> のとき <InlineMath math="\varphi(h) \to 0" /> をみたす関数 <InlineMath math="\varphi" /> が存在して</p>
                <BlockMath math="f(a + h) = f(a) + Ah + h\varphi(h)" />
                <p className="mt-2">と書けることと同値であり、このとき <InlineMath math="A = f'(a)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（<InlineMath math="\Rightarrow" />）<InlineMath math="f" /> が <InlineMath math="a" /> で微分可能なら、<InlineMath math="A = f'(a)" /> とし、<InlineMath math="h \neq 0" /> に対して <InlineMath math="\varphi(h) = \dfrac{f(a + h) - f(a)}{h} - A" /> と定める。定義より <InlineMath math="\varphi(h) \to 0" /> であり、<InlineMath math="f(a + h) = f(a) + Ah + h\varphi(h)" /> が成り立つ。</p>
                <p className="mt-2">（<InlineMath math="\Leftarrow" />）このような <InlineMath math="A" /> と <InlineMath math="\varphi" /> が存在するとする。<InlineMath math="h \neq 0" /> のとき <InlineMath math="\dfrac{f(a + h) - f(a)}{h} = A + \varphi(h)" /> であるから、<InlineMath math="h \to 0" /> で <InlineMath math="A" /> に収束する。よって <InlineMath math="f" /> は <InlineMath math="a" /> で微分可能で <InlineMath math="f'(a) = A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題の右辺は、<InlineMath math="f(a+h)" /> を <InlineMath math="h" /> の一次関数で近似し、誤差が <InlineMath math="h" /> より速く <InlineMath math="0" /> になると述べています。具体的な関数で誤差の項を見てみましょう。
            </p>

            <ContentBox type="example" title="Example 1.4-3 (一次近似の誤差項)">
                <p><InlineMath math="f(x) = x^3" /> では、<InlineMath math="f(a + h) = a^3 + 3a^2h + h(3ah + h^2)" /> と書ける。<InlineMath math="A = 3a^2" />、<InlineMath math="\varphi(h) = 3ah + h^2" /> であり、<InlineMath math="h \to 0" /> で <InlineMath math="\varphi(h) \to 0" /> となる。</p>
            </ContentBox>

            <p>
                一次近似の見方は、のちに多変数関数の全微分可能性を定義する際にそのまま使われます。
            </p>

            <ContentBox type="remark" title="微分可能性は局所的な線形近似">
                <p>微分可能性の本質は、関数が点 <InlineMath math="a" /> の近くで一次関数 <InlineMath math="f(a) + f'(a)(x - a)" /> によってよく近似されることにあります。1変数では差分商の極限として定義しましたが、この「一次近似の誤差が <InlineMath math="h" /> より速く <InlineMath math="0" /> になる」という形に書き直しておくと、Chapter 4 で変数が複数になった場合にも、そのまま全微分可能性の定義として一般化できます。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分可能ならば連続</h2>

            <ContentBox type="theorem" title="Theorem 1.4-1 (微分可能性は連続性を含意する)">
                <p className="leading-relaxed">
                    関数 <InlineMath math="f" /> が点 <InlineMath math="a" /> で微分可能であるならば、<InlineMath math="f" /> は <InlineMath math="a" /> で連続である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p className="leading-relaxed">
                    <InlineMath math="f" /> が <InlineMath math="a" /> で微分可能であるとする。すなわち、極限
                </p>
                <BlockMath math="f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}" />
                <p className="leading-relaxed">
                    が存在する。<InlineMath math="a" /> での連続性を示すために、<InlineMath math="\displaystyle \lim_{h \to 0} f(a + h) = f(a)" /> を示す。
                </p>
                <p className="leading-relaxed mt-2">
                    <InlineMath math="h \neq 0" /> のとき、
                </p>
                <BlockMath math="f(a + h) - f(a) = \frac{f(a + h) - f(a)}{h} \cdot h" />
                <p className="leading-relaxed">
                    と書ける。<InlineMath math="h \to 0" /> のとき、Theorem 1.2-2（極限の積）より、
                </p>
                <BlockMath math="\begin{aligned} \lim_{h \to 0} \bigl(f(a + h) - f(a)\bigr) &= \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} \cdot \lim_{h \to 0} h \\ &= f'(a) \cdot 0 = 0 \end{aligned}" />
                <p className="leading-relaxed">
                    すなわち <InlineMath math="\displaystyle \lim_{h \to 0} f(a + h) = f(a)" /> が成り立つ。
                    以上より、<InlineMath math="f" /> は <InlineMath math="a" /> で連続である。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                連続であっても微分可能とは限らないことを、具体例で確かめておきます。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-4 (<InlineMath math="|x|" /> など、連続だが微分不可能な関数の例)</span>}>
                <h3 className="text-lg font-semibold mt-2 mb-2">1. 絶対値関数</h3>
                <p className="leading-relaxed">
                    <InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で連続であるが、微分不可能である。
                    これを示す。左側からの極限と右側からの極限を計算する。
                </p>
                <BlockMath math="\lim_{h \to 0+} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0+} \frac{h}{h} = 1" />
                <BlockMath math="\lim_{h \to 0-} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0-} \frac{-h}{h} = -1" />
                <p className="leading-relaxed">
                    左側極限と右側極限が一致しないため、極限 <InlineMath math="\displaystyle \lim_{h \to 0} \frac{|h|}{h}" /> は存在しない。
                    よって <InlineMath math="f(x) = |x|" /> は <InlineMath math="x = 0" /> で微分不可能である。
                </p>
                <p className="leading-relaxed mt-2">
                    幾何学的には、グラフが <InlineMath math="x = 0" /> で「折れ曲がっている」ため、ただ一つの接線を引くことができない。
                </p>

                <h3 className="text-lg font-semibold mt-4 mb-2">2. ワイエルシュトラス関数（至る所連続だが至る所微分不可能）</h3>
                <p className="leading-relaxed">
                    連続だが微分不可能な点が有限個ではなく、<strong>至る所で微分不可能</strong>な連続関数も存在する。
                    カール・ワイエルシュトラスが1872年に提示した以下の関数がその代表例である。
                </p>
                <BlockMath math="W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x)" />
                <p className="leading-relaxed">
                    ここで <InlineMath math="0 < a < 1" />、<InlineMath math="b" /> は正の奇数で <InlineMath math="ab > 1 + \frac{3}{2}\pi" /> を満たすものとする。
                    この関数は一様収束する余弦関数の無限和であり、余弦関数の連続性と一様収束の定理により至る所連続である。
                    しかし、任意の点において差分商が発散するため、どの点でも微分可能にならない。
                </p>
                <p className="leading-relaxed mt-2">
                    この例の存在は、「連続関数は一般に微分可能」という素朴な直感が誤りであることを示しており、解析学の厳密化に大きな影響を与えました。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-5 (接線が鉛直になる例)">
                <p><InlineMath math="f(x) = x^{1/3}" /> は <InlineMath math="\mathbb{R}" /> 上で連続であるが、<InlineMath math="x = 0" /> では差分商が <InlineMath math="\dfrac{h^{1/3}}{h} = h^{-2/3} \to \infty" /> となり、微分可能ではない。グラフは原点で接線が鉛直になる。</p>
            </ContentBox>

            <p>
                微分可能性が連続性よりも強い条件であることを、包含関係として整理しておきます。
            </p>

            <ContentBox type="remark" title="逆は成り立たない">
                <p className="leading-relaxed">
                    Theorem 1.4-1 の逆、すなわち「連続ならば微分可能」は一般に成り立ちません。
                    Example 1.4-4 のように、反例が存在します。
                    関係を図示すると、次のような包含関係になります。
                </p>
                <BlockMath math="\{\text{微分可能な関数}\} \subsetneq \{\text{連続な関数}\}" />
                <p className="leading-relaxed">
                    つまり、微分可能性は連続性よりも厳しい条件です。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">積と合成の微分</h2>

            <p>
                最後に、実際の計算で使われる積の微分法則と合成関数の微分法則（連鎖律）を、一次近似の形（Proposition 1.4-1）を使って厳密に証明します。連鎖律の証明は、Chapter 5 で多変数に拡張するときの手本にもなります。
            </p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (積の微分法則と連鎖律)">
                <p><InlineMath math="f" />、<InlineMath math="g" /> が <InlineMath math="a" /> で微分可能ならば、積 <InlineMath math="fg" /> も <InlineMath math="a" /> で微分可能で</p>
                <BlockMath math="(fg)'(a) = f'(a)g(a) + f(a)g'(a)" />
                <p className="mt-2">である。また、<InlineMath math="f" /> が <InlineMath math="a" /> で微分可能、<InlineMath math="g" /> が <InlineMath math="b = f(a)" /> で微分可能ならば、合成関数 <InlineMath math="g \circ f" /> は <InlineMath math="a" /> で微分可能で</p>
                <BlockMath math="(g \circ f)'(a) = g'(f(a))f'(a)" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積の微分法則。<InlineMath math="h \neq 0" /> に対して</p>
                <BlockMath math="\begin{aligned} &\dfrac{f(a + h)g(a + h) - f(a)g(a)}{h} \\ &\quad = f(a + h)\dfrac{g(a + h) - g(a)}{h} \\ &\qquad + g(a)\dfrac{f(a + h) - f(a)}{h} \end{aligned}" />
                <p className="mt-2">と変形できる。Theorem 1.4-1 より <InlineMath math="f" /> は <InlineMath math="a" /> で連続であるから <InlineMath math="f(a + h) \to f(a)" /> であり、<InlineMath math="h \to 0" /> で右辺は <InlineMath math="f(a)g'(a) + g(a)f'(a)" /> に収束する。</p>
                <p className="mt-2">連鎖律。Proposition 1.4-1 より、<InlineMath math="f(a + h) - f(a) = f'(a)h + h\varphi(h)" />、<InlineMath math="g(b + k) - g(b) = g'(b)k + k\psi(k)" /> と書ける。ここで <InlineMath math="\varphi(h) \to 0" />、<InlineMath math="\psi(k) \to 0" /> であり、<InlineMath math="\varphi(0) = \psi(0) = 0" /> と定めておく。<InlineMath math="k = f(a + h) - f(a)" /> とおくと、Theorem 1.4-1 より <InlineMath math="h \to 0" /> のとき <InlineMath math="k \to 0" /> である。このとき</p>
                <BlockMath math="\begin{aligned} g(f(a + h)) - g(f(a)) &= g'(b)k + k\psi(k) \\ &= k\bigl(g'(b) + \psi(k)\bigr) \end{aligned}" />
                <p className="mt-2">であり、<InlineMath math="h \neq 0" /> で割ると <InlineMath math="\dfrac{k}{h} = f'(a) + \varphi(h)" /> であるから</p>
                <BlockMath math="\begin{aligned} &\dfrac{g(f(a + h)) - g(f(a))}{h} \\ &\quad = \bigl(f'(a) + \varphi(h)\bigr)\bigl(g'(b) + \psi(k)\bigr) \end{aligned}" />
                <p className="mt-2">を得る。<InlineMath math="h \to 0" /> で <InlineMath math="\varphi(h) \to 0" />、<InlineMath math="k \to 0" /> より <InlineMath math="\psi(k) \to 0" /> であるから、右辺は <InlineMath math="f'(a)g'(b)" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                2つの法則を使った計算例を見ます。後半の例は、導関数が存在しても連続とは限らないことを示しており、微分可能性と <InlineMath math="C^1" /> 級の違いを実感させてくれます。
            </p>

            <ContentBox type="example" title="Example 1.4-6 (積と連鎖律の計算)">
                <p><InlineMath math="\sin(x^2)" /> の微分は、<InlineMath math="f(x) = x^2" />、<InlineMath math="g = \sin" /> として連鎖律より <InlineMath math="\cos(x^2) \cdot 2x = 2x\cos(x^2)" /> である。</p>
                <p className="mt-2"><InlineMath math="F(x) = x^2\sin\dfrac{1}{x}" /> <InlineMath math="(x \neq 0)" />、<InlineMath math="F(0) = 0" /> を考える。<InlineMath math="x \neq 0" /> では積と連鎖律より <InlineMath math="F'(x) = 2x\sin\dfrac{1}{x} - \cos\dfrac{1}{x}" /> である。<InlineMath math="x = 0" /> では <InlineMath math="\left|\dfrac{F(h) - F(0)}{h}\right| = \left|h\sin\dfrac{1}{h}\right| \leq |h| \to 0" /> であるから <InlineMath math="F'(0) = 0" /> であり、<InlineMath math="F" /> は <InlineMath math="\mathbb{R}" /> 上で微分可能である。しかし <InlineMath math="x \to 0" /> のとき <InlineMath math="F'(x)" /> の第2項 <InlineMath math="\cos\dfrac{1}{x}" /> は極限をもたないので、<InlineMath math="F'" /> は <InlineMath math="x = 0" /> で連続でない。</p>
            </ContentBox>

            <p>
                連鎖律の証明が少し込み入っていた理由を補足します。
            </p>

            <ContentBox type="remark" title="連鎖律の証明で一次近似を使う理由">
                <p>連鎖律を「<InlineMath math="\dfrac{g(f(a+h)) - g(f(a))}{f(a+h) - f(a)} \cdot \dfrac{f(a+h) - f(a)}{h}" />」と分けて極限をとると直感的ですが、<InlineMath math="f(a+h) = f(a)" /> となる <InlineMath math="h" /> が <InlineMath math="a" /> の近くにあるとき分母が <InlineMath math="0" /> になってしまい、証明が破綻します。一次近似の形 <InlineMath math="g(b + k) = g(b) + g'(b)k + k\psi(k)" /> なら <InlineMath math="k = 0" /> の場合も含めて成り立つので、この問題が自然に回避されます。Chapter 5 の多変数の連鎖律の証明も同じ発想によります。</p>
            </ContentBox>






            <p className="leading-relaxed">
                この節で扱った「<InlineMath math="\varepsilon" />-<InlineMath math="\delta" />による微分可能性」の内容を、次にまとめます。次の第2章では「平均値の定理」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分可能性は <InlineMath math="\varepsilon" />-<InlineMath math="\delta" /> の枠組みで、差分商の極限の存在として定義される（Definition 1.4-1）。</li>
                    <li>微分可能ならば連続であるが、逆は成り立たない（Theorem 1.4-1）。</li>
                    <li><InlineMath math="|x|" /> は <InlineMath math="x = 0" /> で連続だが微分不可能の代表例。さらに、至る所連続かつ至る所微分不可能なワイエルシュトラス関数も存在する。</li>
                    <li>微分可能性は一次近似の形（Proposition 1.4-1）で言い換えられ、積の微分法則と連鎖律はこの形を使って厳密に証明される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
