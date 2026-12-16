import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function DeckTransformationGroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                被覆空間 <InlineMath math="E" /> には、ファイバーの点を入れ替えるような、自己同相写像が存在することがあります。例えば、指数写像 <InlineMath math="\mathbb{R} \to S^1" /> には、平行移動 <InlineMath math="t \mapsto t + n" /> があります。この節では、このような被覆変換のなす群を定義し、その構造が、底空間の基本群の部分群の言葉で完全に決まることを示します。以下、被覆空間 <InlineMath math="E" /> は、弧状連結かつ局所弧状連結であるとします（底空間 <InlineMath math="X" /> が局所弧状連結ならば、<InlineMath math="p" /> は局所同相であるから、<InlineMath math="E" /> も局所弧状連結です）。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆変換と正規被覆</h2>

            <p className="leading-relaxed">
                被覆写像 <InlineMath math="p" /> を保つ自己同相写像を、被覆変換といいます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-1 (被覆変換群)">
                <p>被覆写像 <InlineMath math="p : E \to X" /> に対し、同相写像 <InlineMath math="\varphi : E \to E" /> で、</p>
                <BlockMath math="p \circ \varphi = p" />
                <p>を満たすものを、<b>被覆変換（deck transformation）</b>という。被覆変換全体は、写像の合成について群をなし、これを<b>被覆変換群（deck transformation group）</b>といい、<InlineMath math="\mathrm{Deck}(p)" /> または <InlineMath math="\mathrm{Aut}(E/X)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.1-1 (<InlineMath math="\mathbb{R} \to S^1" /> の被覆変換群)</span>}>
                <p>指数写像 <InlineMath math="p : \mathbb{R} \to S^1" /> について、平行移動 <InlineMath math="\tau_n(t) = t + n" />（<InlineMath math="n \in \mathbb{Z}" />）は、<InlineMath math="p \circ \tau_n = p" /> を満たす同相写像である。したがって <InlineMath math="\mathbb{Z} \to \mathrm{Deck}(p)" />、<InlineMath math="n \mapsto \tau_n" /> は単射準同型である。これが全射であることは、Proposition 7.1-1 から従う。<InlineMath math="\varphi \in \mathrm{Deck}(p)" /> が <InlineMath math="\varphi(0) = n" /> を満たすとき、<InlineMath math="\varphi" /> と <InlineMath math="\tau_n" /> は <InlineMath math="p" /> の持ち上げで、<InlineMath math="0" /> での値が等しいから、一致する。よって <InlineMath math="\mathrm{Deck}(p) \cong \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                被覆変換は、ファイバーの 1 点での値で決まります。このため、不動点をもつ被覆変換は、恒等写像に限ります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (被覆変換の一意性)">
                <p><InlineMath math="p : E \to X" /> を被覆写像とし、<InlineMath math="\varphi_1, \varphi_2 \in \mathrm{Deck}(p)" /> が、ある点 <InlineMath math="e \in E" /> で <InlineMath math="\varphi_1(e) = \varphi_2(e)" /> を満たすならば、<InlineMath math="\varphi_1 = \varphi_2" /> である。特に、不動点をもつ被覆変換は、恒等写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_1, \varphi_2" /> は、ともに <InlineMath math="p : E \to X" /> の持ち上げ（<InlineMath math="p \circ \varphi_i = p" />）である。<InlineMath math="E" /> は連結で、1 点で値が等しいから、Lemma 6.2-1 により <InlineMath math="\varphi_1 = \varphi_2" /> である。後半は、<InlineMath math="\varphi_2 = \mathrm{id}" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-2 (有限な被覆変換群)">
                <p><InlineMath math="p_n : S^1 \to S^1" />、<InlineMath math="z \mapsto z^n" /> について、回転 <InlineMath math="\rho_k(z) = e^{2\pi i k/n} z" />（<InlineMath math="k = 0, \ldots, n - 1" />）は、<InlineMath math="p_n \circ \rho_k = p_n" /> を満たす。ファイバー <InlineMath math="p_n^{-1}(1) = \{e^{2\pi i k/n}\}" /> の各点は、<InlineMath math="\rho_k(1)" /> として得られるから、Proposition 7.1-1 により、<InlineMath math="\mathrm{Deck}(p_n) = \{\rho_k\} \cong \mathbb{Z}/n\mathbb{Z}" /> である。<InlineMath math="p : S^m \to \mathbb{R}P^m" /> では、対蹠写像 <InlineMath math="x \mapsto -x" /> が被覆変換で、<InlineMath math="\mathrm{Deck}(p) = \{\mathrm{id}, -\mathrm{id}\} \cong \mathbb{Z}/2\mathbb{Z}" /> である（ファイバーは 2 点）。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="p_3:S^1\to S^1,\,z\mapsto z^3" /> と被覆変換 <InlineMath math="\rho_k" />。</>}>
                <Fig7_1_1 />
            </Figure>

            <p className="leading-relaxed">
                上の例では、被覆変換群が、ファイバーの点をすべて入れ替えています。このような被覆を、正規被覆といいます。
            </p>

            <ContentBox type="definition" title="Definition 7.1-2 (正規被覆)">
                <p>被覆写像 <InlineMath math="p : E \to X" /> が<b>正規被覆（normal covering）</b>、または<b>ガロア被覆</b>であるとは、<InlineMath math="\mathrm{Deck}(p)" /> が、各ファイバー上に推移的に作用すること、すなわち、<InlineMath math="p(e) = p(e')" /> を満たす任意の <InlineMath math="e, e' \in E" /> に対し、<InlineMath math="\varphi(e) = e'" /> を満たす <InlineMath math="\varphi \in \mathrm{Deck}(p)" /> が存在することをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-3 (正規被覆の例)">
                <p>Example 7.1-1 と Example 7.1-2 の被覆 <InlineMath math="\mathbb{R} \to S^1" />、<InlineMath math="p_n" />、<InlineMath math="S^m \to \mathbb{R}P^m" /> は、いずれも正規被覆である。<InlineMath math="\mathbb{R} \to S^1" /> では、<InlineMath math="p(s) = p(t)" /> ならば <InlineMath math="s - t \in \mathbb{Z}" /> で、<InlineMath math="\tau_{s - t}(t) = s" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆変換群の決定</h2>

            <p className="leading-relaxed">
                被覆変換が存在する条件は、基本群の言葉で完全に記述されます。ファイバーの点 <InlineMath math="e \in E" /> と、<InlineMath math="x_0 = p(e)" /> を基点とするループ <InlineMath math="\gamma" /> に対し、<InlineMath math="\gamma" /> の <InlineMath math="e" /> を始点とする持ち上げの終点を、<InlineMath math="e \cdot [\gamma]" /> と書きます。これは Corollary 6.2-1 により、<InlineMath math="[\gamma]" /> のみで決まり、<InlineMath math="(e \cdot [\gamma]) \cdot [\delta] = e \cdot [\gamma * \delta]" /> を満たします（持ち上げを続けるだけです）。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (被覆変換の存在条件)">
                <p><InlineMath math="p : E \to X" /> を被覆写像とし、<InlineMath math="E" /> は弧状連結かつ局所弧状連結であるとする。<InlineMath math="e_0, e_1 \in p^{-1}(x_0)" /> とする。このとき、<InlineMath math="\varphi(e_0) = e_1" /> を満たす被覆変換 <InlineMath math="\varphi" /> が存在するための必要十分条件は、次が成り立つことである。</p>
                <BlockMath math="p_*\pi_1(E, e_0) = p_*\pi_1(E, e_1)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>必要性。</b> <InlineMath math="\varphi" /> は同相写像であるから、<InlineMath math="\varphi_*\pi_1(E, e_0) = \pi_1(E, e_1)" /> である（Corollary 2.3-1）。<InlineMath math="p \circ \varphi = p" /> であるから、<InlineMath math="p_*\pi_1(E, e_1) = p_*\varphi_*\pi_1(E, e_0) = p_*\pi_1(E, e_0)" /> である。</p>
                <p className="mt-4"><b>十分性。</b> 仮定より <InlineMath math="E" /> は弧状連結かつ局所弧状連結であるから、Theorem 6.3-1 を、<InlineMath math="Y = E" />、<InlineMath math="f = p" /> に適用できる。条件より <InlineMath math="p_*\pi_1(E, e_0) \subset p_*\pi_1(E, e_1)" /> であるから、<InlineMath math="p \circ \varphi = p" />、<InlineMath math="\varphi(e_0) = e_1" /> を満たす連続写像 <InlineMath math="\varphi : E \to E" /> が存在する。同様に、<InlineMath math="p \circ \psi = p" />、<InlineMath math="\psi(e_1) = e_0" /> を満たす <InlineMath math="\psi" /> が存在する。<InlineMath math="\psi \circ \varphi" /> と <InlineMath math="\mathrm{id}_E" /> は、ともに <InlineMath math="p" /> の持ち上げで、<InlineMath math="e_0" /> で値が等しいから、Proposition 7.1-1 の証明と同様に <InlineMath math="\psi \circ \varphi = \mathrm{id}" /> である。同様に <InlineMath math="\varphi \circ \psi = \mathrm{id}" /> で、<InlineMath math="\varphi" /> は同相写像で、被覆変換である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 7.1-1 の条件を、<InlineMath math="\pi_1(X, x_0)" /> の部分群の言葉に翻訳して、被覆変換群を決定します。<InlineMath math="H" /> の正規化群 <InlineMath math="N(H) = \{g : gHg^{-1} = H\}" /> は、<InlineMath math="H" /> を正規部分群として含む最大の部分群です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.1-2 (被覆変換群の構造)">
                <p><InlineMath math="p : E \to X" /> を被覆写像、<InlineMath math="p(e_0) = x_0" />、<InlineMath math="H = p_*\pi_1(E, e_0)" /> とし、<InlineMath math="N(H)" /> を、<InlineMath math="\pi_1(X, x_0)" /> における <InlineMath math="H" /> の正規化群とする。このとき、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{Deck}(p) \cong N(H) / H" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="p" /> が正規被覆であるための必要十分条件は、<InlineMath math="H" /> が <InlineMath math="\pi_1(X, x_0)" /> の正規部分群であることである。このとき、<InlineMath math="\mathrm{Deck}(p) \cong \pi_1(X, x_0) / H" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = \pi_1(X, x_0)" /> とおく。まず、<InlineMath math="g = [\gamma] \in G" /> に対し、<InlineMath math="e_1 = e_0 \cdot g" /> とおくと、</p>
                <BlockMath math="p_*\pi_1(E, e_1) = g^{-1} H g" />
                <p>であることを示す。<InlineMath math="\gamma" /> の持ち上げを <InlineMath math="\tilde{\gamma}" />（<InlineMath math="e_0 \to e_1" />）とする。<InlineMath math="e_1" /> のループ <InlineMath math="\lambda" /> に対し、<InlineMath math="\tilde{\gamma} * \lambda * \bar{\tilde{\gamma}}" /> は <InlineMath math="e_0" /> のループで、その像は <InlineMath math="\gamma * (p \circ \lambda) * \bar{\gamma}" /> であるから、<InlineMath math="g\,[p \circ \lambda]\,g^{-1} \in H" /> である。逆に、<InlineMath math="h \in H" /> から <InlineMath math="e_0" /> のループ <InlineMath math="\mu" />（<InlineMath math="[p \circ \mu] = h" />）をとると、<InlineMath math="\bar{\tilde{\gamma}} * \mu * \tilde{\gamma}" /> は <InlineMath math="e_1" /> のループで、その像の類は <InlineMath math="g^{-1} h g" /> である。したがって上式が成り立つ。</p>
                <p className="mt-4">Theorem 7.1-1 により、<InlineMath math="e_0 \cdot g" /> に <InlineMath math="e_0" /> を送る被覆変換 <InlineMath math="\varphi" /> が存在するための条件は <InlineMath math="g^{-1}Hg = H" />、すなわち <InlineMath math="g \in N(H)" /> である。そのとき、<InlineMath math="\varphi_g" /> を、<InlineMath math="\varphi_g(e_0) = e_0 \cdot g" /> を満たす被覆変換とする（Proposition 7.1-1 により一意）。</p>
                <p className="mt-4"><b>準同型性。</b> 被覆変換は持ち上げを保つ。すなわち、<InlineMath math="\varphi(e \cdot g') = \varphi(e) \cdot g'" />（<InlineMath math="\varphi \circ \tilde{\delta}" /> が <InlineMath math="\delta" /> の持ち上げであるから）。したがって、<InlineMath math="\varphi_g \circ \varphi_{g'}(e_0) = \varphi_g(e_0 \cdot g') = \varphi_g(e_0) \cdot g' = (e_0 \cdot g) \cdot g' = e_0 \cdot (gg') = \varphi_{gg'}(e_0)" /> で、Proposition 7.1-1 により <InlineMath math="\varphi_g \circ \varphi_{g'} = \varphi_{gg'}" /> である。したがって <InlineMath math="\Psi : N(H) \to \mathrm{Deck}(p)" />、<InlineMath math="g \mapsto \varphi_g" /> は準同型である。</p>
                <p className="mt-4"><b>全射性。</b> <InlineMath math="\varphi \in \mathrm{Deck}(p)" /> とし、<InlineMath math="e_0" /> から <InlineMath math="\varphi(e_0)" /> への道 <InlineMath math="\tilde{\gamma}" /> をとる。<InlineMath math="p \circ \tilde{\gamma}" /> は <InlineMath math="x_0" /> のループで、<InlineMath math="g = [p \circ \tilde{\gamma}]" /> とすると、<InlineMath math="\varphi(e_0) = e_0 \cdot g" /> である。<InlineMath math="\varphi" /> が存在するから、Theorem 7.1-1 により <InlineMath math="g \in N(H)" /> で、<InlineMath math="\varphi = \varphi_g" /> である。</p>
                <p className="mt-4"><b>核。</b> <InlineMath math="\varphi_g = \mathrm{id}" /> は <InlineMath math="e_0 \cdot g = e_0" /> と同値で、これは <InlineMath math="g" /> の代表ループの持ち上げが閉じること、すなわち <InlineMath math="g \in H" /> と同値である。したがって <InlineMath math="\ker \Psi = H" /> で、(1) が成り立つ。</p>
                <p className="mt-4"><b>(2)</b> <InlineMath math="p" /> が正規被覆であることは、各 <InlineMath math="g \in G" /> に対し、<InlineMath math="e_0" /> を <InlineMath math="e_0 \cdot g" /> に送る被覆変換が存在することと同値である（ファイバーの点はすべて <InlineMath math="e_0 \cdot g" /> の形で、Theorem 6.2-3 の証明による）。上により、これは任意の <InlineMath math="g \in G" /> について <InlineMath math="g \in N(H)" />、すなわち <InlineMath math="N(H) = G" />、すなわち <InlineMath math="H" /> が正規部分群であることと同値である。このとき <InlineMath math="\mathrm{Deck}(p) \cong G/H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.1-4 (被覆変換群の計算)">
                <p><InlineMath math="p_n : S^1 \to S^1" /> では、<InlineMath math="H = n\mathbb{Z} \subset \mathbb{Z} = \pi_1(S^1)" /> は <InlineMath math="\mathbb{Z}" /> が可換であるから正規で、<InlineMath math="\mathrm{Deck}(p_n) \cong \mathbb{Z}/n\mathbb{Z}" /> である（Example 7.1-2 と一致）。<InlineMath math="\mathbb{R} \to S^1" /> では <InlineMath math="H = 1" /> で <InlineMath math="\mathrm{Deck} \cong \mathbb{Z}" />、<InlineMath math="S^m \to \mathbb{R}P^m" /> では <InlineMath math="H = 1" />、<InlineMath math="\pi_1(\mathbb{R}P^m) = \mathbb{Z}/2\mathbb{Z}" /> で <InlineMath math="\mathrm{Deck} \cong \mathbb{Z}/2\mathbb{Z}" /> である（<InlineMath math="m \geqq 2" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="正規でない被覆">
                <p>基本群が非可換な空間では、正規でない被覆が現れます。例えば、8 の字（<InlineMath math="\pi_1 = F_2" />）の 3 重被覆に対応する指数 3 の部分群 <InlineMath math="H \subset F_2" /> は、正規とは限りません。<InlineMath math="H" /> が正規でなければ、<InlineMath math="N(H) 
e F_2" /> で、Theorem 7.1-2 により、ファイバーのすべての点を入れ替える被覆変換はありません。被覆変換群の位数は、一般に葉の数以下で、等しくなるのが正規被覆です。体論で、ガロア拡大の自己同型群の位数が拡大次数に等しいことと、並行しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「被覆変換群」について見てきました。最後に、要点をまとめておきます。次の §7.2 では「普遍被覆空間」を扱います。
            </p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>被覆変換 <InlineMath math="\varphi" />（<InlineMath math="p \circ \varphi = p" />）全体は群 <InlineMath math="\mathrm{Deck}(p)" /> をなし、1 点での値で決まる（Definition 7.1-1、Proposition 7.1-1）。</li>
                    <li><InlineMath math="e_0" /> を <InlineMath math="e_1" /> に送る被覆変換の存在は、<InlineMath math="p_*\pi_1(E, e_0) = p_*\pi_1(E, e_1)" /> と同値である（Theorem 7.1-1）。</li>
                    <li><InlineMath math="\mathrm{Deck}(p) \cong N(H)/H" /> で、正規被覆は <InlineMath math="H" /> が正規部分群であることと同値である（Theorem 7.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
