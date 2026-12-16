import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionLiftingProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                被覆空間の理論の基礎は、底空間の道やホモトピーが、被覆空間の道やホモトピーに「持ち上がる」という性質です。§3.1 では、指数写像についてこれを直接示しました。この節では、任意の被覆写像について、持ち上げの一意性と存在を証明し、その帰結として、被覆写像が基本群の単射準同型を導くこと、およびファイバーの濃度が基本群の部分群の指数に等しいことを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">道の持ち上げ</h2>

            <p className="leading-relaxed">
                まず、持ち上げの意味を定め、一意性を示します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (持ち上げ)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="f : Y \to X" /> を連続写像とする。連続写像 <InlineMath math="\tilde{f} : Y \to E" /> が、</p>
                <BlockMath math="p \circ \tilde{f} = f" />
                <p>を満たすとき、<InlineMath math="\tilde{f}" /> を <InlineMath math="f" /> の<b>持ち上げ（lift）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (指数写像による持ち上げ)">
                <p><InlineMath math="p : \mathbb{R} \to S^1" /> を指数写像とする。道 <InlineMath math="f(t) = e^{2\pi i \cdot 2t}" />（<InlineMath math="S^1" /> を 2 周する道）の持ち上げは、<InlineMath math="\tilde{f}(t) = 2t + n" />（<InlineMath math="n \in \mathbb{Z}" />）である。<InlineMath math="p(\tilde{f}(t)) = e^{2\pi i(2t + n)} = f(t)" /> であるから、始点が <InlineMath math="n" /> の持ち上げが 1 つずつ存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                持ち上げは、1 点での値で決まります。
            </p>

            <ContentBox type="lemma" title="Lemma 6.2-1 (持ち上げの一意性)">
                <p><InlineMath math="Y" /> が連結で、<InlineMath math="\tilde{f}_1, \tilde{f}_2 : Y \to E" /> が <InlineMath math="f : Y \to X" /> の持ち上げで、ある 1 点 <InlineMath math="y_0 \in Y" /> で <InlineMath math="\tilde{f}_1(y_0) = \tilde{f}_2(y_0)" /> ならば、<InlineMath math="\tilde{f}_1 = \tilde{f}_2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A = \{y \in Y : \tilde{f}_1(y) = \tilde{f}_2(y)\}" /> が、開かつ閉であることを示す。<InlineMath math="y \in Y" /> とし、<InlineMath math="f(y)" /> の均等に被覆される開近傍 <InlineMath math="U" /> をとり、<InlineMath math="\tilde{f}_1(y), \tilde{f}_2(y)" /> を含む葉をそれぞれ <InlineMath math="V_1, V_2" /> とする。<InlineMath math="N = \tilde{f}_1^{-1}(V_1) \cap \tilde{f}_2^{-1}(V_2)" /> は <InlineMath math="y" /> の開近傍である。</p>
                <p className="mt-4"><InlineMath math="y \in A" /> ならば、<InlineMath math="V_1 \ni \tilde{f}_1(y) = \tilde{f}_2(y) \in V_2" /> で、葉は互いに素であるから <InlineMath math="V_1 = V_2" /> である。<InlineMath math="N" /> 上で <InlineMath math="p \circ \tilde{f}_1 = p \circ \tilde{f}_2" /> かつ <InlineMath math="p|_{V_1}" /> は単射であるから、<InlineMath math="\tilde{f}_1 = \tilde{f}_2" /> が <InlineMath math="N" /> 上で成り立つ。よって <InlineMath math="N \subset A" /> で、<InlineMath math="A" /> は開集合である。</p>
                <p className="mt-4"><InlineMath math="y \notin A" /> ならば、<InlineMath math="\tilde{f}_1(y) \ne \tilde{f}_2(y)" /> で、<InlineMath math="p" /> の値が等しいから、2 点は異なる葉に属する（<InlineMath math="p|_{V_1}" /> は単射）。したがって <InlineMath math="V_1 \ne V_2" /> で、互いに素であるから、<InlineMath math="N" /> 上で <InlineMath math="\tilde{f}_1 \ne \tilde{f}_2" /> である。よって <InlineMath math="N \cap A = \emptyset" /> で、<InlineMath math="A" /> は閉集合である。<InlineMath math="Y" /> は連結で <InlineMath math="y_0 \in A" /> であるから、<InlineMath math="A = Y" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                次に、道の持ち上げの存在を示します。底空間の道を小さく分割して、各部分を、均等に被覆される開集合の中に収めます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (道の持ち上げ定理)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="\gamma : I \to X" /> を道とし、<InlineMath math="e_0 \in p^{-1}(\gamma(0))" /> とする。このとき、<InlineMath math="\gamma" /> の持ち上げ <InlineMath math="\tilde{\gamma} : I \to E" /> で、<InlineMath math="\tilde{\gamma}(0) = e_0" /> を満たすものが、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性は、<InlineMath math="I" /> が連結であるから、Lemma 6.2-1 による。存在を示す。均等に被覆される開集合 <InlineMath math="U" /> による開被覆 <InlineMath math="\{\gamma^{-1}(U)\}" /> に、<InlineMath math="I" /> のルベーグ数を適用して、<InlineMath math="0 = t_0 < t_1 < \cdots < t_m = 1" /> を、各 <InlineMath math="\gamma([t_{i-1}, t_i])" /> がある均等に被覆される開集合 <InlineMath math="U_i" /> に含まれるようにとる。</p>
                <p className="mt-4"><InlineMath math="\tilde{\gamma}" /> が <InlineMath math="[0, t_{i-1}]" /> 上で定義され、<InlineMath math="\tilde{\gamma}(t_{i-1}) \in p^{-1}(U_i)" /> を満たしているとする（<InlineMath math="i = 1" /> のときは <InlineMath math="\tilde{\gamma}(0) = e_0" /> とする）。<InlineMath math="\tilde{\gamma}(t_{i-1})" /> を含む <InlineMath math="U_i" /> 上の葉 <InlineMath math="V" /> をとり、<InlineMath math="t \in [t_{i-1}, t_i]" /> で <InlineMath math="\tilde{\gamma}(t) = (p|_V)^{-1}(\gamma(t))" /> と定義する。これは <InlineMath math="t_{i-1}" /> で前の定義と一致し、連続で、<InlineMath math="p \circ \tilde{\gamma} = \gamma" /> を満たす。<InlineMath math="\gamma(t_i) \in U_{i+1}" /> であるから、<InlineMath math="\tilde{\gamma}(t_i) \in p^{-1}(U_{i+1})" /> で、帰納法の仮定が保たれる。<InlineMath math="i = m" /> まで続けると、<InlineMath math="I" /> 上の持ち上げが得られる。連続性は、閉区間上の連続写像の貼り合わせによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (始点による持ち上げの違い)">
                <p><InlineMath math="p : \mathbb{R} \to S^1" /> と、<InlineMath math="S^1" /> を 1 周する道 <InlineMath math="\gamma(t) = e^{2\pi i t}" /> について、始点 <InlineMath math="0" /> の持ち上げは <InlineMath math="\tilde{\gamma}(t) = t" /> で、終点は <InlineMath math="1" /> である。始点 <InlineMath math="3" /> の持ち上げは <InlineMath math="t + 3" /> で、終点は <InlineMath math="4" /> である。<InlineMath math="\gamma" /> は閉じたループであるが、持ち上げは閉じたループにならない。始点と終点がファイバーの別の点になる。この違いが、基本群の情報を取り出す鍵になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピーの持ち上げと基本群</h2>

            <p className="leading-relaxed">
                道だけでなく、道のホモトピーも持ち上がります。証明は、正方形を格子に細かく分割して、小正方形を 1 つずつ順に持ち上げる方法で行います。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (ホモトピーの持ち上げ定理)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="F : I \times I \to X" /> を連続写像とし、<InlineMath math="e_0 \in p^{-1}(F(0, 0))" /> とする。このとき、<InlineMath math="F" /> の持ち上げ <InlineMath math="\tilde{F} : I \times I \to E" /> で、<InlineMath math="\tilde{F}(0, 0) = e_0" /> を満たすものが、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性は、<InlineMath math="I \times I" /> が連結であるから、Lemma 6.2-1 による。存在を示す。均等に被覆される開集合による開被覆 <InlineMath math="\{F^{-1}(U)\}" /> に、<InlineMath math="I \times I" /> のルベーグ数を適用して、<InlineMath math="I \times I" /> を、<InlineMath math="N \times N" /> 個の合同な小正方形 <InlineMath math="R_{kl}" />（<InlineMath math="1 \leqq k, l \leqq N" />、<InlineMath math="k" /> は <InlineMath math="t" /> 方向、<InlineMath math="l" /> は <InlineMath math="s" /> 方向の番号）に分割して、各 <InlineMath math="F(R_{kl})" /> がある均等に被覆される開集合 <InlineMath math="U_{kl}" /> に含まれるようにする。</p>
                <p className="mt-4">小正方形を <InlineMath math="l = 1" /> の行から順に、各行の中では <InlineMath math="k = 1, \ldots, N" /> の順に並べ、順に <InlineMath math="\tilde{F}" /> を定義する。先に定義された部分を <InlineMath math="A" /> とする。</p>
                <p className="mt-4"><InlineMath math="R_{11}" /> では、<InlineMath math="e_0 \in p^{-1}(U_{11})" /> を含む葉 <InlineMath math="V" /> をとり、<InlineMath math="\tilde{F} = (p|_V)^{-1} \circ F" /> と定義する。それ以降の <InlineMath math="R = R_{kl}" /> では、<InlineMath math="A \cap R" /> は、<InlineMath math="R" /> の左辺、下辺、またはそれらの和集合（L 字形）で、いずれも連結である。<InlineMath math="\tilde{F}(A \cap R)" /> は連結で、<InlineMath math="p^{-1}(U_{kl})" /> に含まれるから、ある 1 つの葉 <InlineMath math="V" /> に含まれる。<InlineMath math="R" /> 上で <InlineMath math="\tilde{F} = (p|_V)^{-1} \circ F" /> と定義すると、<InlineMath math="A \cap R" /> 上では、<InlineMath math="p \circ \tilde{F} = F" /> かつ <InlineMath math="\tilde{F} \in V" /> であるから、前の定義と一致する。</p>
                <p className="mt-4">こうして得られる <InlineMath math="\tilde{F}" /> は、有限個の閉集合 <InlineMath math="R_{kl}" /> の上で連続であるから、<InlineMath math="I \times I" /> 上で連続で、<InlineMath math="p \circ \tilde{F} = F" /> を満たす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.2-2 を、道ホモトピーに適用します。同じ端点をもつ道ホモトピックな 2 つの道は、持ち上げの終点も等しくなります。
            </p>

            <ContentBox type="corollary" title="Corollary 6.2-1 (持ち上げの道ホモトピー不変性)">
                <p><InlineMath math="\gamma_0, \gamma_1" /> を、<InlineMath math="X" /> の道ホモトピックな道とし、<InlineMath math="\tilde{\gamma}_0, \tilde{\gamma}_1" /> を、同じ始点 <InlineMath math="e_0" /> をもつ持ち上げとする。このとき、<InlineMath math="\tilde{\gamma}_0(1) = \tilde{\gamma}_1(1)" /> で、<InlineMath math="\tilde{\gamma}_0 \simeq_p \tilde{\gamma}_1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F : I \times I \to X" /> を道ホモトピー（<InlineMath math="F(t, 0) = \gamma_0(t)" />、<InlineMath math="F(t, 1) = \gamma_1(t)" />、<InlineMath math="F(0, s) = x_0" />、<InlineMath math="F(1, s) = x_1" />）とし、<InlineMath math="\tilde{F}(0, 0) = e_0" /> を満たす持ち上げ <InlineMath math="\tilde{F}" /> をとる（Theorem 6.2-2）。</p>
                <p className="mt-4"><InlineMath math="s \mapsto \tilde{F}(0, s)" /> は、定値道 <InlineMath math="c_{x_0}" /> の持ち上げで、始点が <InlineMath math="e_0" /> である。定値道 <InlineMath math="s \mapsto e_0" /> も同じ持ち上げであるから、一意性により <InlineMath math="\tilde{F}(0, s) = e_0" /> である。同様に、<InlineMath math="s \mapsto \tilde{F}(1, s)" /> は <InlineMath math="c_{x_1}" /> の持ち上げで、<InlineMath math="p^{-1}(x_1)" /> に値をとる連続な道であり、このファイバーは各葉と 1 点ずつで交わるので離散的で、連結な像は 1 点であるから、定値である。</p>
                <p className="mt-4"><InlineMath math="t \mapsto \tilde{F}(t, 0)" /> は <InlineMath math="\gamma_0" /> の始点 <InlineMath math="e_0" /> の持ち上げで、一意性により <InlineMath math="\tilde{\gamma}_0" /> である。同様に <InlineMath math="t \mapsto \tilde{F}(t, 1)" /> は始点が <InlineMath math="\tilde{F}(0, 1) = e_0" /> の持ち上げで、<InlineMath math="\tilde{\gamma}_1" /> である。<InlineMath math="s \mapsto \tilde{F}(1, s)" /> が定値であるから、<InlineMath math="\tilde{\gamma}_0(1) = \tilde{\gamma}_1(1)" /> で、<InlineMath math="\tilde{F}" /> は <InlineMath math="\tilde{\gamma}_0 \simeq_p \tilde{\gamma}_1" /> を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Corollary 6.2-1 から、被覆写像が基本群の単射準同型を導くことと、ファイバーへの基本群の作用が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-3 (被覆写像と基本群)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="p(e_0) = x_0" /> とする。このとき、</p>
                <BlockMath math="p_* : \pi_1(E, e_0) \to \pi_1(X, x_0)" />
                <p>は単射である。さらに、<InlineMath math="E" /> が弧状連結のとき、ファイバー <InlineMath math="p^{-1}(x_0)" /> の濃度は、部分群 <InlineMath math="p_*\pi_1(E, e_0)" /> の <InlineMath math="\pi_1(X, x_0)" /> における指数に等しい。</p>
                <BlockMath math="|p^{-1}(x_0)| = [\,\pi_1(X, x_0) : p_*\pi_1(E, e_0)\,]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>単射性。</b> <InlineMath math="[\tilde{\gamma}] \in \pi_1(E, e_0)" /> で <InlineMath math="p_*[\tilde{\gamma}] = 1" /> とする。<InlineMath math="p \circ \tilde{\gamma} \simeq_p c_{x_0}" /> で、<InlineMath math="\tilde{\gamma}" /> は <InlineMath math="p \circ \tilde{\gamma}" /> の始点 <InlineMath math="e_0" /> の持ち上げ、定値道 <InlineMath math="c_{e_0}" /> は <InlineMath math="c_{x_0}" /> の持ち上げである。Corollary 6.2-1 により、<InlineMath math="\tilde{\gamma} \simeq_p c_{e_0}" /> で、<InlineMath math="[\tilde{\gamma}] = 1" /> である。</p>
                <p className="mt-4"><b>指数。</b> <InlineMath math="H = p_*\pi_1(E, e_0)" /> とおく。<InlineMath math="[\gamma] \in \pi_1(X, x_0)" /> に対し、<InlineMath math="\gamma" /> の <InlineMath math="e_0" /> を始点とする持ち上げの終点を <InlineMath math="\Theta([\gamma]) \in p^{-1}(x_0)" /> とする。Corollary 6.2-1 により、これは <InlineMath math="[\gamma]" /> のみで決まる。<InlineMath math="\Theta([\gamma]) = \Theta([\gamma'])" /> となるのは、<InlineMath math="\gamma" /> と <InlineMath math="\gamma'" /> の持ち上げ <InlineMath math="\tilde{\gamma}, \tilde{\gamma}'" /> の終点が一致するときで、このとき <InlineMath math="\tilde{\gamma} * \overline{\tilde{\gamma}'}" /> は <InlineMath math="e_0" /> のループで、その像は <InlineMath math="\gamma * \bar{\gamma}'" /> である。したがって <InlineMath math="[\gamma][\gamma']^{-1} \in H" /> で、<InlineMath math="H[\gamma] = H[\gamma']" /> である。逆に <InlineMath math="H[\gamma] = H[\gamma']" /> ならば、<InlineMath math="[\gamma] = [p \circ \lambda][\gamma']" />（<InlineMath math="\lambda" /> は <InlineMath math="e_0" /> のループ）で、<InlineMath math="p \circ \lambda * \gamma'" /> の持ち上げ <InlineMath math="\lambda * \tilde{\gamma}'" /> の終点は <InlineMath math="\tilde{\gamma}'" /> の終点であるから、<InlineMath math="\Theta([\gamma]) = \Theta([\gamma'])" /> である。よって <InlineMath math="\Theta" /> は、右剰余類 <InlineMath math="H \backslash \pi_1(X, x_0)" /> から <InlineMath math="p^{-1}(x_0)" /> への単射を誘導する。</p>
                <p className="mt-4"><InlineMath math="E" /> が弧状連結とする。<InlineMath math="e_1 \in p^{-1}(x_0)" /> に対し、<InlineMath math="e_0" /> から <InlineMath math="e_1" /> への道 <InlineMath math="\delta" /> をとると、<InlineMath math="p \circ \delta" /> は <InlineMath math="x_0" /> のループで、その持ち上げ <InlineMath math="\delta" /> の終点は <InlineMath math="e_1" /> であるから、<InlineMath math="\Theta([p \circ \delta]) = e_1" /> である。したがって <InlineMath math="\Theta" /> は全射で、<InlineMath math="H \backslash \pi_1(X, x_0)" /> と <InlineMath math="p^{-1}(x_0)" /> の間の全単射を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="S^n \to \mathbb{R}P^n" /> による基本群の決定)</span>}>
                <p><InlineMath math="n \geqq 2" /> とし、<InlineMath math="p : S^n \to \mathbb{R}P^n" /> を、2 重被覆とする（Example 6.1-4）。<InlineMath math="S^n" /> は単連結（Theorem 5.1-1）であるから、<InlineMath math="H = p_*\pi_1(S^n) = 1" /> で、Theorem 6.2-3 により、</p>
                <BlockMath math="|\pi_1(\mathbb{R}P^n)| = [\,\pi_1(\mathbb{R}P^n) : 1\,] = |p^{-1}(x_0)| = 2" />
                <p>である。位数 2 の群は <InlineMath math="\mathbb{Z}/2\mathbb{Z}" /> に限るから、<InlineMath math="\pi_1(\mathbb{R}P^n) \cong \mathbb{Z}/2\mathbb{Z}" /> で、Theorem 5.2-2 と一致する。同様に <InlineMath math="p_n : S^1 \to S^1" /> では、<InlineMath math="p_{n*}\pi_1(S^1) = n\mathbb{Z} \subset \mathbb{Z}" /> の指数は <InlineMath math="n" /> で、<InlineMath math="n" /> 重被覆であることと一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="持ち上げ定理の使い方">
                <p>持ち上げの存在と一意性は、被覆空間論のすべての議論の基礎です。例えば、§3.1 の円周の基本群の計算は、<InlineMath math="p : \mathbb{R} \to S^1" /> の場合に、本節の議論を直接行ったものです。また Theorem 6.2-3 は、被覆空間の基本群が、底空間の基本群の部分群とみなせること、さらに、被覆空間の葉の数が、その部分群の指数で決まることを意味します。この対応が、次の §6.3、および Chapter 7 の被覆空間の分類の出発点になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「持ち上げ性質」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「一般の持ち上げ判定条件」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連結な空間からの持ち上げは、1 点での値で決まる（Lemma 6.2-1）。</li>
                    <li>道は、始点を指定すると、ただ 1 通りに持ち上がる（Theorem 6.2-1）。ホモトピーも同様である（Theorem 6.2-2）。</li>
                    <li>道ホモトピックな道の持ち上げは、同じ終点をもつ（Corollary 6.2-1）。</li>
                    <li><InlineMath math="p_*" /> は単射で、<InlineMath math="E" /> が弧状連結ならば、葉の数は <InlineMath math="p_*\pi_1(E)" /> の指数に等しい（Theorem 6.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
