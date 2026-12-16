import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_8_1 } from '../figures/Figures';

export default function LocalCompactnessAndCompactification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章の締めくくりとして、コンパクト性を少し弱めた概念である<strong>局所コンパクト性</strong>と、コンパクトでない空間に「無限遠点」を一つ付け加えてコンパクトにする<strong>1点コンパクト化</strong>について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所コンパクト空間</h2>

            <p>
                ユークリッド空間 <InlineMath math="\mathbb{R}^n" /> は全体としてはコンパクトではありませんが、一箇所に注目すれば「コンパクトな近傍」に囲まれています。このような性質を局所コンパクト性と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 7.8-1 (局所コンパクト空間)">
                <p>
                    ハウスドルフ空間 <InlineMath math="X" /> が<strong>局所コンパクト (Locally compact)</strong> であるとは、
                    すべての点 <InlineMath math="x \in X" /> がコンパクトな近傍を持つことをいう。
                </p>
                <p className="mt-2">
                    すなわち、あるコンパクト集合 <InlineMath math="K \subset X" /> と開集合 <InlineMath math="U \subset X" /> が存在して、
                    <BlockMath math="x \in U \subset K" />
                    を満たす。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.8-1 (局所コンパクト空間の例)">
                <p>(1) コンパクト・ハウスドルフ空間 <InlineMath math="X" /> は局所コンパクトである。<InlineMath math="x \in X" /> について <InlineMath math="x \in U = X \subset K = X" /> とすればよい。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}^n" /> は局所コンパクトである。<InlineMath math="x" /> を中心とする半径 <InlineMath math="1" /> の開球 <InlineMath math="U" /> は、閉球 <InlineMath math="K" /> に含まれ、<InlineMath math="K" /> は有界閉集合であるからコンパクトである（Theorem 7.5-1）。</p>
                <p className="mt-2">(3) 離散空間は局所コンパクトである。<InlineMath math="x \in \{x\} \subset \{x\}" /> であり、一点集合はコンパクトである。</p>
                <p className="mt-2">(4) <InlineMath math="\mathbb{Q}" />（相対位相）は局所コンパクトでない。<InlineMath math="0 \in U \subset K" /> をみたすコンパクト集合 <InlineMath math="K \subset \mathbb{Q}" /> があったとする。<InlineMath math="K" /> は <InlineMath math="\mathbb{R}" /> でもコンパクトであるから、<InlineMath math="\mathbb{R}" /> の閉集合である（Theorem 7.2-2）。ところが <InlineMath math="U" /> は <InlineMath math="0" /> を含む開区間と <InlineMath math="\mathbb{Q}" /> の共通部分 <InlineMath math="(-\varepsilon, \varepsilon) \cap \mathbb{Q}" /> を含み、これは <InlineMath math="(-\varepsilon, \varepsilon)" /> で稠密であるから、<InlineMath math="K" /> の閉包は <InlineMath math="(-\varepsilon, \varepsilon)" /> を含む。<InlineMath math="K" /> は閉集合なので <InlineMath math="(-\varepsilon, \varepsilon) \subset K \subset \mathbb{Q}" /> となり、矛盾する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">Alexandroff の 1 点コンパクト化</h2>

            <p>
                局所コンパクトだがコンパクトでない空間に、仮想的な「1点」を付け加えることで、全体をコンパクトにすることができます。
            </p>

            <ContentBox type="definition" title="Definition 7.8-2 (1 点コンパクト化)">
                <p><InlineMath math="X" /> をコンパクトでない局所コンパクト・ハウスドルフ空間とする。<InlineMath math="X" /> に新しい点 <InlineMath math="\infty" />（無限遠点）を付け加えた集合 <InlineMath math="X^* = X \cup \{\infty\}" /> 上に、次の集合族を開集合系とする位相を定める。</p>
                <BlockMath math="\mathcal{O}^* = \mathcal{O}_X \cup \{ X^* \setminus K \mid K \subset X \text{ はコンパクト} \}" />
                <p className="mt-2">この位相空間 <InlineMath math="X^*" /> を <InlineMath math="X" /> の <b>1 点コンパクト化（one-point compactification）</b> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.8-2 (1 点コンパクト化のイメージ)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> の 1 点コンパクト化 <InlineMath math="\mathbb{R}^* = \mathbb{R} \cup \{\infty\}" /> を考える。コンパクト集合 <InlineMath math="K" /> は有界閉集合であるから、<InlineMath math="\infty" /> を含む開集合は、<InlineMath math="M > 0" /> について <InlineMath math="(-\infty, -M) \cup (M, \infty) \cup \{\infty\}" /> を含む（<InlineMath math="K \subset [-M, M]" /> となるため）。したがって、<InlineMath math="\infty" /> の近傍は、プラス方向とマイナス方向の両方の「無限遠」を含む。これにより、直線の両端を1点 <InlineMath math="\infty" /> でつないだ円周のような空間が得られる（Example 7.8-3）。</p>
            </ContentBox>

            <Figure label="Figure 7.8-1" caption={<>1点コンパクト化。立体射影により、<InlineMath math="\mathbb{R}\cup\{\infty\}" /> は円周 <InlineMath math="S^1" /> と同相になる。</>}>
                <Fig7_8_1 />
            </Figure>


            <p>
                1 点コンパクト化の性質を、次の命題にまとめます。
            </p>
            <ContentBox type="proposition" title="Proposition 7.8-1 (コンパクト化の性質)">
                <p><InlineMath math="X" /> を局所コンパクト・ハウスドルフ空間でコンパクトでないものとし、<InlineMath math="X^*" /> をその 1 点コンパクト化とする。</p>
                <p className="mt-2">(1) <InlineMath math="\mathcal{O}^*" /> は <InlineMath math="X^*" /> の位相であり、<InlineMath math="X" /> はその開部分空間で、相対位相は <InlineMath math="X" /> の位相と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="X^*" /> はコンパクトである。</p>
                <p className="mt-2">(3) <InlineMath math="X^*" /> はハウスドルフ空間である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 以下では、<InlineMath math="X" /> のコンパクト集合は <InlineMath math="X" /> の閉集合であることを用いる（<InlineMath math="X" /> はハウスドルフ、Theorem 7.2-2）。<InlineMath math="\emptyset \in \mathcal{O}_X" />、<InlineMath math="X^* = X^* \setminus \emptyset" /> である。開集合 <InlineMath math="U_i \in \mathcal{O}_X" /> と、コンパクト集合 <InlineMath math="K_j" /> について、和集合は <InlineMath math="\displaystyle \bigcup U_i \cup \bigcup (X^* \setminus K_j) = X^* \setminus \left( \bigcap_j K_j \setminus \bigcup_i U_i \right)" /> であり、<InlineMath math="\displaystyle \bigcap_j K_j \setminus \bigcup U_i" /> は、コンパクト集合 <InlineMath math="K_{j_0}" /> の閉集合であるからコンパクトである（Proposition 7.2-1）。したがって、これは <InlineMath math="\mathcal{O}^*" /> に属する（<InlineMath math="K_j" /> がなければ <InlineMath math="\mathcal{O}_X" /> に属する）。有限個の共通部分については、<InlineMath math="U \cap U' \in \mathcal{O}_X" />、<InlineMath math="(X^* \setminus K) \cap (X^* \setminus K') = X^* \setminus (K \cup K')" />（<InlineMath math="K \cup K'" /> はコンパクト）、<InlineMath math="U \cap (X^* \setminus K) = U \setminus K = U \cap (X \setminus K) \in \mathcal{O}_X" />（<InlineMath math="K" /> は閉集合）である。よって <InlineMath math="\mathcal{O}^*" /> は位相である。<InlineMath math="X \in \mathcal{O}_X" /> より、<InlineMath math="X" /> は <InlineMath math="X^*" /> の開集合である。<InlineMath math="X^*" /> の開集合と <InlineMath math="X" /> の共通部分は、<InlineMath math="\mathcal{O}_X" /> の元か <InlineMath math="X \setminus K \in \mathcal{O}_X" /> であるから、相対位相は <InlineMath math="\mathcal{O}_X" /> に一致する。</p>
                <p className="mt-2">(2) <InlineMath math="\mathcal{U}" /> を <InlineMath math="X^*" /> の開被覆とする。<InlineMath math="\infty \in U_\infty" /> をみたす <InlineMath math="U_\infty \in \mathcal{U}" /> をとると、<InlineMath math="U_\infty = X^* \setminus K" />（<InlineMath math="K" /> は <InlineMath math="X" /> のコンパクト集合）の形である。<InlineMath math="\mathcal{U}" /> の元は <InlineMath math="K" /> を覆うので、<InlineMath math="K" /> のコンパクト性（Proposition 7.1-2）より有限個の <InlineMath math="U_1, \dots, U_n" /> で <InlineMath math="K" /> が覆われる。<InlineMath math="U_\infty, U_1, \dots, U_n" /> は <InlineMath math="X^*" /> を覆う有限部分被覆である。</p>
                <p className="mt-2">(3) 異なる 2 点 <InlineMath math="x, y \in X^*" /> をとる。<InlineMath math="x, y \in X" /> の場合は、<InlineMath math="X" /> のハウスドルフ性により、<InlineMath math="X" /> の開集合（<InlineMath math="X^*" /> の開集合でもある）で分離できる。<InlineMath math="x \in X" />、<InlineMath math="y = \infty" /> の場合は、<InlineMath math="X" /> の局所コンパクト性により <InlineMath math="x \in U \subset K" /> をみたす開集合 <InlineMath math="U" /> とコンパクト集合 <InlineMath math="K" /> がある。<InlineMath math="V = X^* \setminus K" /> は <InlineMath math="\infty" /> を含む開集合であり、<InlineMath math="U \cap V = \emptyset" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">幾何学的な例</h2>

            <p>
                1 点コンパクト化を幾何学的に捉えると、開いた空間が無限遠点で閉じられる様子がよく分かります。
            </p>

            <ContentBox type="example" title="Example 7.8-3 (実数直線の 1 点コンパクト化)">
                <p>実数直線 <InlineMath math="\mathbb{R}" /> の 1 点コンパクト化 <InlineMath math="\mathbb{R}^*" /> は、円周 <InlineMath math="S^1" /> と同相である。<InlineMath math="N = (0, 1) \in S^1" /> とし、<InlineMath math="h: S^1 \setminus \{N\} \to \mathbb{R}" />、<InlineMath math="h(x, y) = x/(1 - y)" />（ステレオ投影）は同相写像である（逆写像は <InlineMath math="t \mapsto (2t/(t^2 + 1), (t^2 - 1)/(t^2 + 1))" />）。<InlineMath math="H: S^1 \to \mathbb{R}^*" /> を、<InlineMath math="H(N) = \infty" />、その他では <InlineMath math="H = h" /> と定める。<InlineMath math="H" /> は全単射である。</p>
                <p className="mt-2"><InlineMath math="H" /> は連続である。<InlineMath math="S^1 \setminus \{N\}" /> は <InlineMath math="S^1" /> の開集合で、そこで <InlineMath math="H = h" /> は連続である。<InlineMath math="\infty" /> を含む開集合 <InlineMath math="\mathbb{R}^* \setminus K" />（<InlineMath math="K \subset \mathbb{R}" /> はコンパクト）の逆像は <InlineMath math="S^1 \setminus h^{-1}(K)" /> であり、<InlineMath math="h^{-1}(K)" /> はコンパクトであるから <InlineMath math="S^1" /> の閉集合である（Theorem 7.2-1、Theorem 7.2-2）。よって逆像は開集合である。したがって <InlineMath math="H" /> は、コンパクト空間 <InlineMath math="S^1" /> からハウスドルフ空間 <InlineMath math="\mathbb{R}^*" />（Proposition 7.8-1）への連続な全単射であり、Theorem 7.3-2 より同相写像である。</p>
                <p className="mt-2">同様に、平面 <InlineMath math="\mathbb{R}^2" /> の 1 点コンパクト化は球面 <InlineMath math="S^2" /> と同相になる（証明は同様である）。</p>
            </ContentBox>


            <p>
                1 点コンパクト化が良い性質をもつためには、局所コンパクト性が必要です。
            </p>
            <ContentBox type="remark" title="なぜ局所コンパクト性が必要か">
                <p>
                    1 点コンパクト化がハウスドルフ空間になるためには、元の空間が局所コンパクトであることが必要です。
                    局所コンパクトでない空間（例えば <InlineMath math="\mathbb{Q}" />）を 1 点コンパクト化しようとすると、無限遠点が既存の点ときれいに分離できず、非ハウスドルフな空間になってしまいます。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「局所コンパクト性と1点コンパクト化」を学びました。大切な点を次に整理します。続く §7.9 では「パラコンパクト性と1の分割」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§7.8 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>局所コンパクト</strong>：各点がコンパクトな近傍に囲まれている空間。</li>
                    <li><strong>1 点コンパクト化</strong>：無限遠点を一つ加えることで空間を閉じる手法。</li>
                    <li><InlineMath math="\mathbb{R} \to S^1" /> や <InlineMath math="\mathbb{R}^n \to S^n" /> など、開いたユークリッド空間を閉じた多様体に関連付ける強力な手段である。</li>
                    <li>1 点コンパクト化 <InlineMath math="X^*" /> は、コンパクト・ハウスドルフ空間である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
