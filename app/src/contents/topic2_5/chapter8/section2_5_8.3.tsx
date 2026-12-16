import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1 } from '../figures/Figures';

export default function PathConnectedness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでに学んだ「開集合による分割」という連結性の定義は、非常に強力ですが、私たちの直感的な「繋がっている」という感覚とは少し乖離しているかもしれません。
                ここでは、より直感に近い「2点の間に連続な曲線が引ける」という性質を定式化します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧状連結の定義</h2>

            <p>
                空間内の任意の2点を、ちぎれることなく連続的に結べるかどうかを考えます。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 (弧状連結)">
                <p>
                    位相空間 <InlineMath math="X" /> が<strong>弧状連結 (Path-connected)</strong> であるとは、
                    任意の 2 点 <InlineMath math="x, y \in X" /> に対して、
                    <InlineMath math="x" /> と <InlineMath math="y" /> を結ぶ<strong>道 (Path)</strong> が存在することをいう。
                </p>
                <p className="mt-4 text-slate-600 dark:text-slate-400 italic">
                    ※ <strong>道</strong>とは、閉区間からの連続写像 <InlineMath math="\gamma: [0, 1] \to X" /> で <InlineMath math="\gamma(0) = x, \gamma(1) = y" /> を満たすもののこと。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (弧状連結な空間の例)">
                <p><InlineMath math="\mathbb{R}^n" /> は弧状連結である。<InlineMath math="x, y \in \mathbb{R}^n" /> について、<InlineMath math="\gamma(t) = (1 - t) x + t y" /> は <InlineMath math="x" /> と <InlineMath math="y" /> を結ぶ道である。同様に、<InlineMath math="\mathbb{R}^n" /> の凸集合（閉球や開球など）は弧状連結である。円周 <InlineMath math="S^1" /> も、<InlineMath math="f(t) = (\cos 2\pi t, \sin 2\pi t)" /> について、<InlineMath math="f(s)" /> と <InlineMath math="f(t)" /> を結ぶ道 <InlineMath math="u \mapsto f((1 - u)s + ut)" /> があるので弧状連結である。</p>
            </ContentBox>

            <p className="mt-4">
                私たちが日常的に目にする図形（平面や球体など）は、ほとんどの場合この弧状連結性を満たしています。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧状連結と連結の関係</h2>

            <p>
                「道で結べるなら、分割はできないだろう」という推論は正しいものです。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (弧状連結と連結の関係)">
                <p>
                    弧状連結な空間は必ず連結である。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="X" /> が弧状連結であるとし、非連結であると仮定して矛盾を導く。
                    <InlineMath math="X" /> の分割を <InlineMath math="(U, V)" /> とし、点を <InlineMath math="a \in U, b \in V" /> ととる。
                    <InlineMath math="X" /> は弧状連結なので、 <InlineMath math="a" /> と <InlineMath math="b" /> を結ぶ道 <InlineMath math="\gamma: [0, 1] \to X" /> が存在する。
                </p>
                <p className="mt-4">
                    像 <InlineMath math="\Gamma = \gamma([0, 1])" /> を考えると、これは連結集合 <InlineMath math="[0, 1]" /> の連続像であるから、§8.2 の定理よりそれ自身として連結である。
                    しかし、 <InlineMath math="\Gamma \subset U \cup V" /> であり、
                    <BlockMath math="\Gamma \cap U \neq \emptyset \quad ( \because a \in \Gamma \cap U), \quad \Gamma \cap V \neq \emptyset \quad (\because b \in \Gamma \cap V)" />
                    が成り立つことから、 <InlineMath math="\Gamma" /> は分割可能となり、連結集合であることに矛盾する。
                    したがって、 <InlineMath math="X" /> は連結である。
                    <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
                </p>
            </ContentBox>

            <p>
                弧状連結性も、連続写像によって保たれます。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (弧状連結性の保存)">
                <p><InlineMath math="f: X \to Y" /> を連続写像とする。<InlineMath math="X" /> が弧状連結ならば、<InlineMath math="f(X)" /> も弧状連結である。特に、弧状連結性は位相的不変量である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x), f(y)" /> を <InlineMath math="f(X)" /> の2点とする。<InlineMath math="X" /> の弧状連結性より、<InlineMath math="x" /> と <InlineMath math="y" /> を結ぶ道 <InlineMath math="\gamma" /> がある。このとき <InlineMath math="f \circ \gamma: [0, 1] \to f(X)" /> は連続（Proposition 3.3-1）であり、<InlineMath math="f(x)" /> と <InlineMath math="f(y)" /> を結ぶ道である。同相写像 <InlineMath math="f" /> についてこれを <InlineMath math="f" /> と <InlineMath math="f^{-1}" /> に適用すると、弧状連結性が保たれることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                弧状連結性を、平面から1点を除いた空間で確かめます。
            </p>
            <ContentBox type="example" title="Example 8.3-2 (平面から1点を除いた空間)">
                <p><InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> は弧状連結である。<InlineMath math="x, y \neq 0" /> を結ぶ線分が <InlineMath math="0" /> を通らなければ、それが道である。通るならば、<InlineMath math="x, y" /> は <InlineMath math="0" /> を通る同じ直線上にあるから、この直線上にない点 <InlineMath math="z" /> をとり、折れ線 <InlineMath math="x \to z \to y" />（<InlineMath math="0" /> を通らない）を道とする。したがって Theorem 8.3-1 より <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> は連結である。一方 <InlineMath math="\mathbb{R} \setminus \{p\}" /> は連結でない。これより、<InlineMath math="\mathbb{R}" /> と <InlineMath math="\mathbb{R}^2" /> は同相でないことがわかる（Example 8.2-3 と同様の議論）。</p>
            </ContentBox>

            <p>
                <InlineMath math="\mathbb{R}^n" /> の開集合については、連結性と弧状連結性が一致します。
            </p>

            <ContentBox type="proposition" title="Proposition 8.3-2 (開集合における連結性と弧状連結性)">
                <p><InlineMath math="\mathbb{R}^n" /> の連結な開集合 <InlineMath math="U" /> は弧状連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 \in U" /> を固定し、<InlineMath math="P = \{ x \in U \mid U \text{ 内で } x_0 \text{ と } x \text{ を結ぶ道が存在する} \}" /> とおく。<InlineMath math="P \ni x_0" /> である。<InlineMath math="x \in P" /> ならば、<InlineMath math="x" /> を中心とする開球 <InlineMath math="B \subset U" /> があり、<InlineMath math="B" /> の各点は <InlineMath math="x" /> と線分で結ばれ、道をつなぐことで <InlineMath math="x_0" /> と結ばれるから <InlineMath math="B \subset P" /> であり、<InlineMath math="P" /> は開集合である。<InlineMath math="x \in U \setminus P" /> ならば、同様の開球 <InlineMath math="B \subset U" /> をとると、<InlineMath math="B \cap P = \emptyset" />（<InlineMath math="B" /> の点が <InlineMath math="P" /> に属するなら <InlineMath math="x" /> もそれと線分で結ばれて <InlineMath math="P" /> に属してしまう）であるから、<InlineMath math="U \setminus P" /> も開集合である。<InlineMath math="U" /> は連結であるから、Proposition 8.1-1 (2) より <InlineMath math="P = U" /> であり、<InlineMath math="U" /> は弧状連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                開集合の連結成分について、具体的に考えます。
            </p>
            <ContentBox type="example" title="Example 8.3-3 (開集合の連結成分)">
                <p>開集合 <InlineMath math="U = (0, 1) \cup (2, 3) \subset \mathbb{R}" /> は、連結でない。<InlineMath math="(0, 1)" /> と <InlineMath math="(2, 3)" /> はそれぞれ連結な開集合であるから、Proposition 8.3-2 より弧状連結である。連結でない <InlineMath math="U" /> の中の点 <InlineMath math="0.5" /> と <InlineMath math="2.5" /> は、<InlineMath math="U" /> 内の道で結べない。</p>
            </ContentBox>

            <p className="mt-4">
                しかし、驚くべきことにこの逆は一般には成り立ちません。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連結だが弧状連結でない反例</h2>

            <p>
                位相幾何学において有名なこの反例は、連結性と弧状連結性の微妙な違いを浮き彫りにします。
            </p>

            <ContentBox type="example" title="Example 8.3-4 (位相幾何学者の正弦曲線)">
                <p>次の集合 <InlineMath math="S \subset \mathbb{R}^2" /> を位相幾何学者の正弦曲線（topologist's sine curve）という。</p>
                <BlockMath math="\begin{aligned} S = {}&\{ (x, \sin(1/x)) \mid 0 < x \leq 1 \} \\ &\cup \{ (0, y) \mid -1 \leq y \leq 1 \} \end{aligned}" />
                <p className="mt-2"><InlineMath math="S" /> は連結であるが、弧状連結でない。</p>
                <p className="mt-2">連結性：<InlineMath math="A = \{ (x, \sin(1/x)) \mid 0 < x \leq 1 \}" /> は連続関数 <InlineMath math="x \mapsto (x, \sin(1/x))" /> による <InlineMath math="(0, 1]" /> の像であり、<InlineMath math="(0, 1]" /> が連結であるから（Theorem 8.1-1）連結である（Theorem 8.2-1）。<InlineMath math="|y| \leq 1" /> をみたす <InlineMath math="y" /> について、<InlineMath math="x_n = 1/(\arcsin y + 2\pi n)" /> とおくと、<InlineMath math="x_n \to 0" />、<InlineMath math="\sin(1/x_n) = y" /> であるから、<InlineMath math="(0, y) \in \overline{A}" /> である。したがって <InlineMath math="A \subset S \subset \overline{A}" /> であり、Proposition 8.1-2 (2) より <InlineMath math="S" /> は連結である。</p>
                <p className="mt-2">非弧状連結性：<InlineMath math="(0, 0)" /> と <InlineMath math="(1, \sin 1)" /> を結ぶ道 <InlineMath math="\gamma = (\gamma_1, \gamma_2): [0, 1] \to S" /> があったとする。<InlineMath math="B = \{ (0, y) \}" /> は <InlineMath math="S" /> の閉集合であるから、<InlineMath math="T = \{ t \mid \gamma(t) \in B \}" /> は閉集合であり、<InlineMath math="t_0 = \max T" /> が存在して <InlineMath math="t_0 < 1" /> である。<InlineMath math="t_0 < t \leq 1" /> では <InlineMath math="\gamma_1(t) > 0" /> であり、<InlineMath math="\gamma_2(t) = \sin(1/\gamma_1(t))" /> である。<InlineMath math="\gamma_1(t_0) = 0" /> であり、<InlineMath math="\gamma_1" /> は連続であるから、任意の <InlineMath math="\delta > 0" /> について <InlineMath math="\gamma_1((t_0, t_0 + \delta))" /> は <InlineMath math="0" /> に十分近い正の値をすべてとる（中間値の定理）。したがって、<InlineMath math="t_0 < s, s' < t_0 + \delta" /> で <InlineMath math="\gamma_2(s) = 1" />、<InlineMath math="\gamma_2(s') = -1" /> となるものがある。ところが <InlineMath math="\gamma_2(t_0) \in [-1, 1]" /> であり、<InlineMath math="\gamma_2" /> は <InlineMath math="t_0" /> で連続であるから、<InlineMath math="\delta" /> を十分小さくとれば <InlineMath math="|\gamma_2(t) - \gamma_2(t_0)| < 1" /> が <InlineMath math="|t - t_0| < \delta" /> で成り立ち、<InlineMath math="|\gamma_2(s) - \gamma_2(s')| < 2" /> となって矛盾する。よって <InlineMath math="S" /> は弧状連結でない。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<>位相幾何学者の正弦曲線。<InlineMath math="y=\sin(1/x)" /> のグラフと縦線分を合わせた集合は、連結であるが弧状連結でない。</>}>
                <Fig8_3_1 />
            </Figure>


            <p>
                連結でも弧状連結でない空間が存在するのは、局所的な振る舞いが悪いからです。
            </p>
            <ContentBox type="remark" title="局所的な「素直さ」">
                <p><InlineMath math="\mathbb{R}^n" /> の開集合のような「素直な」空間では、連結性と弧状連結性は一致します（Proposition 8.3-2）。しかし、位相幾何学者の正弦曲線のように、「限りなく近いが道では繋がらない」という極限的な状況を含む集合では、両者の違いが顕著になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「弧状連結と連結の関係」を学びました。大切な点を次に整理します。続く §8.4 では「連結成分と局所連結性」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>弧状連結</strong>：任意の2点を連続な道（曲線）で結べる性質。</li>
                    <li><strong>包含関係</strong>：弧状連結 <InlineMath math="\implies" /> 連結 だが、逆は必ずしも真ではない。</li>
                    <li><strong>反例</strong>：位相幾何学者の正弦曲線は、連結だが弧状連結ではない代表例である。</li>
                    <li>弧状連結性は連続写像で保たれ、<InlineMath math="\mathbb{R}^n" /> の開集合では連結性と弧状連結性が一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
