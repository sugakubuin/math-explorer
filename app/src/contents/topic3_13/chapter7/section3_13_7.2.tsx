import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniversalCoveringSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                被覆空間のうち、最も大きいものは、単連結な被覆空間です。これを普遍被覆空間といい、他のすべての被覆空間は、普遍被覆空間の商空間として得られます。この節では、普遍被覆空間の一意性と、存在するための条件（局所的な性質）を調べます。存在の証明では、底空間の基点から出発する道のホモトピー類全体として、普遍被覆空間を構成します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍被覆空間の一意性</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (普遍被覆空間)">
                <p>空間 <InlineMath math="X" /> の被覆写像 <InlineMath math="p : \tilde{X} \to X" /> で、<InlineMath math="\tilde{X}" /> が単連結（弧状連結で <InlineMath math="\pi_1 = 1" />）であるものを、<InlineMath math="X" /> の<b>普遍被覆（universal covering）</b>といい、<InlineMath math="\tilde{X}" /> を<b>普遍被覆空間（universal covering space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (普遍被覆空間の例)">
                <p><InlineMath math="\mathbb{R}" /> は <InlineMath math="S^1" /> の普遍被覆空間である（Example 6.1-1）。<InlineMath math="\mathbb{R}^2 \to T^2" />、<InlineMath math="(s, t) \mapsto (e^{2\pi i s}, e^{2\pi i t})" /> は、被覆写像の直積で、<InlineMath math="T^2" /> の普遍被覆で、<InlineMath math="\mathbb{R}^n \to T^n" /> も同様である。<InlineMath math="n \geqq 2" /> のとき、<InlineMath math="S^n \to \mathbb{R}P^n" /> は <InlineMath math="\mathbb{R}P^n" /> の普遍被覆である（Theorem 5.1-1、Example 6.1-4）。単連結な空間 <InlineMath math="X" /> の普遍被覆は、恒等写像 <InlineMath math="X \to X" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                普遍被覆は、あるとすれば、同相を除いて一意的です。証明には、持ち上げの判定条件（Theorem 6.3-1）を用います。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (普遍被覆空間の一意性)">
                <p><InlineMath math="X" /> が局所弧状連結とし、<InlineMath math="p : E \to X" />、<InlineMath math="p' : E' \to X" /> を、<InlineMath math="X" /> の普遍被覆とする。<InlineMath math="e_0 \in E" />、<InlineMath math="e'_0 \in E'" /> が <InlineMath math="p(e_0) = p'(e'_0)" /> を満たすとき、<InlineMath math="p' \circ h = p" /> かつ <InlineMath math="h(e_0) = e'_0" /> を満たす同相写像 <InlineMath math="h : E \to E'" /> が、ただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> は局所弧状連結（<InlineMath math="p" /> が局所同相で、<InlineMath math="X" /> が局所弧状連結であるため）で、単連結であるから、Corollary 6.3-1 により、<InlineMath math="p : E \to X" /> の持ち上げ <InlineMath math="h : E \to E'" />（<InlineMath math="p' \circ h = p" />、<InlineMath math="h(e_0) = e'_0" />）が存在する。同様に、<InlineMath math="p' : E' \to X" /> の持ち上げ <InlineMath math="h' : E' \to E" />（<InlineMath math="p \circ h' = p'" />、<InlineMath math="h'(e'_0) = e_0" />）が存在する。<InlineMath math="h' \circ h : E \to E" /> は、<InlineMath math="p" /> の持ち上げで <InlineMath math="e_0" /> を <InlineMath math="e_0" /> に送るから、恒等写像と一致する（Lemma 6.2-1）。同様に <InlineMath math="h \circ h' = \mathrm{id}_{E'}" /> で、<InlineMath math="h" /> は同相写像である。一意性は Lemma 6.2-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (一意性の帰結)">
                <p>Theorem 7.2-1 により、<InlineMath math="S^1" /> の普遍被覆空間は、どのようにとっても <InlineMath math="\mathbb{R}" /> と同相である。また、<InlineMath math="T^2" /> の普遍被覆空間は <InlineMath math="\mathbb{R}^2" /> と同相である。さらに、普遍被覆空間 <InlineMath math="\tilde{X}" /> の被覆変換群は、Theorem 7.1-2（<InlineMath math="H = 1" />）により、<InlineMath math="\pi_1(X, x_0)" /> と同型である。例えば <InlineMath math="\mathrm{Deck}(\mathbb{R}^2 \to T^2) \cong \mathbb{Z}^2" /> は、格子による平行移動の群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍被覆空間の存在</h2>

            <p className="leading-relaxed">
                普遍被覆が存在するためには、底空間に、局所的な条件が必要です。弧状連結な空間 <InlineMath math="X" /> の各点が、小さな近傍の基本群が自明になるような性質をもつことを、要求します。
            </p>

            <ContentBox type="definition" title="Definition 7.2-2 (半局所単連結)">
                <p>空間 <InlineMath math="X" /> が<b>半局所単連結（semilocally simply connected）</b>であるとは、各点 <InlineMath math="x \in X" /> が開近傍 <InlineMath math="U" /> をもち、包含写像が誘導する準同型 <InlineMath math="\pi_1(U, x) \to \pi_1(X, x)" /> が自明（像が単位元だけ）であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (半局所単連結な空間とそうでない空間)">
                <p>多様体や CW 複体は、各点が可縮な近傍をもつので、半局所単連結である。一方、ハワイアン・イヤリング <InlineMath math="\displaystyle \bigcup_{n \geqq 1} C_n" />（<InlineMath math="C_n" /> は、中心 <InlineMath math="(1/n, 0)" />、半径 <InlineMath math="1/n" /> の円周）は、原点の任意の近傍が、小さな円周 <InlineMath math="C_n" /> を含み、その <InlineMath math="C_n" /> が全体で自明でないループを定めるため、半局所単連結でない。この空間には、普遍被覆が存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                半局所単連結という条件のもとで、普遍被覆が存在することを示します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (普遍被覆空間の存在)">
                <p><InlineMath math="X" /> が弧状連結、局所弧状連結、半局所単連結ならば、<InlineMath math="X" /> の普遍被覆が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x_0 \in X" /> を固定する。<InlineMath math="\mathcal{U}" /> を、弧状連結な開集合 <InlineMath math="U" /> で、<InlineMath math="\pi_1(U) \to \pi_1(X)" /> が自明なもの全体とする。<InlineMath math="U \in \mathcal{U}" /> の弧状連結な開部分集合 <InlineMath math="W" /> も <InlineMath math="\mathcal{U}" /> に属する（<InlineMath math="\pi_1(W) \to \pi_1(U) \to \pi_1(X)" /> が自明）。半局所単連結性と局所弧状連結性により、<InlineMath math="\mathcal{U}" /> は <InlineMath math="X" /> の開集合の基底である。</p>
                <p className="mt-4"><b>集合と位相。</b> <InlineMath math="E" /> を、<InlineMath math="x_0" /> を始点とする道 <InlineMath math="\gamma" /> の道ホモトピー類 <InlineMath math="[\gamma]" /> 全体とし、<InlineMath math="p([\gamma]) = \gamma(1)" /> とおく。<InlineMath math="U \in \mathcal{U}" /> と <InlineMath math="[\gamma] \in E" />（<InlineMath math="\gamma(1) \in U" />）に対し、</p>
                <BlockMath math="U_{[\gamma]} = \{\,[\gamma * \eta] : \eta \text{ は } U \text{ 内の } \gamma(1) \text{ を始点とする道}\,\}" />
                <p>とおく。<InlineMath math="p|_{U_{[\gamma]}} : U_{[\gamma]} \to U" /> は全単射である。全射は <InlineMath math="U" /> が弧状連結であることから、単射は、<InlineMath math="U" /> 内の同じ終点をもつ道 <InlineMath math="\eta, \eta'" /> について、<InlineMath math="\eta * \bar{\eta}'" /> が <InlineMath math="U" /> のループで <InlineMath math="X" /> の中で自明であるから、<InlineMath math="\eta \simeq_p \eta'" /> となり、<InlineMath math="[\gamma * \eta] = [\gamma * \eta']" /> であることによる。</p>
                <p className="mt-4">集合族 <InlineMath math="\{U_{[\gamma]}\}" /> は、<InlineMath math="E" /> の位相の基底をなす。実際、<InlineMath math="[\delta] \in U_{[\gamma]}" /> ならば <InlineMath math="U_{[\delta]} = U_{[\gamma]}" /> であるから（<InlineMath math="[\delta] = [\gamma * \eta]" /> として、<InlineMath math="U" /> 内の道の合成で両者が互いに移り合う）、<InlineMath math="U_{[\gamma]} \cap V_{[\gamma']} \ni [\delta]" /> ならば、<InlineMath math="\delta(1)" /> を含み <InlineMath math="U \cap V" /> に含まれる <InlineMath math="W \in \mathcal{U}" /> に対し、<InlineMath math="W_{[\delta]} \subset U_{[\delta]} \cap V_{[\delta]} = U_{[\gamma]} \cap V_{[\gamma']}" /> である。</p>
                <p className="mt-4"><b>被覆写像であること。</b> <InlineMath math="p" /> は、各基底集合 <InlineMath math="U_{[\gamma]}" /> を、<InlineMath math="U" /> に全単射に写し、基底集合の像は基底集合（<InlineMath math="W_{[\delta]} \mapsto W" />）であるから、<InlineMath math="p" /> は連続な開写像で、<InlineMath math="p|_{U_{[\gamma]}} : U_{[\gamma]} \to U" /> は同相写像である。<InlineMath math="U \in \mathcal{U}" /> に対し、<InlineMath math="\displaystyle p^{-1}(U) = \bigcup_{[\gamma]} U_{[\gamma]}" /> で、2 つの <InlineMath math="U_{[\gamma]}, U_{[\gamma']}" /> は、一致するか、互いに素である（共通点 <InlineMath math="[\delta]" /> があれば、どちらも <InlineMath math="U_{[\delta]}" />）。したがって <InlineMath math="U" /> は均等に被覆され、<InlineMath math="p" /> は被覆写像である。</p>
                <p className="mt-4"><b>単連結性。</b> <InlineMath math="e_0 = [c_{x_0}]" /> とおく。<InlineMath math="E" /> の点 <InlineMath math="[\gamma]" /> に対し、<InlineMath math="\gamma_t(s) = \gamma(ts)" /> とおくと、<InlineMath math="t \mapsto [\gamma_t]" /> は <InlineMath math="e_0" /> から <InlineMath math="[\gamma]" /> への道で、連続である（<InlineMath math="t_1" /> の近くで、<InlineMath math="\gamma(t_1)" /> を含む <InlineMath math="U \in \mathcal{U}" /> をとると、<InlineMath math="t" /> が <InlineMath math="t_1" /> に近いとき <InlineMath math="[\gamma_t] \in U_{[\gamma_{t_1}]}" /> で、これは <InlineMath math="(p|_{U_{[\gamma_{t_1}]}})^{-1}" /> で <InlineMath math="\gamma(t)" /> を送ったものである）。したがって <InlineMath math="E" /> は弧状連結で、この道は、<InlineMath math="\gamma" /> の <InlineMath math="e_0" /> を始点とする持ち上げである。</p>
                <p className="mt-4"><InlineMath math="\pi_1(E, e_0) = 1" /> を示す。<InlineMath math="p_*" /> は単射（Theorem 6.2-3）であるから、<InlineMath math="p_*\pi_1(E, e_0) = 1" /> を示せばよい。<InlineMath math="x_0" /> のループ <InlineMath math="\gamma" /> の、<InlineMath math="e_0" /> を始点とする持ち上げは <InlineMath math="t \mapsto [\gamma_t]" /> で、終点は <InlineMath math="[\gamma]" /> である。この持ち上げが閉じるのは <InlineMath math="[\gamma] = e_0 = [c_{x_0}]" /> のときに限る。一方、<InlineMath math="[\gamma] \in p_*\pi_1(E, e_0)" /> となるのは、持ち上げが閉じるときであるから（Theorem 6.2-3 の証明）、<InlineMath math="p_*\pi_1(E, e_0)" /> は単位元だけである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-4 (普遍被覆の構成の理解)">
                <p><InlineMath math="X = S^1" />、<InlineMath math="x_0 = 1" /> とする。<InlineMath math="x_0" /> を始点とする道 <InlineMath math="\gamma" /> に、<InlineMath math="0" /> を始点とする持ち上げ <InlineMath math="\tilde{\gamma}" /> の終点 <InlineMath math="\tilde{\gamma}(1) \in \mathbb{R}" /> を対応させると、道ホモトピー類から <InlineMath math="\mathbb{R}" /> への写像が得られる（Corollary 6.2-1）。全射は、<InlineMath math="t \in \mathbb{R}" /> に <InlineMath math="p" /> を施した道 <InlineMath math="s \mapsto e^{2\pi i st}" /> から従う。単射は、終点が等しい 2 つの持ち上げが、凸集合 <InlineMath math="\mathbb{R}" /> の中で道ホモトピックで、<InlineMath math="p" /> で送ると <InlineMath math="\gamma_1 \simeq_p \gamma_2" /> となることによる。したがって、構成した <InlineMath math="E" /> は、<InlineMath math="\mathbb{R}" /> と全単射に対応し、<InlineMath math="p" /> は指数写像に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="普遍被覆の役割">
                <p>普遍被覆空間 <InlineMath math="\tilde{X}" /> は、<InlineMath math="X" /> の「展開図」と思えます。<InlineMath math="X" /> の基本群が、<InlineMath math="\tilde{X}" /> に被覆変換として作用し、<InlineMath math="X = \tilde{X}/\pi_1(X)" /> と復元されます。例えば、トーラスは平面を格子で割った商です。種数 2 以上の閉曲面は、双曲平面を割った商として得られることが知られており、普遍被覆の形（球面、平面、双曲平面）で、曲面を分類する議論もあります。次の §7.3 では、普遍被覆空間を部分群で割った商として、すべての被覆空間を構成します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「普遍被覆空間」の内容を、次にまとめます。続く §7.3 では「被覆空間の基本定理」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単連結な被覆空間を普遍被覆空間という（Definition 7.2-1）。</li>
                    <li>普遍被覆空間は、基点の対応まで込めて、同相を除いて一意である（Theorem 7.2-1）。</li>
                    <li>弧状連結、局所弧状連結、半局所単連結な空間には普遍被覆空間が存在する（Theorem 7.2-2）。構成は、基点から出発する道の道ホモトピー類全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
