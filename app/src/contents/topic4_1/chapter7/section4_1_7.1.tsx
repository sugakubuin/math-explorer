import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1, Fig7_1_2 } from '../figures/Figures';

export default function ProjectionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面で、点から直線に下ろした垂線の足は、直線上で最も近い点です。ヒルベルト空間では、閉凸集合に対して最も近い点が常にただ1つ存在します。これがヒルベルト空間の理論の出発点となる射影定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸集合への最近傍点</h2>
            <p className="leading-relaxed">有限次元では有界閉集合のコンパクト性が使えましたが、無限次元では使えません。代わりに、平行四辺形法則と凸性を使います。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (凸集合と距離)">
                <p>部分集合 <InlineMath math="C" /> が<b>凸（convex）</b>であるとは、<InlineMath math="x, y \in C" /> と <InlineMath math="0 \le t \le 1" /> に対して <InlineMath math="(1-t)x + ty \in C" /> となることをいう。点 <InlineMath math="x" /> から <InlineMath math="C" /> への距離を次で定める。</p>
                <BlockMath math="d(x, C) = \inf_{y \in C} \|x - y\|" />
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (凸集合の例)">
                <p>閉部分空間、閉球、<InlineMath math="L^2(\mu)" /> の非負関数全体 <InlineMath math="\{f \mid f \ge 0 \ \text{a.e.}\}" /> は閉凸集合である。単位球面は凸でない。</p>
            </ContentBox>
            <p className="leading-relaxed">最も近い点が存在し、しかも1つしかないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (射影定理（閉凸集合）)">
                <p><InlineMath math="C" /> をヒルベルト空間 <InlineMath math="H" /> の空でない閉凸集合とする。任意の <InlineMath math="x \in H" /> に対し</p>
                <BlockMath math="\|x - y_0\| = d(x, C)" />
                <p>を満たす <InlineMath math="y_0 \in C" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = d(x,C)" /> とし、<InlineMath math="\|x - y_n\| \to d" /> となる <InlineMath math="y_n \in C" /> をとる。平行四辺形法則を <InlineMath math="x - y_n" /> と <InlineMath math="x - y_m" /> に適用すると</p>
                <BlockMath math="\begin{aligned} \|y_n - y_m\|^2 &= 2\|x - y_n\|^2 + 2\|x - y_m\|^2 \\ &\quad - 4\Bigl\|x - \frac{y_n + y_m}{2}\Bigr\|^2 \end{aligned}" />
                <p>を得る。凸性より中点は <InlineMath math="C" /> に属するので、最後の項のノルムは <InlineMath math="d" /> 以上である。よって右辺の上極限は <InlineMath math="4d^2 - 4d^2 = 0" /> 以下で、<InlineMath math="(y_n)" /> はコーシー列である。完備性と閉性より <InlineMath math="y_n \to y_0 \in C" /> となり、<InlineMath math="\|x - y_0\| = d" /> である。一意性は、2つの最近傍点を <InlineMath math="y_n" />、<InlineMath math="y_m" /> として同じ等式を使えば、距離が <InlineMath math="0" /> になることからわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<>閉凸集合への射影と変分不等式。一般の場合を示した。</>}>
                <Fig7_1_1 />
            </Figure>
            <p className="leading-relaxed">この点 <InlineMath math="y_0" /> を <InlineMath math="P_C x" /> と書き、<InlineMath math="x" /> の <InlineMath math="C" /> への<b>射影（projection）</b>といいます。射影は、内積の不等式で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (射影の変分不等式)">
                <p><InlineMath math="C" /> を空でない閉凸集合とし、<InlineMath math="y_0 \in C" /> とする。<InlineMath math="y_0 = P_C x" /> であることは、次が成り立つことと同値である。</p>
                <BlockMath math="\mathrm{Re}\,\langle x - y_0, y - y_0 \rangle \le 0 \quad (y \in C)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in C" /> と <InlineMath math="0 < t \le 1" /> に対し、<InlineMath math="y_t = y_0 + t(y - y_0) \in C" /> で</p>
                <BlockMath math="\begin{aligned} \|x - y_t\|^2 &= \|x - y_0\|^2 \\ &\quad - 2t\,\mathrm{Re}\,\langle x - y_0, y - y_0\rangle \\ &\quad + t^2\|y - y_0\|^2 \end{aligned}" />
                <p>である。<InlineMath math="y_0 = P_C x" /> ならば左辺は <InlineMath math="\|x - y_0\|^2" /> 以上なので、<InlineMath math="t" /> で割って <InlineMath math="t \to 0" /> とすると不等式を得る。逆に不等式が成り立てば、<InlineMath math="t = 1" /> として <InlineMath math="\|x - y\|^2 \ge \|x - y_0\|^2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不等式は、<InlineMath math="x - y_0" /> と、<InlineMath math="y_0" /> から <InlineMath math="C" /> 内へ向かうベクトルが鈍角をなすことを表します。ここから、射影は2点の距離を広げないことがわかります。</p>

            <ContentBox type="corollary" title="Corollary 7.1-1 (射影の非拡大性)">
                <p>任意の <InlineMath math="x, z \in H" /> に対して、次が成り立つ。</p>
                <BlockMath math="\|P_C x - P_C z\| \le \|x - z\|" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a = P_C x" />、<InlineMath math="b = P_C z" /> とする。Theorem 7.1-2 より <InlineMath math="\mathrm{Re}\,\langle x - a, b - a\rangle \le 0" />、<InlineMath math="\mathrm{Re}\,\langle z - b, a - b\rangle \le 0" /> である。2式を加えると</p>
                <BlockMath math="\|a - b\|^2 \le \mathrm{Re}\,\langle x - z, a - b\rangle" />
                <p>となり、右辺はコーシー＝シュワルツの不等式で <InlineMath math="\|x - z\|\,\|a-b\|" /> 以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な集合への射影は、しばしば簡単な式で表せます。</p>

            <ContentBox type="example" title="Example 7.1-2 (閉単位球と非負錐への射影)">
                <p>閉単位球への射影は、<InlineMath math="\|x\| \le 1" /> なら <InlineMath math="x" />、<InlineMath math="\|x\| > 1" /> なら <InlineMath math="x/\|x\|" /> である。実 <InlineMath math="L^2(\mu)" /> の非負関数の集合への射影は、正の部分 <InlineMath math="f^+ = \max(f, 0)" /> である。実際、<InlineMath math="g \ge 0" /> に対し <InlineMath math="\int (f - f^+)(g - f^+) = -\int f^- g \le 0" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 7.1-2" caption={<>閉単位球への射影。</>}>
                <Fig7_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定の必要性</h2>
            <p className="leading-relaxed">完備性や閉性、そして内積の構造は外せません。射影定理の証明では、距離を最小にする点の列がコーシー列であることを、<InlineMath math="C" /> の凸性（中点が <InlineMath math="C" /> に入ること）と平行四辺形法則で示し、その極限が <InlineMath math="C" /> に入ることを完備性と閉性で保証しました。どの仮定が欠けても、結論は成り立たなくなります。</p>

            <ContentBox type="example" title="Example 7.1-3 (最近傍点がない・一意でない例)">
                <p>開単位球には、球外の点の最近傍点がない（閉性が必要）。<InlineMath math="\mathbb{R}^2" /> を <InlineMath math="\|\cdot\|_\infty" /> で考えると、点 <InlineMath math="(1,0)" /> から <InlineMath math="y" /> 軸への最近傍点は線分上に無数にある（内積の構造が必要）。また <InlineMath math="C[0,1]" /> で <InlineMath math="\displaystyle \psi(f) = \int_0^{1/2} f - \int_{1/2}^1 f" /> とすると、<InlineMath math="M = \{f \mid \psi(f) = 1\}" /> は閉凸集合である。<InlineMath math="|\psi(f)| \le \|f\|_\infty" /> より <InlineMath math="M" /> の元のノルムは <InlineMath math="1" /> 以上で、下限は <InlineMath math="1" /> である。しかしノルム <InlineMath math="1" /> の元が <InlineMath math="M" /> に属するには <InlineMath math="[0,1/2]" /> で <InlineMath math="1" />、<InlineMath math="[1/2,1]" /> で <InlineMath math="-1" /> でなければならないので、<InlineMath math="0" /> の最近傍点はない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一般のバナッハ空間では">
                <p>最近傍点の存在は、反射的なバナッハ空間でも成り立ちます。閉凸集合は弱閉であり（Theorem 5.3-2）、有界列から弱収束部分列がとれるからです。一意性には、ノルムの狭義の凸性が必要です。ヒルベルト空間では、平行四辺形法則がこの両方を一度に与えます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ヒルベルト空間の空でない閉凸集合には、最近傍点がただ1つある（Theorem 7.1-1）。</li>
                    <li>射影は変分不等式 <InlineMath math="\mathrm{Re}\,\langle x - y_0, y - y_0\rangle \le 0" /> で特徴づけられる（Theorem 7.1-2）。</li>
                    <li>射影は非拡大写像である（Corollary 7.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
