import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function FundamentalTheoremOfAlgebraProof() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                代数学の基本定理「定数でない複素係数の多項式は、複素数の根をもつ」は、代数学の定理ですが、複素解析では、リウヴィルの定理などを用いて証明されます。この節では、円周の巻き数（§3.1）だけを使う、位相幾何学的な証明を与えます。アイデアは、半径 <InlineMath math="r" /> の円周の像として得られる閉曲線の、原点のまわりの巻き数を調べ、<InlineMath math="r" /> を動かしたときに巻き数が連続的に変化できないことを使うものです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原点まわりの巻き数</h2>

            <p className="leading-relaxed">
                §3.1 で、円周上の閉じた道の巻き数を定義しました。原点を通らない複素平面の閉じた道は、原点からの距離で割ることで、円周上の閉じた道に直せます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (原点のまわりの巻き数)">
                <p>閉じた道 <InlineMath math="f : I \to \mathbb{C} \setminus \{0\}" />（<InlineMath math="f(0) = f(1)" />）に対し、</p>
                <BlockMath math="n(f) = \deg \frac{f}{|f|}" />
                <p>を、<InlineMath math="f" /> の<b>原点のまわりの巻き数</b>という。ここで <InlineMath math="f/|f|" /> は <InlineMath math="S^1" /> の閉じた道である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (巻き数の計算)">
                <p><InlineMath math="r > 0" /> と <InlineMath math="k \in \mathbb{Z}" /> に対し、<InlineMath math="f(t) = r e^{2\pi i k t}" /> では <InlineMath math="f/|f| = e^{2\pi i k t}" /> であるから、<InlineMath math="n(f) = k" /> である。定数の閉じた道 <InlineMath math="f \equiv a \neq 0" /> では、<InlineMath math="f/|f|" /> が定数で、持ち上げも定数であるから <InlineMath math="n(f) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                巻き数は整数であるため、道を連続的に変形しても、原点を通らない限り変化しません。この不変性が、証明の核心です。
            </p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (巻き数のホモトピー不変性)">
                <p>連続写像 <InlineMath math="F : I \times I \to \mathbb{C} \setminus \{0\}" /> が、すべての <InlineMath math="s \in I" /> で <InlineMath math="F(0, s) = F(1, s)" /> を満たすとき、<InlineMath math="n(F(\cdot, s))" /> は <InlineMath math="s" /> によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = F/|F| : I \times I \to S^1" /> に Lemma 3.1-1 (1) を適用して、持ち上げ <InlineMath math="\tilde{G}" /> をとる。各 <InlineMath math="s" /> で、<InlineMath math="\tilde{G}(\cdot, s)" /> は <InlineMath math="G(\cdot, s)" /> の持ち上げであるから、<InlineMath math="n(F(\cdot, s)) = \tilde{G}(1, s) - \tilde{G}(0, s)" /> である。<InlineMath math="p(\tilde{G}(1, s)) = G(1, s) = G(0, s) = p(\tilde{G}(0, s))" /> より、この値は整数で、<InlineMath math="s" /> について連続である。連続な整数値関数は定数であるから、<InlineMath math="n(F(\cdot, s))" /> は <InlineMath math="s" /> によらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-2 (円周が原点を囲むかどうか)">
                <p><InlineMath math="f_a(t) = a + e^{2\pi i t}" />（<InlineMath math="a \in \mathbb{C}" />、<InlineMath math="|a| \ne 1" />）は、中心 <InlineMath math="a" />、半径 <InlineMath math="1" /> の円周を 1 周する道である。<InlineMath math="|a| < 1" /> のとき、<InlineMath math="F(t, s) = s\,a + e^{2\pi i t}" /> は <InlineMath math="|s\,a| < 1" /> により原点を通らず、<InlineMath math="F(\cdot, 0) = e^{2\pi i t}" />、<InlineMath math="F(\cdot, 1) = f_a" /> であるから、Lemma 3.2-1 により <InlineMath math="n(f_a) = 1" /> である。<InlineMath math="|a| > 1" /> のとき、<InlineMath math="F(t, s) = a + (1 - s)e^{2\pi i t}" /> は <InlineMath math="|F| \geqq |a| - 1 > 0" /> を満たし、<InlineMath math="F(\cdot, 1)" /> は定数 <InlineMath math="a" /> であるから、<InlineMath math="n(f_a) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次の補題は、2 つの閉曲線が互いに近ければ、巻き数が等しいことを述べます。「犬の散歩」の比喩で知られる補題で、証明は直線ホモトピーを使います。
            </p>

            <ContentBox type="lemma" title="Lemma 3.2-2 (近い閉曲線の巻き数)">
                <p><InlineMath math="f, g : I \to \mathbb{C} \setminus \{0\}" /> を閉じた道とする。すべての <InlineMath math="t \in I" /> に対して</p>
                <BlockMath math="|g(t) - f(t)| < |f(t)|" />
                <p>が成り立つならば、<InlineMath math="n(f) = n(g)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(t, s) = (1 - s)f(t) + s\,g(t)" /> とおく。<InlineMath math="|F(t, s)| \geqq |f(t)| - s|g(t) - f(t)| \geqq |f(t)| - |g(t) - f(t)| > 0" /> である（<InlineMath math="s \leqq 1" /> と仮定による）。したがって <InlineMath math="F" /> は原点を通らず、<InlineMath math="F(0, s) = F(1, s)" /> である。Lemma 3.2-1 により <InlineMath math="n(f) = n(F(\cdot, 0)) = n(F(\cdot, 1)) = n(g)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (摂動しても巻き数は変わらない)">
                <p><InlineMath math="f(t) = e^{4\pi i t}" />（<InlineMath math="n(f) = 2" />）と、<InlineMath math="g(t) = e^{4\pi i t} + 0.3\,e^{2\pi i t}" /> について、<InlineMath math="|g(t) - f(t)| = 0.3 < 1 = |f(t)|" /> であるから、Lemma 3.2-2 により <InlineMath math="n(g) = 2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<><InlineMath math="f(t)=e^{4\pi it}" /> と、摂動 <InlineMath math="g(t)=f(t)+0.3e^{2\pi it}" />。どちらも原点のまわりを 2 周する。</>}>
                <Fig3_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数学の基本定理の証明</h2>

            <p className="leading-relaxed">
                準備が整いました。多項式 <InlineMath math="p" /> が根をもたないと仮定して、半径 <InlineMath math="r" /> の円周の像の巻き数を、<InlineMath math="r = 0" /> と、十分大きな <InlineMath math="r" /> の 2 通りで計算し、矛盾を導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (代数学の基本定理)">
                <p><InlineMath math="n \geqq 1" /> 次の複素係数多項式 <InlineMath math="p(z)" /> は、<InlineMath math="\mathbb{C}" /> に少なくとも 1 つの根をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最高次の係数で割って、<InlineMath math="p(z) = z^n + a_{n-1}z^{n-1} + \cdots + a_0" /> としてよい。<InlineMath math="p" /> が根をもたないと仮定する。</p>
                <p className="mt-4"><InlineMath math="R = 1 + |a_{n-1}| + \cdots + |a_0|" /> とおき、<InlineMath math="F(t, s) = p\bigl(Rs\,e^{2\pi i t}\bigr)" /> を考える。仮定により <InlineMath math="F" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> に値をとる連続写像で、<InlineMath math="F(0, s) = F(1, s)" /> である。Lemma 3.2-1 により、<InlineMath math="n(F(\cdot, 0)) = n(F(\cdot, 1))" /> である。</p>
                <p className="mt-4"><InlineMath math="s = 0" /> のとき、<InlineMath math="F(\cdot, 0) \equiv a_0 \neq 0" /> は定数であるから、Example 3.2-1 により <InlineMath math="n(F(\cdot, 0)) = 0" /> である。</p>
                <p className="mt-4"><InlineMath math="s = 1" /> のとき、<InlineMath math="f = F(\cdot, 1)" />、<InlineMath math="g(t) = R^n e^{2\pi i n t}" />（<InlineMath math="z = Re^{2\pi i t}" /> のときの <InlineMath math="z^n" />）とおく。<InlineMath math="R \geqq 1" /> より、<InlineMath math="|z| = R" /> で</p>
                <BlockMath math="\begin{aligned} |f(t) - g(t)| &= \Bigl|\sum_{k=0}^{n-1} a_k z^k\Bigr| \\ &\leqq \sum_{k=0}^{n-1}|a_k|R^k \\ &\leqq (R - 1)R^{n-1} < R^n = |g(t)| \end{aligned}" />
                <p>である。Lemma 3.2-2 と Example 3.2-1 により、<InlineMath math="n(F(\cdot, 1)) = n(g) = n" /> である。</p>
                <p className="mt-4">したがって <InlineMath math="n = 0" /> となり、<InlineMath math="n \geqq 1" /> に矛盾する。よって <InlineMath math="p" /> は根をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 3.2-4 (<InlineMath math="z^2 + 1" /> の根の位置)</span>}>
                <p><InlineMath math="p(z) = z^2 + 1" /> について、<InlineMath math="r = 0" /> では <InlineMath math="p(0) = 1" /> で巻き数は <InlineMath math="0" /> である。<InlineMath math="r = 2" /> では、<InlineMath math="|p(2e^{2\pi i t}) - 4e^{4\pi i t}| = 1 < 4" /> であるから、Lemma 3.2-2 により巻き数は <InlineMath math="n(4e^{4\pi i t}) = 2" /> である。巻き数が <InlineMath math="0" /> から <InlineMath math="2" /> に変わるから、Lemma 3.2-1 により、ある <InlineMath math="r \in (0, 2)" /> で閉曲線 <InlineMath math="p(re^{2\pi i t})" /> は原点を通る。実際、<InlineMath math="r = 1" />、<InlineMath math="t = 1/4" /> で <InlineMath math="p(i) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="位相的証明の核心">
                <p>この証明の核心は、定数写像の巻き数が <InlineMath math="0" />、<InlineMath math="z^n" /> の巻き数が <InlineMath math="n" /> であり、両者は円周の基本群 <InlineMath math="\mathbb{Z}" /> の異なる元に対応して、連続変形で移り合えない、という点にあります。根をもたないと仮定すると、両者を結ぶ連続変形（<InlineMath math="r" /> を動かす変形）が存在してしまい、矛盾が生じます。この論法は、§3.3 のブラウワーの不動点定理（レトラクションの非存在）と、本質的に同じ構造をしています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「代数学の基本定理」の内容を、次にまとめます。続く §3.3 では「ブラウワーの不動点定理」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原点を通らない閉曲線の巻き数 <InlineMath math="n(f) = \deg(f/|f|)" /> は、整数である（Definition 3.2-1）。</li>
                    <li>巻き数は、原点を通らない連続変形で不変である（Lemma 3.2-1）。</li>
                    <li>2 つの閉曲線が、<InlineMath math="|g - f| < |f|" /> を満たすならば、巻き数は等しい（Lemma 3.2-2）。</li>
                    <li>代数学の基本定理は、<InlineMath math="r" /> を動かしたときの像の巻き数が、<InlineMath math="0" /> から <InlineMath math="n" /> に変われないことから従う（Theorem 3.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
