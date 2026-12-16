import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function L2HilbertSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="L^p" /> 空間の中で、<InlineMath math="p = 2" /> は特別です。<InlineMath math="L^2" /> のノルムは内積から得られるので、ユークリッド空間と同じように「直交」や「射影」を考えることができます。この節では、<InlineMath math="L^2" /> がヒルベルト空間であることを示し、ヒルベルト空間の基本定理である射影定理とリースの表現定理を証明します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6"><InlineMath math="L^2" /> の内積構造</h2>

            <p className="leading-relaxed">
                フーリエ解析への応用を考えて、複素数値関数も扱います。複素数値関数 <InlineMath math="f = u + iv" /> は、実部 <InlineMath math="u" /> と虚部 <InlineMath math="v" /> が可測なとき可測といい、<InlineMath math="u, v" /> が可積分なとき <InlineMath math="\int f = \int u + i\int v" /> と定めます。<InlineMath math="|f|^2" /> が可積分な複素数値可測関数を a.e. で同一視した空間も <InlineMath math="L^2(\mu)" /> と書きます。
            </p>

            <ContentBox type="definition" title={<span>Definition 4.6-1 (<InlineMath math="L^2" /> の内積)</span>}>
                <p><InlineMath math="f, g \in L^2(\mu)" /> について</p>
                <BlockMath math="\langle f, g \rangle = \int_X f\,\overline{g} \, d\mu" />
                <p>を <InlineMath math="f" /> と <InlineMath math="g" /> の<b>内積（inner product）</b>という。実数値関数のみを考えるときは共役 <InlineMath math="\overline{g}" /> を <InlineMath math="g" /> とする。<InlineMath math="\langle f, g \rangle = 0" /> のとき、<InlineMath math="f" /> と <InlineMath math="g" /> は<b>直交する</b>といい、<InlineMath math="f \perp g" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.6-1 (正規直交系)">
                <p><InlineMath math="L^2([0, 1])" /> で <InlineMath math="e_n(x) = e^{2\pi i n x}" />（<InlineMath math="n \in \mathbb{Z}" />）とする。<InlineMath math="e_m \overline{e_n} = e^{2\pi i (m - n)x}" /> なので、<InlineMath math="m = n" /> ならば <InlineMath math="\displaystyle \langle e_n, e_n \rangle = \int_0^1 1 \, dx = 1" /> である。<InlineMath math="m \neq n" /> ならば、<InlineMath math="k = m - n \neq 0" /> として</p>
                <BlockMath math="\langle e_m, e_n \rangle = \Bigl[\frac{e^{2\pi i k x}}{2\pi i k}\Bigr]_0^1 = \frac{1 - 1}{2\pi i k} = 0" />
                <p>である。よって <InlineMath math="\langle e_m, e_n \rangle = \delta_{mn}" />（クロネッカーのデルタ）であり、<InlineMath math="\{e_n\}" /> は<b>正規直交系</b>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内積が定義され、完備であるような空間をヒルベルト空間と呼びます。正確には、複素ベクトル空間 <InlineMath math="H" /> 上の関数 <InlineMath math="\langle \cdot, \cdot \rangle" /> が、第1変数について線形、<InlineMath math="\langle g, f \rangle = \overline{\langle f, g \rangle}" />、<InlineMath math="\langle f, f \rangle \ge 0" /> で等号は <InlineMath math="f = 0" /> のときに限る、という条件を満たすとき内積といい、<InlineMath math="\|f\| = \langle f, f \rangle^{1/2}" /> について完備な内積空間を<b>ヒルベルト空間（Hilbert space）</b>といいます。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 4.6-1 (<InlineMath math="L^2" /> はヒルベルト空間)</span>}>
                <p><InlineMath math="\langle \cdot, \cdot \rangle" /> は <InlineMath math="L^2(\mu)" /> 上の内積であり、<InlineMath math="\|f\|_2 = \langle f, f \rangle^{1/2}" /> を満たす。<InlineMath math="L^2(\mu)" /> はこの内積についてヒルベルト空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>内積の有限性</b>：<InlineMath math="|f\overline{g}| = |f||g|" /> なので、コーシー＝シュワルツの不等式（Example 4.3-2）より <InlineMath math="\int |f\overline{g}| \le \|f\|_2\|g\|_2 < \infty" /> であり、<InlineMath math="f\overline{g}" /> は可積分である。a.e. で等しい関数に取り替えても積分は変わらないので、内積は同値類に対して定まる。</p>
                <p><b>内積の公理</b>：第1変数についての線形性は積分の線形性による。<InlineMath math="\overline{\int h} = \int \overline{h}" /> より <InlineMath math="\langle g, f \rangle = \overline{\langle f, g \rangle}" /> である。<InlineMath math="\langle f, f \rangle = \int |f|^2 = \|f\|_2^2 \ge 0" /> であり、等号は <InlineMath math="f = 0" /> a.e. のときに限る（Proposition 4.1-2）。</p>
                <p><b>完備性</b>：リース＝フィッシャーの定理（Theorem 4.4-1）による。複素数値の場合は、<InlineMath math="|{\operatorname{Re} f}|, |{\operatorname{Im} f}| \le |f| \le |{\operatorname{Re} f}| + |{\operatorname{Im} f}|" /> より、実部と虚部のそれぞれに実数値の場合を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                内積から来るノルムは、中線定理 <InlineMath math="\|f + g\|^2 + \|f - g\|^2 = 2(\|f\|^2 + \|g\|^2)" /> を満たします（内積を展開すればわかります）。これを使うと、ノルムが内積から来るかどうかを判定できます。
            </p>

            <ContentBox type="example" title="Example 4.6-2 (中線定理による判定)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f = \mathbf{1}_{[0, 1/2]}" />、<InlineMath math="g = \mathbf{1}_{[1/2, 1]}" /> とする。</p>
                <p>(1) <InlineMath math="L^2" /> ノルムでは、<InlineMath math="|f \pm g| = 1" /> a.e. なので左辺は <InlineMath math="1 + 1 = 2" />、右辺は <InlineMath math="2(1/2 + 1/2) = 2" /> であり、中線定理が成り立つ。</p>
                <p>(2) <InlineMath math="L^1" /> ノルムでは、<InlineMath math="\|f \pm g\|_1 = 1" />、<InlineMath math="\|f\|_1 = \|g\|_1 = 1/2" /> なので、左辺は <InlineMath math="1 + 1 = 2" />、右辺は <InlineMath math="2(1/4 + 1/4) = 1" /> であり、中線定理が成り立たない。よって <InlineMath math="L^1([0, 1])" /> のノルムは内積から来ない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影定理とリースの表現定理</h2>

            <p className="leading-relaxed">
                ユークリッド空間では、点から平面へ垂線を下ろすことができます。ヒルベルト空間でも、完備性と中線定理を使えば、閉部分空間への「垂線の足」が存在します。<InlineMath math="M \subset H" /> について <InlineMath math="h \perp M" /> とは、すべての <InlineMath math="m \in M" /> で <InlineMath math="\langle h, m \rangle = 0" /> となることです。
            </p>

            <ContentBox type="theorem" title="Theorem 4.6-2 (射影定理)">
                <p><InlineMath math="H" /> をヒルベルト空間、<InlineMath math="M" /> を <InlineMath math="H" /> の閉部分空間とする。各 <InlineMath math="f \in H" /> は</p>
                <BlockMath math="f = g + h, \qquad g \in M, \quad h \perp M" />
                <p>と一意に分解される。さらに <InlineMath math="g" /> は <InlineMath math="M" /> の中で <InlineMath math="f" /> に最も近い元であり、<InlineMath math="\displaystyle \|f - g\| = \inf_{m \in M} \|f - m\|" /> を満たす。<InlineMath math="g" /> を <InlineMath math="f" /> の <InlineMath math="M" /> への<b>直交射影</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>最近点の存在</b>：<InlineMath math="\displaystyle d = \inf_{m \in M} \|f - m\|" /> とし、<InlineMath math="g_n \in M" /> を <InlineMath math="\|f - g_n\|^2 < d^2 + 1/n" /> となるようにとる。<InlineMath math="f - g_n" /> と <InlineMath math="f - g_m" /> に中線定理を使うと、<InlineMath math="(g_n + g_m)/2 \in M" /> より <InlineMath math="\|f - (g_n + g_m)/2\| \ge d" /> なので</p>
                <BlockMath math="\begin{aligned} \|g_n - g_m\|^2 &= 2\|f - g_n\|^2 + 2\|f - g_m\|^2 \\ &\quad - 4\Bigl\|f - \frac{g_n + g_m}{2}\Bigr\|^2 \\ &< \frac{2}{n} + \frac{2}{m} \end{aligned}" />
                <p>である。よって <InlineMath math="(g_n)" /> はコーシー列であり、<InlineMath math="H" /> の完備性と <InlineMath math="M" /> が閉であることから、極限 <InlineMath math="g \in M" /> をもつ。ノルムの連続性より <InlineMath math="\|f - g\| = d" /> である。</p>
                <p><b>直交性</b>：<InlineMath math="h = f - g" /> とし、<InlineMath math="m \in M" />、<InlineMath math="c = \langle h, m \rangle" /> とする。実数 <InlineMath math="s > 0" /> について <InlineMath math="g + scm \in M" /> なので <InlineMath math="\|h - scm\|^2 \ge d^2 = \|h\|^2" /> であり、展開すると</p>
                <BlockMath math="-2s|c|^2 + s^2|c|^2\|m\|^2 \ge 0" />
                <p>である。<InlineMath math="s" /> で割って <InlineMath math="s \to 0" /> とすると <InlineMath math="|c|^2 \le 0" /> なので、<InlineMath math="\langle h, m \rangle = 0" /> である。</p>
                <p><b>一意性</b>：<InlineMath math="f = g + h = g' + h'" /> ならば、<InlineMath math="g - g' = h' - h" /> は <InlineMath math="M" /> に属し、かつ <InlineMath math="M" /> と直交するので、自分自身と直交し <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                最も簡単な閉部分空間である定数関数の空間に射影すると、射影は平均値になります。
            </p>

            <ContentBox type="example" title="Example 4.6-3 (定数関数への射影)">
                <p><InlineMath math="L^2([0, 1])" /> の定数関数全体 <InlineMath math="M" /> は1次元の部分空間であり、閉である。<InlineMath math="f(x) = x" /> の射影 <InlineMath math="g = c" /> は、<InlineMath math="f - c \perp 1" />、すなわち <InlineMath math="\displaystyle \int_0^1 (x - c) \, dx = 1/2 - c = 0" /> から <InlineMath math="c = 1/2" />（<InlineMath math="f" /> の平均値）である。実際 <InlineMath math="\|x - c\|_2^2 = 1/3 - c + c^2" /> は <InlineMath math="c = 1/2" /> で最小値 <InlineMath math="1/12" /> をとる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                射影定理の重要な帰結が、ヒルベルト空間上の連続な線形汎関数は内積で表される、というリースの表現定理です。線形汎関数 <InlineMath math="\Phi: H \to \mathbb{C}" /> が<b>有界</b>であるとは、<InlineMath math="|\Phi(f)| \le C\|f\|" /> となる定数 <InlineMath math="C" /> があることであり、そのような <InlineMath math="C" /> の最小値を <InlineMath math="\|\Phi\|" /> と書きます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.6-3 (リースの表現定理（ヒルベルト空間版）)">
                <p><InlineMath math="H" /> をヒルベルト空間、<InlineMath math="\Phi" /> を <InlineMath math="H" /> 上の有界線形汎関数とする。このとき <InlineMath math="g \in H" /> で、すべての <InlineMath math="f \in H" /> について</p>
                <BlockMath math="\Phi(f) = \langle f, g \rangle" />
                <p>を満たすものがただ一つ存在し、<InlineMath math="\|\Phi\| = \|g\|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>存在</b>：<InlineMath math="\Phi = 0" /> ならば <InlineMath math="g = 0" /> とすればよい。<InlineMath math="\Phi \neq 0" /> とし、<InlineMath math="N = \{f \mid \Phi(f) = 0\}" /> とおく。<InlineMath math="\Phi" /> は有界なので連続であり、<InlineMath math="N" /> は閉部分空間で、<InlineMath math="N \neq H" /> である。<InlineMath math="f_0 \notin N" /> をとり、射影定理で <InlineMath math="f_0 = n + h" />（<InlineMath math="n \in N" />、<InlineMath math="h \perp N" />）と分解すると、<InlineMath math="h \neq 0" /> である。<InlineMath math="u = h/\|h\|" /> とおくと <InlineMath math="u \perp N" />、<InlineMath math="\|u\| = 1" /> であり、<InlineMath math="u \notin N" /> なので <InlineMath math="\Phi(u) \neq 0" /> である。</p>
                <p>任意の <InlineMath math="f" /> について、<InlineMath math="f - \frac{\Phi(f)}{\Phi(u)} u" /> は <InlineMath math="\Phi" /> の値が <InlineMath math="0" /> なので <InlineMath math="N" /> に属し、<InlineMath math="u" /> と直交する。よって</p>
                <BlockMath math="\langle f, u \rangle - \frac{\Phi(f)}{\Phi(u)} = 0" />
                <p>であり、<InlineMath math="\Phi(f) = \Phi(u)\langle f, u \rangle = \langle f, \overline{\Phi(u)} u \rangle" /> である。<InlineMath math="g = \overline{\Phi(u)} u" /> とおけばよい。</p>
                <p><b>一意性</b>：<InlineMath math="g, g'" /> がともに条件を満たせば、すべての <InlineMath math="f" /> で <InlineMath math="\langle f, g - g' \rangle = 0" /> であり、<InlineMath math="f = g - g'" /> とすると <InlineMath math="g = g'" /> である。</p>
                <p><b>ノルム</b>：コーシー＝シュワルツの不等式 <InlineMath math="|\langle f, g \rangle| \le \|f\|\|g\|" />（内積空間で一般に成り立つ）より <InlineMath math="\|\Phi\| \le \|g\|" /> である。<InlineMath math="\Phi(g) = \|g\|^2" /> なので、<InlineMath math="g \neq 0" /> ならば <InlineMath math="\|\Phi\| \ge \|g\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                積分で定まる汎関数で、表現する関数とノルムを求めてみます。
            </p>

            <ContentBox type="example" title="Example 4.6-4 (積分汎関数の表現)">
                <p><InlineMath math="L^2([0, 1])" /> 上の <InlineMath math="\displaystyle \Phi(f) = \int_0^{1/2} f \, dx" /> は線形であり、<InlineMath math="g = \mathbf{1}_{[0, 1/2]}" /> とすると</p>
                <BlockMath math="\Phi(f) = \int_0^1 f \, \overline{g} \, dx = \langle f, g \rangle" />
                <p>である。Theorem 4.6-3 より <InlineMath math="\|\Phi\| = \|g\|_2 = (1/2)^{1/2} = 1/\sqrt{2}" /> である。実際、コーシー＝シュワルツの不等式より <InlineMath math="|\Phi(f)| \le \|f\|_2/\sqrt{2}" /> であり、<InlineMath math="f = g" /> のとき <InlineMath math="\Phi(g) = 1/2 = \|g\|_2 / \sqrt{2}" /> で等号が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="L^2" /> のヒルベルト空間としての構造は、フーリエ解析の土台になります。
            </p>

            <ContentBox type="remark" title="フーリエ解析への繋がり">
                <p>Example 4.6-1 の正規直交系 <InlineMath math="\{e^{2\pi i n x}\}" /> は、実は <InlineMath math="L^2([0, 1])" /> の<b>完全正規直交系</b>であり、任意の <InlineMath math="f \in L^2([0, 1])" /> はフーリエ級数 <InlineMath math="\sum \langle f, e_n \rangle e_n" /> に <InlineMath math="L^2" /> の意味で展開されます。このとき<b>パーセヴァルの等式</b> <InlineMath math="\|f\|_2^2 = \sum |\langle f, e_n \rangle|^2" /> が成り立ちます。射影定理は、有限個の <InlineMath math="e_n" /> が張る空間への射影がフーリエ級数の部分和であることを意味し、部分和が <InlineMath math="L^2" /> で最良の近似であることを保証します（フーリエ解析）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「ヒルベルト空間としての<InlineMath math="L^2" />」の説明を終えます。最後に、この節の要点を振り返っておきます。次の第5章では「直積測度とフビニの定理」を学びます。
            </p>

            <ContentBox type="note" title="§4.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="L^2" /> は内積 <InlineMath math="\langle f, g \rangle = \int f \overline{g} \, d\mu" /> によりヒルベルト空間である。<InlineMath math="L^1" /> のノルムは中線定理を満たさず、内積から来ない。</li>
                    <li>ヒルベルト空間の閉部分空間 <InlineMath math="M" /> について、各元は <InlineMath math="M" /> の元と <InlineMath math="M" /> に直交する元の和に一意に分解され、前者は最近点である（射影定理）。</li>
                    <li>ヒルベルト空間上の有界線形汎関数は、ただ一つの元との内積で表され、ノルムはその元のノルムに等しい（リースの表現定理）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
