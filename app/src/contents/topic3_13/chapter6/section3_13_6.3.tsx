import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionGeneralLiftingCriterion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §6.2 では、道とホモトピーの持ち上げを扱いました。この節では、一般の空間 <InlineMath math="Y" /> からの連続写像 <InlineMath math="f : Y \to X" /> が、被覆空間 <InlineMath math="E" /> に持ち上がるための必要十分条件を、基本群の言葉で与えます。この判定条件は、被覆空間の理論の中心的な道具で、次の第 7 章で、被覆空間の分類を行う際にも本質的に用います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">持ち上げの判定条件</h2>

            <p className="leading-relaxed">
                空間 <InlineMath math="Y" /> に、局所的な性質を要求します。多様体、CW 複体、開集合などは、この性質をもちます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (局所弧状連結)">
                <p>位相空間 <InlineMath math="Y" /> が<b>局所弧状連結（locally path-connected）</b>であるとは、各点 <InlineMath math="y \in Y" /> と、<InlineMath math="y" /> の任意の開近傍 <InlineMath math="W" /> に対し、<InlineMath math="y \in W' \subset W" /> を満たす弧状連結な開集合 <InlineMath math="W'" /> が存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (局所弧状連結な空間)">
                <p><InlineMath math="\mathbb{R}^n" />（開球が弧状連結）、<InlineMath math="S^n" />、その開集合は、局所弧状連結である。一方、<InlineMath math="\{0\} \times [-1, 1] \cup \{(x, \sin(1/x)) : 0 < x \leqq 1\}" />（位相幾何学者の正弦曲線）は、点 <InlineMath math="(0, 0)" /> の小さな近傍が、弧状連結な開集合を含まないので、局所弧状連結でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                判定条件は、基本群の像の包含関係で述べられます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (持ち上げ定理)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="Y" /> を弧状連結かつ局所弧状連結な空間、<InlineMath math="f : Y \to X" /> を連続写像とし、<InlineMath math="f(y_0) = p(e_0)" /> とする。このとき、<InlineMath math="\tilde{f}(y_0) = e_0" /> を満たす <InlineMath math="f" /> の持ち上げ <InlineMath math="\tilde{f} : Y \to E" /> が存在するための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="f_*\pi_1(Y, y_0) \subset p_*\pi_1(E, e_0)" />
                <p>このとき、持ち上げはただ 1 つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>必要性。</b> <InlineMath math="f = p \circ \tilde{f}" /> ならば、<InlineMath math="f_* = p_* \circ \tilde{f}_*" /> であるから、<InlineMath math="f_*\pi_1(Y, y_0) = p_*(\tilde{f}_*\pi_1(Y, y_0)) \subset p_*\pi_1(E, e_0)" /> である。</p>
                <p className="mt-4"><b>十分性。</b> 持ち上げを構成する。<InlineMath math="y \in Y" /> に対し、<InlineMath math="y_0" /> から <InlineMath math="y" /> への道 <InlineMath math="\alpha" /> をとり、<InlineMath math="f \circ \alpha" /> の <InlineMath math="e_0" /> を始点とする持ち上げ（Theorem 6.2-1）の終点を、<InlineMath math="\tilde{f}(y)" /> と定義する。</p>
                <p className="mt-4"><InlineMath math="\alpha" /> の選び方によらないことを示す。<InlineMath math="\beta" /> を、<InlineMath math="y_0" /> から <InlineMath math="y" /> への別の道とする。<InlineMath math="\alpha * \bar{\beta}" /> は <InlineMath math="y_0" /> のループで、その像 <InlineMath math="(f \circ \alpha) * (f \circ \bar{\beta})" /> の類は <InlineMath math="f_*\pi_1(Y, y_0) \subset p_*\pi_1(E, e_0)" /> に属する。したがって、<InlineMath math="e_0" /> のループ <InlineMath math="\lambda" /> で、<InlineMath math="(f \circ \alpha) * (f \circ \bar{\beta}) \simeq_p p \circ \lambda" /> となるものがある。両辺に右から <InlineMath math="f \circ \beta" /> を掛けて、</p>
                <BlockMath math="f \circ \alpha \simeq_p (p \circ \lambda) * (f \circ \beta)" />
                <p>を得る。右辺の <InlineMath math="e_0" /> を始点とする持ち上げは、<InlineMath math="\lambda" /> に、<InlineMath math="f \circ \beta" /> の <InlineMath math="e_0" /> を始点とする持ち上げを続けたもの（<InlineMath math="\lambda" /> の終点は <InlineMath math="e_0" />）で、その終点は <InlineMath math="f \circ \beta" /> の持ち上げの終点である。Corollary 6.2-1 により、左辺の持ち上げの終点も同じである。したがって <InlineMath math="\tilde{f}(y)" /> は、道の選び方によらない。<InlineMath math="p(\tilde{f}(y)) = f(y)" /> と <InlineMath math="\tilde{f}(y_0) = e_0" /> は、定義から明らかである。</p>
                <p className="mt-4">連続性を示す。<InlineMath math="y \in Y" /> とし、<InlineMath math="f(y)" /> の均等に被覆される開近傍 <InlineMath math="U" /> と、<InlineMath math="\tilde{f}(y)" /> を含む <InlineMath math="U" /> 上の葉 <InlineMath math="V" /> をとる。<InlineMath math="Y" /> は局所弧状連結であるから、<InlineMath math="f^{-1}(U)" /> に含まれる <InlineMath math="y" /> の弧状連結な開近傍 <InlineMath math="W" /> がある。<InlineMath math="y' \in W" /> に対し、<InlineMath math="y" /> から <InlineMath math="y'" /> への <InlineMath math="W" /> 内の道 <InlineMath math="\delta" /> をとり、<InlineMath math="y_0" /> から <InlineMath math="y" /> への道 <InlineMath math="\alpha" /> と合成すると、<InlineMath math="\tilde{f}(y')" /> は、<InlineMath math="f \circ (\alpha * \delta)" /> の持ち上げの終点である。この持ち上げは、<InlineMath math="f \circ \alpha" /> の持ち上げ（終点 <InlineMath math="\tilde{f}(y) \in V" />）に、<InlineMath math="f \circ \delta \subset U" /> の持ち上げ <InlineMath math="(p|_V)^{-1} \circ f \circ \delta" /> を続けたものである。したがって、<InlineMath math="W" /> 上で <InlineMath math="\tilde{f} = (p|_V)^{-1} \circ f" /> で、これは連続である。よって <InlineMath math="\tilde{f}" /> は <InlineMath math="y" /> で連続である。</p>
                <p className="mt-4">一意性は、<InlineMath math="Y" /> が連結であるから、Lemma 6.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (持ち上げできる場合とできない場合)">
                <p><InlineMath math="p_2 : S^1 \to S^1" />、<InlineMath math="p_2(z) = z^2" /> とし、<InlineMath math="f = \mathrm{id} : S^1 \to S^1" /> を考える。<InlineMath math="f_*\pi_1(S^1) = \mathbb{Z}" /> で、<InlineMath math="p_{2*}\pi_1(S^1) = 2\mathbb{Z}" /> であるから、<InlineMath math="\mathbb{Z} \not\subset 2\mathbb{Z}" /> で、恒等写像は <InlineMath math="p_2" /> を通して持ち上がらない。つまり、<InlineMath math="p_2 \circ s = \mathrm{id}" /> となる連続写像 <InlineMath math="s : S^1 \to S^1" />（切断）は存在しない。一方、<InlineMath math="f = p_2" /> は、<InlineMath math="\tilde{f} = \mathrm{id}" /> により持ち上がる。同様に <InlineMath math="p : S^2 \to \mathbb{R}P^2" /> に対し、<InlineMath math="\mathrm{id}_{\mathbb{R}P^2}" /> は、<InlineMath math="\pi_1(\mathbb{R}P^2) = \mathbb{Z}/2\mathbb{Z} \not\subset p_*\pi_1(S^2) = 1" /> であるから、持ち上がらない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単連結な空間からの写像</h2>

            <p className="leading-relaxed">
                Theorem 6.3-1 の条件は、<InlineMath math="Y" /> が単連結ならば、自動的に満たされます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (単連結な空間からの持ち上げ)">
                <p><InlineMath math="Y" /> が単連結かつ局所弧状連結ならば、任意の連続写像 <InlineMath math="f : Y \to X" /> と、<InlineMath math="p(e_0) = f(y_0)" /> を満たす任意の <InlineMath math="e_0" /> に対し、<InlineMath math="\tilde{f}(y_0) = e_0" /> を満たす持ち上げが、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi_1(Y, y_0) = 1" /> であるから、<InlineMath math="f_*\pi_1(Y, y_0) = 1 \subset p_*\pi_1(E, e_0)" /> である。Theorem 6.3-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.3-3 (<InlineMath math="S^n \to S^1" /> は対数をもつ)</span>}>
                <p><InlineMath math="n \geqq 2" /> のとき、<InlineMath math="S^n" /> は単連結（Theorem 5.1-1）かつ局所弧状連結である。したがって、任意の連続写像 <InlineMath math="f : S^n \to S^1" /> は、指数写像 <InlineMath math="p : \mathbb{R} \to S^1" /> を通して持ち上がり、<InlineMath math="f(x) = e^{2\pi i g(x)}" /> を満たす連続関数 <InlineMath math="g : S^n \to \mathbb{R}" /> が存在する。さらに、<InlineMath math="H(x, t) = e^{2\pi i (1 - t) g(x)}" /> は、<InlineMath math="f" /> から定値写像へのホモトピーを与えるから、<InlineMath math="f" /> は零ホモトピックである。<InlineMath math="n = 1" /> では、恒等写像 <InlineMath math="S^1 \to S^1" /> が持ち上がらない（Corollary 3.1-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="持ち上げ判定条件と被覆空間の分類">
                <p>Theorem 6.3-1 は、基本群が被覆空間の「形」を完全に決定するという見方を与えます。2 つの被覆 <InlineMath math="p : E \to X" />、<InlineMath math="p' : E' \to X" /> が、<InlineMath math="p_*\pi_1(E, e_0) = p'_*\pi_1(E', e_0')" /> を満たし、<InlineMath math="E, E'" /> が弧状連結かつ局所弧状連結であるとき、<InlineMath math="p" /> を <InlineMath math="E'" /> に持ち上げる写像と、その逆向きの写像が得られ、これらが互いに逆写像となるため、<InlineMath math="E \cong E'" /> であることが導かれます。これが、Chapter 7 で扱う、被覆空間の分類定理（部分群と被覆空間の対応）の証明の核心です。体論のガロア対応と同様に、被覆空間の中間被覆と基本群の部分群が、対応します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「一般の持ち上げ判定条件」の内容を、次にまとめます。次の第7章では「被覆空間の分類」を学びます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弧状連結かつ局所弧状連結な空間 <InlineMath math="Y" /> からの写像 <InlineMath math="f" /> は、<InlineMath math="f_*\pi_1(Y) \subset p_*\pi_1(E)" /> であるときに限り、持ち上がる（Theorem 6.3-1）。</li>
                    <li><InlineMath math="Y" /> が単連結かつ局所弧状連結ならば、始点を指定した持ち上げが、ただ 1 つ存在する（Corollary 6.3-1）。</li>
                    <li>この判定条件が、被覆空間と基本群の部分群の対応（Chapter 7）の基礎になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
