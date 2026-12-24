import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LaxMilgramPDE() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、楕円型方程式を、ヒルベルト空間 <InlineMath math="H_0^1(\Omega)" /> 上の方程式 <InlineMath math="B[u, v] = (f, v)" />（すべての <InlineMath math="v" />）として定式化しました。このような方程式の解の存在と一意性は、関数解析のラックス＝ミルグラムの定理が、双線形形式の有界性と強圧性だけから保証します。この節では、その定理を、楕円型方程式に適用します。第 1 章のポアンカレ＝フリードリクスの不等式（§1.7）が、強圧性を与えます。</p>

            <p className="leading-relaxed">この節でも、<InlineMath math="\Omega \subset \mathbb{R}^n" /> は有界な開集合、<InlineMath math="B" /> は §2.1 の双線形形式で、<InlineMath math="a_{ij}, b_i, c \in L^\infty(\Omega)" />、一様楕円性 <InlineMath math="\displaystyle \sum a_{ij}\xi_i\xi_j \ge \theta|\xi|^2" /> を仮定します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱解の存在と一意性</h2>

            <ContentBox type="theorem" title="Theorem 2.2-1 (弱解の存在と一意性)">
                <p><InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> とする。このとき、任意の <InlineMath math="f \in L^2(\Omega)" /> に対し、<InlineMath math="Lu = f" />（<InlineMath math="u|_{\partial\Omega} = 0" />）の弱解 <InlineMath math="u \in H_0^1(\Omega)" /> が、ただ 1 つ存在し、次が成り立つ。</p>
                <BlockMath math="\|u\|_{H^1(\Omega)} \le C\|f\|_{L^2(\Omega)}" />
            </ContentBox>

            <p className="leading-relaxed">証明の方針です。双線形形式 <InlineMath math="B" /> が、<InlineMath math="H_0^1" /> 上で有界かつ強圧的であることは、Proposition 1.7-1 から従います。あとは、右辺 <InlineMath math="(f, v)" /> が有界な線形汎関数であることを確かめて、ラックス＝ミルグラムの定理を使うだけです。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = H_0^1(\Omega)" /> は実ヒルベルト空間である（Theorem 1.2-1）。Proposition 1.7-1 により、<InlineMath math="B" /> は <InlineMath math="H" /> 上で有界かつ強圧的である。線形汎関数 <InlineMath math="F(v) = (f, v)_{L^2}" /> は、<InlineMath math="|F(v)| \le \|f\|_2\|v\|_2 \le \|f\|_2\|v\|_{H^1}" /> により有界である。ラックス＝ミルグラムの定理（4-1 関数解析 の Theorem 7.5-2）により、<InlineMath math="B[u, v] = F(v)" />（すべての <InlineMath math="v" />）をみたす <InlineMath math="u \in H" /> がただ 1 つ存在し、<InlineMath math="\|u\|_{H^1} \le \dfrac{1}{\beta}\|F\|" />（<InlineMath math="\beta" /> は強圧性の定数）である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、評価の中の定数を確かめます。</p>

            <ContentBox type="example" title="Example 2.2-1 (評価の確認)">
                <p>Example 2.1-1 の問題 <InlineMath math="-u'' = 1" />（<InlineMath math="(0, 1)" />）では、解 <InlineMath math="u = x(1 - x)/2" /> に対し、<InlineMath math="\displaystyle \|u'\|_2^2 = \displaystyle \int_0^1\Bigl(\frac{1}{2} - x\Bigr)^2dx = \frac{1}{12}" /> である。一方、弱形式で <InlineMath math="v = u" /> とし、ポアンカレの不等式 <InlineMath math="\|u\|_2 \le \|u'\|_2/\pi" />（Example 1.7-1）を使うと、<InlineMath math="\|u'\|_2^2 = (f, u) \le \|f\|_2\|u\|_2 \le \|f\|_2\|u'\|_2/\pi" /> なので、<InlineMath math="\|u'\|_2 \le \|f\|_2/\pi = 1/\pi \approx 0.318" /> である。実際の値は <InlineMath math="1/\sqrt{12} \approx 0.289" /> で、評価と矛盾せず、近い値である。</p>
            </ContentBox>

            <p className="leading-relaxed">対称な場合、弱解は、エネルギーの最小元として特徴づけられます。これは、変分法の直接法（第 5 章）の、最も簡単な場合です。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (ディリクレの原理)">
                <p><InlineMath math="a_{ij} = a_{ji}" />、<InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> とし、<InlineMath math="f \in L^2(\Omega)" /> とする。<InlineMath math="u \in H_0^1(\Omega)" /> について、次の 2 条件は同値である。</p>
                <p>(1) <InlineMath math="u" /> は、<InlineMath math="Lu = f" /> の弱解である。</p>
                <p>(2) <InlineMath math="u" /> は、エネルギー <InlineMath math="J[v] = \dfrac{1}{2}B[v, v] - (f, v)" /> の、<InlineMath math="H_0^1(\Omega)" /> における最小元である。</p>
            </ContentBox>

            <p className="leading-relaxed">証明のかぎは、エネルギー <InlineMath math="J[u + w]" /> を、<InlineMath math="w" /> について展開することです。対称性により、展開式の 1 次の項が、弱形式の左辺と右辺の差になり、2 次の項は、強圧性により 0 以上になります。</p>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> と <InlineMath math="w \in H_0^1" /> について、<InlineMath math="B" /> の対称性により、次の展開が成り立つ。</p>
                <BlockMath math="J[u + w] = J[u] + \bigl(B[u, w] - (f, w)\bigr) + \frac{1}{2}B[w, w]" />
                <p>(1) ならば、<InlineMath math="B[u, w] = (f, w)" /> なので、<InlineMath math="J[u + w] = J[u] + \dfrac{1}{2}B[w, w] \ge J[u]" /> で、(2) を得る。(2) ならば、<InlineMath math="t \mapsto J[u + tw]" /> は <InlineMath math="t = 0" /> で最小で、その微分 <InlineMath math="B[u, w] - (f, w)" /> が <InlineMath math="0" /> なので、(1) を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、最小値を計算します。</p>

            <ContentBox type="example" title="Example 2.2-2 (最小値の計算)">
                <p><InlineMath math="\Omega = (0, 1)" />、<InlineMath math="L = -d^2/dx^2" />、<InlineMath math="f = 1" /> のとき、弱解 <InlineMath math="u = x(1 - x)/2" /> が、<InlineMath math="\displaystyle J[v] = \displaystyle \int_0^1\Bigl(\frac{1}{2}v'^2 - v\Bigr)dx" /> の最小元である。最小値は、<InlineMath math="\displaystyle J[u] = \dfrac{1}{2}\cdot\dfrac{1}{12} - \displaystyle \int_0^1\frac{x(1 - x)}{2}dx = \dfrac{1}{24} - \dfrac{1}{12} = -\dfrac{1}{24}" /> である。たとえば、<InlineMath math="v = x(1 - x)" /> では、<InlineMath math="J[v] = \dfrac{1}{2}\cdot\dfrac{1}{3} - \dfrac{1}{6} = 0 > -\dfrac{1}{24}" /> で、最小元より大きい。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般の係数への拡張：ガルディングの不等式とフレドホルムの交代定理</h2>

            <p className="leading-relaxed">1 階の項 <InlineMath math="b_i\partial_iu" /> や、符号の定まらない <InlineMath math="c" /> を含むと、<InlineMath math="B" /> は強圧的とは限りません。しかし、低階の項は、<InlineMath math="L^2" /> ノルムの形で押さえられ、<InlineMath math="\gamma\|u\|_2^2" /> を加えれば強圧的になります。</p>

            <ContentBox type="theorem" title="Theorem 2.2-3 (ガルディングの不等式)">
                <p><InlineMath math="a_{ij}, b_i, c \in L^\infty" /> に対し、<InlineMath math="\beta > 0" /> と <InlineMath math="\gamma \ge 0" /> があって、すべての <InlineMath math="u \in H_0^1(\Omega)" /> について、次が成り立つ。</p>
                <BlockMath math="B[u, u] \ge \beta\|u\|_{H^1}^2 - \gamma\|u\|_{L^2}^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \|b\|_\infty = \max_i\|b_i\|_\infty" /> として、<InlineMath math="\displaystyle \Bigl|\int\sum b_i\partial_iu\,u\Bigr| \le \sqrt{n}\|b\|_\infty\|\nabla u\|_2\|u\|_2 \le \dfrac{\theta}{2}\|\nabla u\|_2^2 + \dfrac{n\|b\|_\infty^2}{2\theta}\|u\|_2^2" /> とする（ヤングの不等式）。したがって、次を得る。</p>
                <BlockMath math="\begin{aligned}B[u, u] &\ge \theta\|\nabla u\|_2^2 - \frac{\theta}{2}\|\nabla u\|_2^2 \\ &\quad - \Bigl(\frac{n\|b\|_\infty^2}{2\theta} + \|c\|_\infty\Bigr)\|u\|_2^2\end{aligned}" />
                <p><InlineMath math="\|\nabla u\|_2^2 = \|u\|_{H^1}^2 - \|u\|_2^2" /> を代入して、<InlineMath math="\beta = \theta/2" />、<InlineMath math="\gamma = \dfrac{\theta}{2} + \dfrac{n\|b\|_\infty^2}{2\theta} + \|c\|_\infty" /> とおけば、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ガルディングの不等式から、一般の係数の問題について、「存在か、さもなくば固有解か」という、フレドホルムの交代定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-4 (フレドホルムの交代定理)">
                <p><InlineMath math="a_{ij}, b_i, c \in L^\infty" /> とする。次のどちらか一方だけが成り立つ。</p>
                <p>(1) 任意の <InlineMath math="f \in L^2(\Omega)" /> に対し、<InlineMath math="Lu = f" />（<InlineMath math="u|_{\partial\Omega} = 0" />）の弱解 <InlineMath math="u \in H_0^1(\Omega)" /> が、ただ 1 つ存在する。</p>
                <p>(2) 斉次問題 <InlineMath math="Lu = 0" /> が、<InlineMath math="u \ne 0" /> の弱解をもち、そのような弱解全体は有限次元の空間をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\gamma" /> を Theorem 2.2-3 の定数とし、<InlineMath math="B_\gamma[u, v] = B[u, v] + \gamma(u, v)" /> とおく。<InlineMath math="B_\gamma" /> は有界で強圧的なので、ラックス＝ミルグラムの定理により、任意の <InlineMath math="g \in L^2" /> に対し、<InlineMath math="B_\gamma[u, v] = (g, v)" /> の解 <InlineMath math="u = S g \in H_0^1" /> がただ 1 つ存在し、<InlineMath math="S: L^2 \to H_0^1" /> は有界である。包含写像 <InlineMath math="\iota: H_0^1 \to L^2" /> はコンパクト（Theorem 1.5-1）なので、<InlineMath math="K = \iota \circ S: L^2 \to L^2" /> はコンパクト作用素である。</p>
                <p><InlineMath math="u \in H_0^1" /> について、<InlineMath math="B[u, v] = (f, v)" /> は、<InlineMath math="B_\gamma[u, v] = (f + \gamma u, v)" />、すなわち <InlineMath math="u = S(f + \gamma u)" /> と同値で、これは <InlineMath math="(I - \gamma K)u = Kf" /> である。コンパクト作用素 <InlineMath math="K" /> についてのフレドホルムの交代定理（4-1 関数解析 の Theorem 9.5-3）により、<InlineMath math="I - \gamma K" /> は、全単射であるか、または核が有限次元で、<InlineMath math="\ker \ne \{0\}" /> である。前者が (1) で、後者が (2) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、ラックス＝ミルグラムの定理の考え方が、数値計算にもつながることを述べます。</p>

            <ContentBox type="remark" title="ラックス＝ミルグラムの定理の役割">
                <p>ラックス＝ミルグラムの定理は、解の存在を、方程式を直接解くことなく、空間の完備性と形式の強圧性だけから導きます。この考え方は、有限要素法の収束解析にもそのまま使われます。近似空間 <InlineMath math="V_h \subset H_0^1" /> 上で、同じ形式の問題を解くと、解の誤差が、<InlineMath math="V_h" /> の中の最良近似の誤差で押さえられる（セアの補題）ことが、強圧性から従います。</p>
                <p>Theorem 2.2-4 の選択肢 (2) が起きるのは、<InlineMath math="L" /> が、固有値問題の固有値に対応する場合です。次の節では、弱解のなめらかさを調べ、その後、固有値問題の構造を調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節で、楕円型方程式の弱解の存在と一意性を、ラックス＝ミルグラムの定理から示しました。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="b_i = 0" />、<InlineMath math="c \ge 0" /> のとき、<InlineMath math="f \in L^2" /> に対し、弱解がただ 1 つ存在し、<InlineMath math="\|u\|_{H^1} \le C\|f\|_2" /> である（Theorem 2.2-1）。</li>
                    <li>対称な場合、弱解は、エネルギー <InlineMath math="J[v] = \frac{1}{2}B[v, v] - (f, v)" /> の最小元である（Theorem 2.2-2）。</li>
                    <li>一般の係数では、ガルディングの不等式 <InlineMath math="B[u, u] \ge \beta\|u\|_{H^1}^2 - \gamma\|u\|_2^2" /> が成り立ち（Theorem 2.2-3）、弱解の存在と一意性は、斉次問題が自明解のみをもつことと同値である（フレドホルムの交代定理、Theorem 2.2-4）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
