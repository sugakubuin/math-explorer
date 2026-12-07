import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompletionOfNormedSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">完備でないノルム空間は、足りない極限を付け加えて完備にできます。有理数から実数を作ったのと同じ操作です。本節では、ノルム空間の完備化が存在して本質的に一意であることを示し、有界線形な対応が完備化に延長できることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備化の存在</h2>
            <p className="leading-relaxed">完備化とは、もとの空間を稠密な部分空間として含む完備な空間です。「同じ空間として含む」ことを述べるために、ノルムを保つ線形写像を使います。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (等長写像と完備化)">
                <p>ノルム空間の間の線形写像 <InlineMath math="J : X \to Y" /> がすべての <InlineMath math="x" /> で</p>
                <BlockMath math="\|Jx\| = \|x\|" />
                <p>を満たすとき、<InlineMath math="J" /> を<b>線形等長写像（linear isometry）</b>という。全射な線形等長写像を<b>等長同型（isometric isomorphism）</b>という。バナッハ空間 <InlineMath math="\widehat{X}" /> と線形等長写像 <InlineMath math="J : X \to \widehat{X}" /> の組で、<InlineMath math="J(X)" /> が <InlineMath math="\widehat{X}" /> で稠密なものを、<InlineMath math="X" /> の<b>完備化（completion）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (数列空間の完備化)">
                <p><InlineMath math="c_{00}" /> にノルム <InlineMath math="\|\cdot\|_\infty" /> を与える。包含写像 <InlineMath math="J : c_{00} \to c_0" /> は等長であり、<InlineMath math="x \in c_0" /> は最初の <InlineMath math="n" /> 項を残した数列 <InlineMath math="x^{(n)}" /> で <InlineMath math="\displaystyle \|x - x^{(n)}\|_\infty = \sup_{k>n}|x_k| \to 0" /> と近似できる。<InlineMath math="c_0" /> は完備なので、<InlineMath math="c_0" /> が <InlineMath math="c_{00}" /> の完備化である。ノルムを <InlineMath math="\|\cdot\|_p" />（<InlineMath math="p<\infty" />）に変えると、完備化は <InlineMath math="\ell^p" /> になる。</p>
            </ContentBox>
            <p className="leading-relaxed">一般のノルム空間についても、距離空間の完備化を使えば存在が示せます。追加で確かめるのは、線形構造が延長できることです。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (完備化の存在)">
                <p>任意のノルム空間 <InlineMath math="X" /> は完備化をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> のコーシー列全体を <InlineMath math="\mathcal{C}" /> とする。成分ごとの和とスカラー倍で <InlineMath math="\mathcal{C}" /> はベクトル空間になる。<InlineMath math="\bigl|\|x_m\| - \|x_n\|\bigr| \le \|x_m - x_n\|" /> より <InlineMath math="\displaystyle \lim \|x_n\|" /> が存在し、<InlineMath math="\displaystyle q((x_n)) = \lim\|x_n\|" /> は <InlineMath math="\mathcal{C}" /> 上のセミノルムである。<InlineMath math="\mathcal{N} = \{ q = 0 \}" /> は部分空間なので、<InlineMath math="\widehat{X} = \mathcal{C}/\mathcal{N}" /> 上で <InlineMath math="\displaystyle \|[(x_n)]\| = \lim \|x_n\|" /> はノルムになる。<InlineMath math="Jx = [(x, x, \ldots)]" /> は線形等長である。</p>
                <p>稠密性を示す。<InlineMath math="\xi = [(x_n)]" /> に対して</p>
                <BlockMath math="\|\xi - Jx_k\| = \lim_{n\to\infty} \|x_n - x_k\|" />
                <p>であり、コーシー列の定義から右辺は <InlineMath math="k \to \infty" /> で <InlineMath math="0" /> に近づく。</p>
                <p>完備性を示す。<InlineMath math="(\xi_k)" /> を <InlineMath math="\widehat{X}" /> のコーシー列とする。稠密性より <InlineMath math="y_k \in X" /> を <InlineMath math="\|\xi_k - Jy_k\| < 1/k" /> にとる。<InlineMath math="\|y_j - y_k\| = \|Jy_j - Jy_k\|" /> は</p>
                <BlockMath math="\frac1j + \|\xi_j - \xi_k\| + \frac1k" />
                <p>以下なので、<InlineMath math="(y_k)" /> はコーシー列である。<InlineMath math="\eta = [(y_k)]" /> とおくと、<InlineMath math="\|\xi_k - \eta\| \le 1/k + \|Jy_k - \eta\| \to 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有界な写像の延長と一意性</h2>
            <p className="leading-relaxed">完備化が「ただ1つ」であることは、稠密な部分空間で定義された写像の延長から従います。この延長定理は、以後の章でくり返し使います。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (稠密部分空間からの延長)">
                <p><InlineMath math="D" /> をノルム空間 <InlineMath math="X" /> の稠密な部分空間、<InlineMath math="Y" /> をバナッハ空間とする。線形写像 <InlineMath math="T : D \to Y" /> が定数 <InlineMath math="C" /> に対して <InlineMath math="\|Tx\| \le C\|x\|" />（<InlineMath math="x \in D" />）を満たすならば、同じ評価を満たす線形写像 <InlineMath math="\widetilde{T} : X \to Y" /> で <InlineMath math="D" /> 上 <InlineMath math="T" /> に一致するものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \in X" /> に対し <InlineMath math="x_n \in D" /> を <InlineMath math="x_n \to x" /> にとる。<InlineMath math="\|Tx_m - Tx_n\| \le C\|x_m - x_n\|" /> より <InlineMath math="(Tx_n)" /> はコーシー列なので収束する。<InlineMath math="\displaystyle \widetilde{T}x = \lim Tx_n" /> とおく。別の近似列 <InlineMath math="x_n'" /> をとっても <InlineMath math="\|Tx_n - Tx_n'\| \le C\|x_n - x_n'\| \to 0" /> なので、定義は well-defined である。線形性と <InlineMath math="\|\widetilde{T}x\| \le C\|x\|" /> は極限をとればよい。一意性は、この評価をもつ写像が連続であることと <InlineMath math="D" /> の稠密性から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">延長定理を使うと、2つの完備化の間の同型がすぐに作れます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-3 (完備化の一意性)">
                <p><InlineMath math="(\widehat{X}_1, J_1)" />、<InlineMath math="(\widehat{X}_2, J_2)" /> がともに <InlineMath math="X" /> の完備化ならば、等長同型 <InlineMath math="U : \widehat{X}_1 \to \widehat{X}_2" /> で</p>
                <BlockMath math="U J_1 = J_2" />
                <p>を満たすものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T = J_2 J_1^{-1} : J_1(X) \to \widehat{X}_2" /> は線形等長である。Theorem 2.3-2 より、<InlineMath math="\widehat{X}_1" /> 全体への延長 <InlineMath math="U" /> がただ1つある。ノルムの連続性から <InlineMath math="U" /> も等長である。等長写像の像は完備なので閉であり（Proposition 2.1-1 (2)）、稠密な <InlineMath math="J_2(X)" /> を含むので <InlineMath math="U" /> は全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一意性のおかげで、完備化は「どう作ったか」を気にせず、使いやすい具体的な形で扱えます。</p>

            <ContentBox type="example" title="Example 2.3-2 (積分ノルムの完備化)">
                <p><InlineMath math="C[a,b]" /> にノルム <InlineMath math="\|\cdot\|_p" />（<InlineMath math="1 \le p < \infty" />）を与える。<InlineMath math="C[a,b]" /> は <InlineMath math="L^p(a,b)" /> で稠密であり（3-3 測度論 Theorem 4.5-2）、<InlineMath math="L^p(a,b)" /> は完備である。したがって <InlineMath math="L^p(a,b)" /> がこのノルム空間の完備化である。</p>
            </ContentBox>
            <p className="leading-relaxed">延長定理の応用として、積分の定義の拡張を挙げます。</p>

            <ContentBox type="example" title="Example 2.3-3 (連続関数から積分可能関数へ)">
                <p><InlineMath math="D = C[a,b]" />、<InlineMath math="X = L^1(a,b)" />、<InlineMath math="\displaystyle Tf = \int_a^b f(t)\,dt" /> とすると <InlineMath math="|Tf| \le \|f\|_1" /> である。Theorem 2.3-2 による延長 <InlineMath math="\widetilde{T}" /> は、ルベーグ積分そのものである。このように、扱いやすい稠密部分空間で定義して評価を示し、全体に広げるのが関数解析の基本的な方法である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ソボレフ空間への道">
                <p>偏微分方程式では、<InlineMath math="\|u\|_2^2 + \|u'\|_2^2" /> の平方根をノルムとして、滑らかな関数の空間を完備化した空間を使います。これがソボレフ空間です。完備化した結果の元は、通常の意味では微分できないことがありますが、弱い意味の導関数をもちます。詳しくは 5-2 偏微分方程式で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備化は、もとの空間を稠密に含むバナッハ空間である（Definition 2.3-1）。</li>
                    <li>完備化は存在し、等長同型を除いて一意である（Theorem 2.3-1、Theorem 2.3-3）。</li>
                    <li>稠密部分空間上の評価 <InlineMath math="\|Tx\| \le C\|x\|" /> をもつ線形写像は、全体に一意に延長できる（Theorem 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
