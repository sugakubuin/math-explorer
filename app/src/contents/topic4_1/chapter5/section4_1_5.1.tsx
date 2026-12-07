import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DualSpaceAndDualNorm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ハーン＝バナッハの定理により、ノルム空間には多くの連続線形汎関数があることがわかりました。本章では、その全体を1つの空間として調べます。汎関数はベクトルを「測定する装置」であり、測定値を通して空間を調べるのが双対の考え方です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">双対空間</h2>
            <p className="leading-relaxed">有限次元の線形代数では、線形汎関数全体を双対空間と呼びました。ノルム空間では、連続なものに限ります。</p>

            <ContentBox type="definition" title="Definition 5.1-1 (双対空間と双対ノルム)">
                <p>ノルム空間 <InlineMath math="X" /> 上の有界線形汎関数全体 <InlineMath math="B(X, \mathbb{K})" /> を <InlineMath math="X" /> の<b>双対空間（dual space）</b>、または<b>共役空間</b>といい、<InlineMath math="X^*" />（<InlineMath math="X'" /> とも書く）で表す。そのノルム</p>
                <BlockMath math="\|f\| = \sup_{\|x\| \le 1} |f(x)|" />
                <p>を<b>双対ノルム（dual norm）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (有限次元の双対ノルム)">
                <p><InlineMath math="\mathbb{K}^n" /> の汎関数は <InlineMath math="\displaystyle f(x) = \sum a_i x_i" /> と書ける。<InlineMath math="X" /> のノルムが <InlineMath math="\|\cdot\|_\infty" /> なら <InlineMath math="\displaystyle \|f\| = \sum |a_i|" />、<InlineMath math="\|\cdot\|_1" /> なら <InlineMath math="\|f\| = \max |a_i|" />、<InlineMath math="\|\cdot\|_2" /> なら <InlineMath math="\displaystyle \|f\| = (\sum |a_i|^2)^{1/2}" /> である。もとのノルムによって、双対ノルムは変わる。</p>
            </ContentBox>
            <p className="leading-relaxed">Theorem 3.2-1 より、<InlineMath math="X^*" /> は <InlineMath math="X" /> が完備でなくてもバナッハ空間です。また、有界線形汎関数と元の関係は、次の2つの式で対称な形になります。</p>
            <BlockMath math="\begin{aligned} |f(x)| &\le \|f\|\,\|x\|, \\ \|x\| &= \max_{\|f\| \le 1} |f(x)| \end{aligned}" />
            <p className="leading-relaxed">第2の式は Corollary 4.2-1 です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2双対と標準的な埋め込み</h2>
            <p className="leading-relaxed"><InlineMath math="X^*" /> もノルム空間なので、その双対 <InlineMath math="(X^*)^*" /> を考えられます。<InlineMath math="X" /> の元は、汎関数に値をとらせることで、<InlineMath math="X^*" /> 上の汎関数とみなせます。</p>

            <ContentBox type="definition" title="Definition 5.1-2 (第2双対と標準埋め込み)">
                <p><InlineMath math="X^{\ast\ast} = (X^*)^*" /> を <InlineMath math="X" /> の<b>第2双対（bidual）</b>という。<InlineMath math="x \in X" /> に対し <InlineMath math="J x \in X^{\ast\ast}" /> を</p>
                <BlockMath math="(Jx)(f) = f(x) \qquad (f \in X^*)" />
                <p>で定める。<InlineMath math="J : X \to X^{\ast\ast}" /> を<b>標準埋め込み（canonical embedding）</b>、または自然な埋め込みという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (有限次元の場合)">
                <p><InlineMath math="\dim X = n" /> ならば <InlineMath math="\dim X^* = \dim X^{\ast\ast} = n" /> であり、単射な線形写像 <InlineMath math="J" /> は全射になる。したがって <InlineMath math="X" /> と <InlineMath math="X^{\ast\ast}" /> は <InlineMath math="J" /> により同一視できる。</p>
            </ContentBox>
            <p className="leading-relaxed">無限次元でも、<InlineMath math="J" /> はノルムを保ちます。全射になるかどうかは 5.4 節で調べます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (標準埋め込みは等長)">
                <p>標準埋め込み <InlineMath math="J : X \to X^{\ast\ast}" /> は線形等長写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形性は定義から従う。Corollary 4.2-1 (2) より</p>
                <BlockMath math="\|Jx\| = \sup_{\|f\| \le 1} |f(x)| = \|x\|" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、完備化の別の作り方が得られます。<InlineMath math="\overline{J(X)}" /> はバナッハ空間 <InlineMath math="X^{\ast\ast}" /> の閉部分空間なので、<InlineMath math="X" /> の完備化です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零化空間</h2>
            <p className="leading-relaxed">部分空間と、それを消す汎関数の対応を準備します。線形代数の直交補空間の役割をします。</p>

            <ContentBox type="definition" title="Definition 5.1-3 (零化空間)">
                <p><InlineMath math="M \subset X" />、<InlineMath math="N \subset X^*" /> に対し、<b>零化空間（annihilator）</b>を次で定める。</p>
                <BlockMath math="\begin{aligned} M^\perp &= \{ f \in X^* \mid f(x) = 0 \ (x \in M) \}, \\ {}^\perp N &= \{ x \in X \mid f(x) = 0 \ (f \in N) \} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (平面の中の直線)">
                <p><InlineMath math="X = \mathbb{R}^2" /> で <InlineMath math="M" /> を直線 <InlineMath math="\{(t, t)\}" /> とすると、<InlineMath math="M^\perp" /> は <InlineMath math="f(x) = c(x_1 - x_2)" /> の形の汎関数全体である。<InlineMath math="{}^\perp(M^\perp) = M" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">零化の操作を2回行うと、もとの部分空間の閉包に戻ります。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (二重の零化空間)">
                <p>部分空間 <InlineMath math="M \subset X" /> に対して、次が成り立つ。</p>
                <BlockMath math="{}^\perp(M^\perp) = \overline{M}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in M" /> はすべての <InlineMath math="f \in M^\perp" /> で <InlineMath math="f(x) = 0" /> なので <InlineMath math="M \subset {}^\perp(M^\perp)" /> である。右辺は閉なので <InlineMath math="\overline{M}" /> も含まれる。<InlineMath math="x \notin \overline{M}" /> ならば、Theorem 4.2-1 により <InlineMath math="f \in M^\perp" /> で <InlineMath math="f(x) \ne 0" /> のものがあるので、<InlineMath math="x \notin {}^\perp(M^\perp)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">部分空間と商空間の双対は、零化空間で記述できます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (部分空間と商空間の双対)">
                <p><InlineMath math="M" /> を <InlineMath math="X" /> の閉部分空間とする。次の2つの等長同型がある。</p>
                <BlockMath math="\begin{aligned} M^* &\cong X^*/M^\perp, \\ (X/M)^* &\cong M^\perp \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>制限写像 <InlineMath math="R : X^* \to M^*" />、<InlineMath math="Rf = f|_M" /> の核は <InlineMath math="M^\perp" /> である。Theorem 4.1-2 より <InlineMath math="R" /> は全射で、<InlineMath math="g \in M^*" /> のノルムを保つ延長 <InlineMath math="F" /> がある。<InlineMath math="Rf = g" /> ならば <InlineMath math="\|f\| \ge \|g\| = \|F\|" /> なので、商ノルムは <InlineMath math="\|F + M^\perp\| = \|g\|" /> である。よって第1の同型を得る。</p>
                <p><InlineMath math="q : X \to X/M" /> を商写像とする。<InlineMath math="h \in (X/M)^*" /> に <InlineMath math="h \circ q \in M^\perp" /> を対応させる。<InlineMath math="f \in M^\perp" /> は <InlineMath math="h(x + M) = f(x)" /> により一意に <InlineMath math="h" /> を定めるので全単射である。<InlineMath math="|f(x)| = |f(x - m)| \le \|f\|\,\|x - m\|" /> より <InlineMath math="\|h\| \le \|f\|" /> であり、<InlineMath math="\|q\| \le 1" /> より <InlineMath math="\|f\| \le \|h\|" /> なので、等長である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで、部分空間と商空間の双対が、<InlineMath math="X^*" /> の言葉で書けました。</p>

            <ContentBox type="remark" title="双対という考え方">
                <p>汎関数は、物理でいえば「観測量」にあたります。状態そのものを直接見るのではなく、すべての観測値を知ることで状態を特定する、というのが Corollary 4.2-1 (3) の内容です。超関数（5-2 偏微分方程式）は、この考え方を徹底して、関数を「テスト関数への作用」として定義し直したものです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="X^*" /> は双対ノルムに関してバナッハ空間である（Definition 5.1-1）。</li>
                    <li><InlineMath math="X" /> は標準埋め込みで第2双対に等長に埋め込まれる（Theorem 5.1-1）。</li>
                    <li>零化空間について <InlineMath math="{}^\perp(M^\perp) = \overline{M}" /> が成り立つ（Proposition 5.1-1）。</li>
                    <li>部分空間の双対は商、商の双対は零化空間である（Theorem 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
