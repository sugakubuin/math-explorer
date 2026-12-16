import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FundamentalTheoremOfCoveringSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この節では、被覆空間の理論の主定理を証明します。弧状連結な被覆空間は、底空間の基本群の部分群と、一対一に対応します。体論のガロア理論で、中間体と、ガロア群の部分群が対応するのと、よく似た構造です。以下、底空間 <InlineMath math="X" /> は、弧状連結、局所弧状連結、半局所単連結とし、基点 <InlineMath math="x_0 \in X" /> を固定して、<InlineMath math="G = \pi_1(X, x_0)" /> と書きます。被覆空間は、弧状連結なものを考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆空間と部分群の対応</h2>

            <p className="leading-relaxed">
                部分群 <InlineMath math="H \subset G" /> に対応する被覆空間は、普遍被覆空間を <InlineMath math="H" /> で割って構成します。まず、普遍被覆空間への <InlineMath math="G" /> の作用を整理します。
            </p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (普遍被覆空間への基本群の作用)">
                <p><InlineMath math="q : \tilde{X} \to X" /> を普遍被覆、<InlineMath math="\tilde{x}_0 \in q^{-1}(x_0)" /> とする。各 <InlineMath math="g \in G" /> に対し、<InlineMath math="\varphi_g(\tilde{x}_0) = \tilde{x}_0 \cdot g" /> を満たす被覆変換 <InlineMath math="\varphi_g" /> がただ 1 つ存在し、<InlineMath math="g \mapsto \varphi_g" /> は群の同型 <InlineMath math="G \cong \mathrm{Deck}(q)" /> である。さらに、<InlineMath math="\mathrm{Deck}(q)" /> は各ファイバーに、単純推移的に作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\tilde{X}" /> が単連結であるから、<InlineMath math="H = q_*\pi_1(\tilde{X}, \tilde{x}_0) = 1" /> は正規部分群である。Theorem 7.1-2 により、<InlineMath math="q" /> は正規被覆で、<InlineMath math="\mathrm{Deck}(q) \cong N(1)/1 = G" /> で、この同型は <InlineMath math="g \mapsto \varphi_g" /> で与えられる（Theorem 7.1-2 の証明）。正規被覆であるから、推移的で、Proposition 7.1-1 により、不動点をもたないから自由に作用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-1 (円周の場合)">
                <p><InlineMath math="X = S^1" />、<InlineMath math="\tilde{X} = \mathbb{R}" /> では、<InlineMath math="G = \mathbb{Z}" /> で、<InlineMath math="n \in \mathbb{Z}" /> に対応する <InlineMath math="\varphi_n" /> は、平行移動 <InlineMath math="t \mapsto t + n" /> である（Example 7.1-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この作用を用いて、部分群に対応する被覆空間を構成します。
            </p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (被覆空間の基本定理)">
                <p>弧状連結、局所弧状連結、半局所単連結な空間 <InlineMath math="X" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="G = \pi_1(X, x_0)" /> の任意の部分群 <InlineMath math="H" /> に対し、弧状連結な被覆写像 <InlineMath math="p_H : E_H \to X" /> と <InlineMath math="e_H \in p_H^{-1}(x_0)" /> で、次を満たすものが存在する。</p>
                <BlockMath math="(p_H)_*\,\pi_1(E_H, e_H) = H" />
                <p className="mt-2">(2) 2 つの弧状連結な被覆写像 <InlineMath math="p : E \to X" />、<InlineMath math="p' : E' \to X" /> と、<InlineMath math="e_0 \in p^{-1}(x_0)" />、<InlineMath math="e'_0 \in p'^{-1}(x_0)" /> について、<InlineMath math="p_*\pi_1(E, e_0) = p'_*\pi_1(E', e'_0)" /> ならば、<InlineMath math="p' \circ h = p" />、<InlineMath math="h(e_0) = e'_0" /> を満たす同相写像 <InlineMath math="h : E \to E'" /> が、ただ 1 つ存在する。</p>
                <p className="mt-2">したがって、基点つきの弧状連結な被覆空間の同型類は、<InlineMath math="G" /> の部分群と、一対一に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(2) の証明。</b> <InlineMath math="E, E'" /> は弧状連結で、局所弧状連結（<InlineMath math="p, p'" /> が局所同相で、<InlineMath math="X" /> が局所弧状連結）である。<InlineMath math="p_*\pi_1(E, e_0) \subset p'_*\pi_1(E', e'_0)" /> であるから、Theorem 6.3-1 により、<InlineMath math="p" /> の持ち上げ <InlineMath math="h : E \to E'" />（<InlineMath math="p' \circ h = p" />、<InlineMath math="h(e_0) = e'_0" />）が存在する。逆向きにも、<InlineMath math="h' : E' \to E" />（<InlineMath math="p \circ h' = p'" />、<InlineMath math="h'(e'_0) = e_0" />）が存在する。<InlineMath math="h' \circ h" /> は <InlineMath math="p" /> の持ち上げで <InlineMath math="e_0" /> を固定するから、恒等写像（Lemma 6.2-1）である。同様に <InlineMath math="h \circ h' = \mathrm{id}" /> で、<InlineMath math="h" /> は同相写像である。一意性は Lemma 6.2-1 による。</p>
                <p className="mt-4"><b>(1) の証明。</b> Theorem 7.2-2 により、普遍被覆 <InlineMath math="q : \tilde{X} \to X" /> が存在する。Lemma 7.3-1 により、<InlineMath math="G" /> は <InlineMath math="\tilde{X}" /> に、被覆変換として作用する。<InlineMath math="H \subset G" /> に対し、軌道空間 <InlineMath math="E_H = \tilde{X}/H" />（<InlineMath math="\tilde{x} \sim \varphi_h(\tilde{x})" />、<InlineMath math="h \in H" />）をとり、<InlineMath math="\pi : \tilde{X} \to E_H" /> を商写像とする。<InlineMath math="q \circ \varphi_h = q" /> であるから、<InlineMath math="q" /> は <InlineMath math="p_H : E_H \to X" /> を導く。</p>
                <p className="mt-4"><InlineMath math="p_H" /> が被覆写像であることを示す。<InlineMath math="x \in X" /> に対し、弧状連結で、<InlineMath math="q" /> に関して均等に被覆される開近傍 <InlineMath math="U" /> をとる（<InlineMath math="X" /> が局所弧状連結であるから可能）。<InlineMath math="q^{-1}(U)" /> の葉 <InlineMath math="\tilde{V}_\alpha" /> は、<InlineMath math="U" /> と同相で弧状連結であるから、<InlineMath math="q^{-1}(U)" /> の弧状連結成分である。被覆変換は弧状連結成分を弧状連結成分に移すから、<InlineMath math="G" /> は葉の集合に作用し、ファイバー上の単純推移性（Lemma 7.3-1）により、この作用も単純推移的である。</p>
                <p className="mt-4">商写像 <InlineMath math="\pi" /> は開写像である（開集合 <InlineMath math="W" /> に対し、<InlineMath math="\displaystyle \pi^{-1}(\pi(W)) = \bigcup_{h \in H} \varphi_h(W)" /> が開集合）。各葉 <InlineMath math="\tilde{V}_\alpha" /> について、<InlineMath math="\pi|_{\tilde{V}_\alpha}" /> は単射である（<InlineMath math="\tilde{V}_\alpha" /> の 2 点が同じ <InlineMath math="H" />-軌道に属せば、<InlineMath math="h \in H" /> について <InlineMath math="\varphi_h(\tilde{V}_\alpha) \cap \tilde{V}_\alpha \ne \emptyset" /> で、葉への作用が自由であるから <InlineMath math="h = 1" />）。したがって、<InlineMath math="\pi(\tilde{V}_\alpha)" /> は <InlineMath math="E_H" /> の開集合で、<InlineMath math="p_H" /> により <InlineMath math="U" /> に同相に写される。2 つの葉 <InlineMath math="\tilde{V}_\alpha, \tilde{V}_\beta" /> の像は、<InlineMath math="H" /> の作用で移り合うとき一致し、そうでないとき互いに素である。よって <InlineMath math="p_H^{-1}(U)" /> は、<InlineMath math="U" /> と同相な互いに素な開集合の和で、<InlineMath math="p_H" /> は被覆写像である。<InlineMath math="E_H" /> は、弧状連結な <InlineMath math="\tilde{X}" /> の像であるから、弧状連結である。</p>
                <p className="mt-4">最後に、<InlineMath math="e_H = \pi(\tilde{x}_0)" /> として、<InlineMath math="(p_H)_*\pi_1(E_H, e_H) = H" /> を示す。<InlineMath math="g = [\gamma] \in G" /> に対し、<InlineMath math="\gamma" /> の <InlineMath math="e_H" /> を始点とする持ち上げが閉じるのは、<InlineMath math="\gamma" /> の <InlineMath math="\tilde{x}_0" /> を始点とする持ち上げ <InlineMath math="\tilde{\gamma}" /> の終点 <InlineMath math="\tilde{x}_0 \cdot g = \varphi_g(\tilde{x}_0)" /> が、<InlineMath math="\tilde{x}_0" /> と同じ <InlineMath math="H" />-軌道に属するとき、すなわち <InlineMath math="\varphi_g(\tilde{x}_0) = \varphi_h(\tilde{x}_0)" />（<InlineMath math="h \in H" />）となるときで、自由性により <InlineMath math="g = h \in H" /> と同値である。<InlineMath math="(p_H)_*\pi_1(E_H, e_H)" /> は、持ち上げが閉じるループの類全体（Theorem 6.2-3 の証明）であるから、<InlineMath math="H" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (円周の被覆空間の分類)">
                <p><InlineMath math="\pi_1(S^1) = \mathbb{Z}" /> の部分群は、<InlineMath math="n\mathbb{Z}" />（<InlineMath math="n \geqq 0" />）である。Theorem 7.3-1 により、<InlineMath math="S^1" /> の弧状連結な被覆空間は、<InlineMath math="n = 0" /> のとき <InlineMath math="\mathbb{R}" />、<InlineMath math="n \geqq 1" /> のとき <InlineMath math="p_n : S^1 \to S^1" />、<InlineMath math="z \mapsto z^n" /> に限る。実際、<InlineMath math="p_{n*}\pi_1(S^1) = n\mathbb{Z}" /> である。Theorem 6.2-3 により葉の数は指数 <InlineMath math="[\mathbb{Z} : n\mathbb{Z}] = n" /> で、<InlineMath math="n = 0" /> のとき無限である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分群の性質と被覆空間の性質</h2>

            <p className="leading-relaxed">
                部分群の包含関係と、正規性も、被覆空間の言葉に翻訳されます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (部分群の性質と被覆空間の性質)">
                <p>Theorem 7.3-1 の対応 <InlineMath math="H \leftrightarrow (E_H, p_H)" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="p_H" /> の葉の数は、指数 <InlineMath math="[G : H]" /> に等しい。</p>
                <p className="mt-2">(2) <InlineMath math="p_H" /> が正規被覆であるための必要十分条件は、<InlineMath math="H" /> が <InlineMath math="G" /> の正規部分群であることで、このとき <InlineMath math="\mathrm{Deck}(p_H) \cong G/H" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="H \subset H'" /> のとき、<InlineMath math="p_H = p_{H'} \circ r" /> を満たす連続写像 <InlineMath math="r : E_H \to E_{H'}" />（<InlineMath math="r(e_H) = e_{H'}" />）が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は Theorem 6.2-3 による。(2) は Theorem 7.1-2 による。</p>
                <p className="mt-4">(3) <InlineMath math="E_H" /> は弧状連結かつ局所弧状連結で、<InlineMath math="(p_H)_*\pi_1(E_H, e_H) = H \subset H' = (p_{H'})_*\pi_1(E_{H'}, e_{H'})" /> であるから、Theorem 6.3-1 により、<InlineMath math="p_H" /> の <InlineMath math="p_{H'}" /> に関する持ち上げ <InlineMath math="r" /> が存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (射影平面とトーラスの被覆)">
                <p><InlineMath math="\mathbb{R}P^2" /> では <InlineMath math="G = \mathbb{Z}/2\mathbb{Z}" /> の部分群は <InlineMath math="1" /> と <InlineMath math="G" /> だけで、弧状連結な被覆空間は、<InlineMath math="S^2 \to \mathbb{R}P^2" /> と、恒等写像 <InlineMath math="\mathbb{R}P^2 \to \mathbb{R}P^2" /> に限る。トーラス <InlineMath math="T^2" /> では <InlineMath math="G = \mathbb{Z}^2" /> で、指数 <InlineMath math="n" /> の部分群は <InlineMath math="\mathbb{Z}^2" /> の部分格子で、それぞれが <InlineMath math="T^2" /> の <InlineMath math="n" /> 重被覆（トーラス）に対応する。ランク 1 の部分群 <InlineMath math="\mathbb{Z}" /> は、円柱 <InlineMath math="S^1 \times \mathbb{R}" /> に、自明な部分群は <InlineMath math="\mathbb{R}^2" /> に対応する。<InlineMath math="\mathbb{Z}^2" /> は可換であるから、これらはすべて正規被覆である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="体論のガロア理論との類比">
                <p>Theorem 7.3-1 と Corollary 7.3-1 は、体論のガロア理論の基本定理とよく似ています。底空間 <InlineMath math="X" /> が基礎体、普遍被覆空間が体の分離閉包、被覆変換群 <InlineMath math="\pi_1(X)" /> が絶対ガロア群、被覆空間が中間体、被覆の葉の数が拡大次数、正規被覆がガロア拡大に対応します。この類似は、代数幾何学の étale 基本群で、厳密な形になります。また、基本群が非可換でも、この対応は成り立ち、被覆空間の理論は、群論の部分群の構造を、位相的に実現する道具となります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「被覆空間の基本定理」の説明を終えます。最後に、この節の要点を振り返っておきます。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="G = \pi_1(X, x_0)" /> は、普遍被覆空間に、単純推移的に作用する（Lemma 7.3-1）。</li>
                    <li>基点つきの弧状連結な被覆空間の同型類は、<InlineMath math="G" /> の部分群と一対一に対応する。部分群 <InlineMath math="H" /> に対応する被覆空間は、普遍被覆空間の商 <InlineMath math="\tilde{X}/H" /> である（Theorem 7.3-1）。</li>
                    <li>葉の数は指数、正規被覆は正規部分群に対応し、被覆変換群は <InlineMath math="G/H" /> である（Corollary 7.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
