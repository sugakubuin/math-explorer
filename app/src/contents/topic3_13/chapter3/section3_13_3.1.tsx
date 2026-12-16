import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function FundamentalGroupOfCircle() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Chapter 2 では基本群を定義しましたが、実際に計算できた例は、凸集合のような自明な場合だけです。この節では、最初の本格的な計算として、円周 <InlineMath math="S^1" /> の基本群が整数群 <InlineMath math="\mathbb{Z}" /> であることを示します。鍵になるのは、数直線 <InlineMath math="\mathbb{R}" /> を円周に巻き付ける写像と、円周上の道を数直線上の道に「巻きほどく」持ち上げです。この考え方は、Chapter 6 で一般の被覆空間に拡張されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円周の持ち上げと巻き数</h2>

            <p className="leading-relaxed">
                円周 <InlineMath math="S^1 = \{z \in \mathbb{C} : |z| = 1\}" /> は、数直線を長さ 1 ごとに巻き付けたものとみなせます。この巻き付けを、次の写像で表します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (指数写像)">
                <p>連続写像 <InlineMath math="p : \mathbb{R} \to S^1" /> を</p>
                <BlockMath math="p(t) = e^{2\pi i t}" />
                <p>で定め、<b>指数写像</b>という。<InlineMath math="p(s + t) = p(s)p(t)" /> が成り立ち、<InlineMath math="p(t) = 1" /> となるのは、<InlineMath math="t \in \mathbb{Z}" /> のときに限る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (指数写像の値)">
                <p><InlineMath math="p(0) = 1" />、<InlineMath math="p(1/4) = i" />、<InlineMath math="p(1/2) = -1" />、<InlineMath math="p(1) = 1" /> である。逆像は <InlineMath math="p^{-1}(1) = \mathbb{Z}" />、<InlineMath math="p^{-1}(-1) = \mathbb{Z} + 1/2" /> で、一般に <InlineMath math="p(t + n) = p(t)" />（<InlineMath math="n \in \mathbb{Z}" />）が成り立つ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円周上の道を、数直線上の道に「持ち上げる」ことができれば、巻き数を終点の座標として読み取れます。次の補題は、その存在と一意性を述べます。証明は、円周の小さな弧の上では、偏角（対数）が連続に定まることを使う初等的なものです。
            </p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (指数写像による持ち上げ)">
                <p>(1) 連続写像 <InlineMath math="F : I \times I \to S^1" /> と、<InlineMath math="p(t_0) = F(0, 0)" /> を満たす <InlineMath math="t_0 \in \mathbb{R}" /> に対し、</p>
                <BlockMath math="p \circ \tilde{F} = F, \qquad \tilde{F}(0, 0) = t_0" />
                <p>を満たす連続写像 <InlineMath math="\tilde{F} : I \times I \to \mathbb{R}" /> が、ただ 1 つ存在する。</p>
                <p>(2) 道 <InlineMath math="\gamma : I \to S^1" /> と、<InlineMath math="p(t_0) = \gamma(0)" /> を満たす <InlineMath math="t_0 \in \mathbb{R}" /> に対し、</p>
                <BlockMath math="p \circ \tilde{\gamma} = \gamma, \qquad \tilde{\gamma}(0) = t_0" />
                <p>を満たす道 <InlineMath math="\tilde{\gamma} : I \to \mathbb{R}" /> が、ただ 1 つ存在する。<InlineMath math="\tilde{F}, \tilde{\gamma}" /> を、それぞれ <InlineMath math="F, \gamma" /> の<b>持ち上げ（lift）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一意性：2 つの持ち上げ <InlineMath math="\tilde{F}_1, \tilde{F}_2" /> に対し、<InlineMath math="p(\tilde{F}_1) = p(\tilde{F}_2)" /> より、連続関数 <InlineMath math="\tilde{F}_1 - \tilde{F}_2" /> は整数値をとる。<InlineMath math="I \times I" /> は連結であるから、これは定数で、<InlineMath math="(0, 0)" /> での値は <InlineMath math="0" /> であるから、<InlineMath math="\tilde{F}_1 = \tilde{F}_2" /> である。(2) の一意性も、<InlineMath math="I" /> の連結性から同様に従う。</p>
                <p className="mt-4">存在：<InlineMath math="S^1 \setminus \{-1\}" /> から <InlineMath math="(-1/2, 1/2)" /> への連続写像 <InlineMath math="L" /> を、偏角の主値により <InlineMath math="L(e^{i\theta}) = \theta/(2\pi)" />（<InlineMath math="-\pi < \theta < \pi" />）と定めると、<InlineMath math="p(L(w)) = w" /> である。<InlineMath math="F" /> は <InlineMath math="I \times I" /> 上で一様連続であるから、ある <InlineMath math="N" /> について、<InlineMath math="|t - t'| \leqq 1/N" /> ならば、すべての <InlineMath math="s" /> で <InlineMath math="|F(t, s) - F(t', s)| < 2" /> となる。<InlineMath math="t_k = k/N" /> とおく。このとき、<InlineMath math="w = F(t, s)/F(t_{k-1}, s)" /> は <InlineMath math="|w - 1| = |F(t, s) - F(t_{k-1}, s)| < 2" /> を満たすから <InlineMath math="w \neq -1" /> である。</p>
                <p className="mt-4">まず、<InlineMath math="s \mapsto F(0, s)" /> の持ち上げ <InlineMath math="\delta : I \to \mathbb{R}" /> を、同じ方法で 1 変数について構成する。すなわち、一様連続性から <InlineMath math="s_j = j/M" /> を、隣り合う点で <InlineMath math="|F(0, s) - F(0, s_{j-1})| < 2" /> となるようにとり、<InlineMath math="\delta(0) = t_0" />、<InlineMath math="s \in [s_{j-1}, s_j]" /> で <InlineMath math="\delta(s) = \delta(s_{j-1}) + L\bigl(F(0, s)/F(0, s_{j-1})\bigr)" /> と定める。そして、<InlineMath math="k = 1, \ldots, N" /> について、<InlineMath math="t \in [t_{k-1}, t_k]" /> で帰納的に</p>
                <BlockMath math="\begin{aligned} \tilde{F}(t, s) &= \tilde{F}(t_{k-1}, s) + L\!\left(\frac{F(t, s)}{F(t_{k-1}, s)}\right), \\ \tilde{F}(0, s) &= \delta(s) \end{aligned}" />
                <p>と定める。帰納法の仮定 <InlineMath math="p(\tilde{F}(t_{k-1}, s)) = F(t_{k-1}, s)" /> から、<InlineMath math="p(\tilde{F}(t, s)) = F(t_{k-1}, s) \cdot F(t, s)/F(t_{k-1}, s) = F(t, s)" /> である。<InlineMath math="t = t_k" /> で次の区間の式に入れても <InlineMath math="L(1) = 0" /> であるから、値が一致する。各 <InlineMath math="k" /> について <InlineMath math="s \mapsto \tilde{F}(t_k, s)" /> は連続な関数の和であるから連続で、各帯 <InlineMath math="[t_{k-1}, t_k] \times I" /> 上で <InlineMath math="\tilde{F}" /> は連続である。これらを貼り合わせて、<InlineMath math="\tilde{F}" /> は <InlineMath math="I \times I" /> 上で連続になる。<InlineMath math="\tilde{F}(0, 0) = \delta(0) = t_0" /> である。</p>
                <p className="mt-4">(2) の存在：<InlineMath math="F(t, s) = \gamma(t)" /> に (1) を適用し、<InlineMath math="\tilde{\gamma}(t) = \tilde{F}(t, 0)" /> とおく。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                持ち上げの終点と始点の差は、円周上の道が数直線上で何周分進んだかを表します。始点と終点が同じ道（閉じた道）では、その差は整数になります。
            </p>

            <ContentBox type="definition" title="Definition 3.1-2 (巻き数)">
                <p><InlineMath math="S^1" /> の閉じた道 <InlineMath math="\gamma : I \to S^1" />（<InlineMath math="\gamma(0) = \gamma(1)" />）と、その持ち上げ <InlineMath math="\tilde{\gamma}" /> に対し、</p>
                <BlockMath math="\deg \gamma = \tilde{\gamma}(1) - \tilde{\gamma}(0)" />
                <p>を、<InlineMath math="\gamma" /> の<b>巻き数（winding number、写像次数 degree）</b>という。<InlineMath math="p(\tilde{\gamma}(1)) = p(\tilde{\gamma}(0))" /> であるから <InlineMath math="\deg \gamma \in \mathbb{Z}" /> で、別の持ち上げは <InlineMath math="\tilde{\gamma} + m" />（<InlineMath math="m \in \mathbb{Z}" />）の形であるから、巻き数は持ち上げの選び方によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (巻き数の計算)">
                <p><InlineMath math="\gamma_n(t) = e^{2\pi i n t}" /> は、<InlineMath math="\tilde{\gamma}_n(t) = nt" /> と持ち上げられる（<InlineMath math="p(nt) = \gamma_n(t)" />、<InlineMath math="\tilde{\gamma}_n(0) = 0" />）から、<InlineMath math="\deg \gamma_n = n" /> である。また、<InlineMath math="\gamma(t) = e^{2\pi i (t^2 + t)}" /> は <InlineMath math="\tilde{\gamma}(t) = t^2 + t" /> と持ち上げられて、<InlineMath math="\deg \gamma = 2" /> である。閉じた道 <InlineMath math="\gamma" /> の逆道 <InlineMath math="\bar{\gamma}" /> は、<InlineMath math="p(\tilde{\gamma}(1 - t)) = \gamma(1 - t)" /> により <InlineMath math="t \mapsto \tilde{\gamma}(1 - t)" /> を持ち上げにもつから、<InlineMath math="\deg \bar{\gamma} = \tilde{\gamma}(0) - \tilde{\gamma}(1) = -\deg \gamma" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>道 <InlineMath math="\gamma(t)=e^{2\pi i(t^2+t)}" /> の持ち上げ <InlineMath math="\tilde{\gamma}(t)=t^2+t" />。</>}>
                <Fig3_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円周の基本群の計算</h2>

            <p className="leading-relaxed">
                Lemma 3.1-1 を使って、基点 <InlineMath math="1 \in S^1" /> のループに、巻き数を対応させる写像 <InlineMath math="\pi_1(S^1, 1) \to \mathbb{Z}" /> が、群の同型であることを示します。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 3.1-1 (<InlineMath math="\pi_1(S^1, 1) \cong \mathbb{Z}" />)</span>}>
                <p>円周の基本群について、巻き数を対応させる写像</p>
                <BlockMath math="\Phi : \pi_1(S^1, 1) \to \mathbb{Z}, \qquad \Phi([\gamma]) = \deg \gamma" />
                <p>は、群の同型写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各ループ <InlineMath math="\gamma" /> の、<InlineMath math="0" /> から出発する持ち上げを <InlineMath math="\tilde{\gamma}" /> とすると、<InlineMath math="\Phi([\gamma]) = \tilde{\gamma}(1)" /> である。</p>
                <p className="mt-4">well-defined：<InlineMath math="F" /> を、<InlineMath math="\gamma" /> から <InlineMath math="\gamma'" /> への道ホモトピーとし、<InlineMath math="\tilde{F}" /> を <InlineMath math="\tilde{F}(0, 0) = 0" /> の持ち上げ（Lemma 3.1-1 (1)）とする。<InlineMath math="p(\tilde{F}(0, s)) = F(0, s) = 1" /> より、<InlineMath math="s \mapsto \tilde{F}(0, s)" /> は連続な整数値関数で、<InlineMath math="\tilde{F}(0, 0) = 0" /> から恒等的に <InlineMath math="0" /> である。同様に <InlineMath math="s \mapsto \tilde{F}(1, s)" /> も定数である。一意性により、<InlineMath math="\tilde{F}(\cdot, 0) = \tilde{\gamma}" />、<InlineMath math="\tilde{F}(\cdot, 1) = \tilde{\gamma}'" /> であるから、<InlineMath math="\tilde{\gamma}(1) = \tilde{F}(1, 0) = \tilde{F}(1, 1) = \tilde{\gamma}'(1)" /> である。</p>
                <p className="mt-4">準同型性：ループ <InlineMath math="\gamma, \delta" /> の持ち上げ <InlineMath math="\tilde{\gamma}, \tilde{\delta}" />（<InlineMath math="0" /> から出発）に対し、</p>
                <BlockMath math="\varepsilon(t) = \begin{cases} \tilde{\gamma}(2t) & (0 \leqq t \leqq 1/2), \\ \tilde{\gamma}(1) + \tilde{\delta}(2t - 1) & (1/2 \leqq t \leqq 1) \end{cases}" />
                <p>は連続で（<InlineMath math="t = 1/2" /> で <InlineMath math="\tilde{\gamma}(1) + \tilde{\delta}(0) = \tilde{\gamma}(1)" />）、<InlineMath math="p(\tilde{\gamma}(1)) = \gamma(1) = 1" /> により <InlineMath math="p \circ \varepsilon = \gamma * \delta" /> を満たし、<InlineMath math="\varepsilon(0) = 0" /> である。よって <InlineMath math="\varepsilon" /> は <InlineMath math="\gamma * \delta" /> の持ち上げで、<InlineMath math="\Phi([\gamma][\delta]) = \varepsilon(1) = \tilde{\gamma}(1) + \tilde{\delta}(1) = \Phi([\gamma]) + \Phi([\delta])" /> である。</p>
                <p className="mt-4">全射性：Example 3.1-2 により <InlineMath math="\Phi([\gamma_n]) = n" /> である。</p>
                <p className="mt-4">単射性：<InlineMath math="\Phi([\gamma]) = 0" /> とする。このとき <InlineMath math="\tilde{\gamma}(1) = 0" /> で、<InlineMath math="\tilde{\gamma}" /> は <InlineMath math="\mathbb{R}" /> の中の <InlineMath math="0" /> を基点とするループである。</p>
                <BlockMath math="F(t, s) = p\bigl((1 - s)\tilde{\gamma}(t)\bigr)" />
                <p>は連続で、<InlineMath math="F(t, 0) = \gamma(t)" />、<InlineMath math="F(t, 1) = 1" />、<InlineMath math="F(0, s) = F(1, s) = p(0) = 1" /> を満たすから、<InlineMath math="\gamma \simeq_p c_1" /> である。したがって <InlineMath math="\Phi" /> の核は自明で単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (ループの積の計算)">
                <p>Theorem 3.1-1 により、<InlineMath math="[\gamma_m][\gamma_n] = [\gamma_{m+n}]" /> である。たとえば、反時計回りに 2 周してから時計回りに 1 周するループ <InlineMath math="\gamma_2 * \gamma_{-1}" /> の巻き数は <InlineMath math="2 + (-1) = 1" /> で、反時計回りに 1 周するループ <InlineMath math="\gamma_1" /> と道ホモトピックである。一方、<InlineMath math="\gamma_1 * \gamma_{-1}" /> の巻き数は <InlineMath math="0" /> であるから、定値ループ <InlineMath math="c_1" /> と道ホモトピックである（Proposition 2.2-2 (4) とも整合する）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基本群が <InlineMath math="\mathbb{Z}" /> であるという事実から、Chapter 1 で予告した「円周は可縮でない」ことがただちに従います。
            </p>

            <ContentBox type="corollary" title="Corollary 3.1-1 (円周は単連結でも可縮でもない)">
                <p><InlineMath math="S^1" /> は単連結ではなく、可縮でもない。したがって、<InlineMath math="S^1" /> は 1 点とホモトピー同値でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-1 により <InlineMath math="\pi_1(S^1, 1) \cong \mathbb{Z}" /> は自明群でないから、<InlineMath math="S^1" /> は単連結でない。可縮空間は単連結であるから（Proposition 2.3-2）、<InlineMath math="S^1" /> は可縮でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (穴あき平面と円環の基本群)">
                <p>Example 2.3-2 により、<InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> と円環 <InlineMath math="A = \{1 \leqq |z| \leqq 2\}" /> は <InlineMath math="S^1" /> とホモトピー同値であるから、基本群は <InlineMath math="\mathbb{Z}" /> である。同様に、穴あき円板 <InlineMath math="D^2 \setminus \{0\}" /> や中実トーラス <InlineMath math="D^2 \times S^1" /> も、Example 1.3-3 により <InlineMath math="S^1" /> と同じホモトピー型をもち、基本群は <InlineMath math="\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="巻き数と複素積分">
                <p>巻き数は、複素解析の周回積分とも結びついています。原点を通らない閉曲線 <InlineMath math="\gamma" /> に対し、<InlineMath math="\dfrac{1}{2\pi i}\displaystyle\oint_\gamma \dfrac{dz}{z}" /> は、<InlineMath math="\gamma/|\gamma|" /> の巻き数と一致します。ここで示した持ち上げによる定義は、微分可能性を仮定せず、連続な道に対して巻き数が定まる点が特徴です。この考え方は、Chapter 6 で、一般の被覆空間の道の持ち上げ（Theorem 6.2-1）に拡張されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「円周の基本群」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「代数学の基本定理」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数写像 <InlineMath math="p(t) = e^{2\pi i t}" /> による持ち上げは、存在し、始点を指定すれば一意である（Lemma 3.1-1）。</li>
                    <li>円周の閉じた道の巻き数は、持ち上げの終点と始点の差で、整数である（Definition 3.1-2）。</li>
                    <li>巻き数を対応させる写像は、群同型 <InlineMath math="\pi_1(S^1, 1) \cong \mathbb{Z}" /> を与える（Theorem 3.1-1）。</li>
                    <li>円周は単連結でも可縮でもなく、穴あき平面や円環の基本群も <InlineMath math="\mathbb{Z}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
