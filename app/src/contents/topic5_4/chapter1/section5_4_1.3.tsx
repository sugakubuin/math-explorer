import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HodgeDecompositionTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ベクトル解析の「ヘルムホルツの分解」（3-1 ベクトル解析 §7.4）では、<InlineMath math="\mathbb{R}^3" /> の滑らかなベクトル場を、勾配場と回転場の和に分解しました。領域が単連結でなければ、さらに「勾配でも回転でもない部分」が現れます。ホッジ分解定理は、これを、閉じたリーマン多様体上の微分形式に拡張したものです。各 <InlineMath math="k" /> 形式は、調和形式、完全形式、余完全（よかんぜん）形式の 3 つの部分の和に、ただ 1 通りに分解されます。</p>

            <p className="leading-relaxed">この節では、まず、前提科目の楕円型作用素の一般論を使って、この分解定理を証明します。次に、分解の道具である調和射影とグリーン作用素を定義し、その基本性質を調べます。最後に、分解の応用として、方程式 <InlineMath math="d\beta = \alpha" /> の可解性（と、最小ノルムの解）と、ポアンカレ双対性（ベッチ数の対称性）を導きます。前の節では、<InlineMath math="\mathcal{H}^k" /> の次元が有限かどうかを示していませんでしたが、それも、この節の最初の補題で得られます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホッジ分解定理</h2>

            <p className="leading-relaxed">出発点は、閉多様体上の楕円型作用素について、すでに学んだ次の事実です。ホッジ＝ラプラシアンは、各次数で楕円型で（4-7 微分幾何II の Proposition 9.1-2）、形式的に自己随伴です（Proposition 1.2-1 (2)）。したがって、4-7 微分幾何II の Proposition 9.2-1 を <InlineMath math="P = \Delta_H" /> に適用できます。</p>

            <ContentBox type="lemma" title={<span>Lemma 1.3-1 (調和形式の有限次元性と <InlineMath math="\Delta_H" /> の像)</span>}>
                <p>閉じた向きづけられたリーマン多様体上で、<InlineMath math="\mathcal{H}^k(M)" /> は有限次元で、<InlineMath math="L^2" /> 直交分解</p>
                <BlockMath math="\Omega^k(M) = \mathcal{H}^k(M) \oplus \Delta_H\bigl(\Omega^k(M)\bigr)" />
                <p>が成り立つ。特に、<InlineMath math="\Delta_H(\Omega^k) = \Omega^k \cap (\mathcal{H}^k)^\perp" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta_H" /> は <InlineMath math="\Omega^k" /> 上の楕円型作用素で、その形式的随伴は <InlineMath math="\Delta_H" /> 自身である。4-7 微分幾何II の Proposition 9.2-1 (1) により、<InlineMath math="\ker\Delta_H = \mathcal{H}^k" /> は有限次元で、滑らかな形式からなる。(2) により、<InlineMath math="\Omega^k = \Delta_H(\Omega^k) \oplus \ker\Delta_H" />（<InlineMath math="L^2" /> 直交）である。像は核の直交補空間に含まれるので、<InlineMath math="\Delta_H(\Omega^k) = \Omega^k \cap (\mathcal{H}^k)^\perp" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 1.3-1 から、定理が従います。直交性は、<InlineMath math="d" /> と <InlineMath math="\delta" /> が随伴であること、<InlineMath math="\mathcal{H}^k" /> が閉かつ余閉であること（Theorem 1.2-1）から得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (ホッジ分解定理)">
                <p>閉じた向きづけられたリーマン多様体 <InlineMath math="M" /> 上で、次の <InlineMath math="L^2" /> 直交分解が成り立つ。</p>
                <BlockMath math="\Omega^k(M) = \mathcal{H}^k(M) \oplus d\Omega^{k-1}(M) \oplus \delta\Omega^{k+1}(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直交性を確かめる。<InlineMath math="h \in \mathcal{H}^k" /> は、<InlineMath math="dh = 0" />、<InlineMath math="\delta h = 0" /> を満たす（Theorem 1.2-1）。<InlineMath math="(h, d\gamma) = (\delta h, \gamma) = 0" />、<InlineMath math="(h, \delta\eta) = (dh, \eta) = 0" /> である。また、<InlineMath math="(d\gamma, \delta\eta) = (dd\gamma, \eta) = 0" /> である。したがって、3 つの部分空間は、互いに直交する。</p>
                <p>和が全体になることを示す。<InlineMath math="\omega \in \Omega^k" /> を任意にとる。Lemma 1.3-1 により、<InlineMath math="\omega = h + \Delta_H\xi" />（<InlineMath math="h \in \mathcal{H}^k" />、<InlineMath math="\xi \in \Omega^k" />）と書ける。<InlineMath math="\Delta_H\xi = d(\delta\xi) + \delta(d\xi)" /> で、<InlineMath math="\delta\xi \in \Omega^{k-1}" />、<InlineMath math="d\xi \in \Omega^{k+1}" /> なので、<InlineMath math="\omega \in \mathcal{H}^k + d\Omega^{k-1} + \delta\Omega^{k+1}" /> である。直交性により、和は直和である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分解の様子を、平坦トーラス上の具体的な 1 形式で確かめます。3 つの成分は、構成から先にわかるように選んでいます。</p>

            <ContentBox type="example" title="Example 1.3-1 (トーラス上の 1 形式の分解)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" />（平坦計量）で、<InlineMath math="a, b" /> を定数、<InlineMath math="f = \sin x\sin y" />、<InlineMath math="g = \cos x" /> として、次の 1 形式を考える。</p>
                <BlockMath math="\alpha = (a + \cos x\sin y)\,dx + (b + \sin x\cos y - \sin x)\,dy" />
                <p><InlineMath math="df = \cos x\sin y\,dx + \sin x\cos y\,dy" />、<InlineMath math="\star dg = -\sin x\,dy" />（<InlineMath math="\star dx = dy" /> による）なので、<InlineMath math="\alpha = (a\,dx + b\,dy) + df + \star dg" /> である。ここで、<InlineMath math="a\,dx + b\,dy \in \mathcal{H}^1" />（Example 1.2-3）、<InlineMath math="df \in d\Omega^0" /> で、<InlineMath math="2" /> 次元では <InlineMath math="\delta = -\star d\star" />（<InlineMath math="k = 2" />）なので、<InlineMath math="\star dg = \delta(-g\,dx \wedge dy) \in \delta\Omega^2" /> である。したがって、Theorem 1.3-1 の分解は、この 3 項である。</p>
                <p>直交性の確認: <InlineMath math="\langle df, \star dg\rangle = -\sin^2x\cos y" /> の積分は <InlineMath math="\displaystyle -\int_0^{2\pi}\sin^2x\,dx\int_0^{2\pi}\cos y\,dy = 0" /> である。<InlineMath math="(a\,dx + b\,dy, df)" /> の被積分関数は、<InlineMath math="a\cos x\sin y + b\sin x\cos y" /> で、積分は <InlineMath math="0" /> である。<InlineMath math="(a\,dx + b\,dy, \star dg) = -b\displaystyle\int\sin x = 0" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和射影とグリーン作用素</h2>

            <p className="leading-relaxed">ホッジ分解を、<InlineMath math="\omega" /> を決まった形で 3 つの部分に分ける写像として、書き直します。そのために、調和部分への射影と、<InlineMath math="\Delta_H" /> の「逆」を導入します。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (調和射影とグリーン作用素)">
                <p><InlineMath math="L^2" /> 直交射影 <InlineMath math="H: \Omega^k \to \mathcal{H}^k" /> を、<b>調和射影（harmonic projection）</b>という。<InlineMath math="\omega \in \Omega^k" /> に対し、<InlineMath math="\Delta_H\eta = \omega - H\omega" /> を満たす <InlineMath math="\eta \in \Omega^k \cap (\mathcal{H}^k)^\perp" /> は、ただ 1 つ存在する（Lemma 1.3-1 と、<InlineMath math="\Delta_H" /> が <InlineMath math="(\mathcal{H}^k)^\perp" /> 上で単射であることによる）。この対応 <InlineMath math="G: \omega \mapsto \eta" /> を、<b>グリーン作用素（Green operator）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-2 (円周とトーラスのグリーン作用素)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> の関数では、<InlineMath math="\Delta_H = -d^2/d\theta^2" /> で、<InlineMath math="\mathcal{H}^0 = " /> 定数である。<InlineMath math="\omega = 2 + \cos\theta + 3\sin2\theta" /> に対し、<InlineMath math="H\omega = 2" />（平均値）である。<InlineMath math="\cos\theta" /> と <InlineMath math="\sin2\theta" /> は <InlineMath math="\Delta_H" /> の固有値 <InlineMath math="1" />、<InlineMath math="4" /> の固有関数なので、<InlineMath math="G\omega = \cos\theta + \tfrac{3}{4}\sin2\theta" /> である。<InlineMath math="\Delta_HG\omega = \cos\theta + 3\sin2\theta = \omega - H\omega" /> である。</p>
                <p>トーラス <InlineMath math="T^n" /> では、<InlineMath math="\Delta_H" /> は成分ごとの <InlineMath math="-\Delta" /> なので、フーリエ展開 <InlineMath math="\displaystyle \omega = \sum_{m \in \mathbb{Z}^n}c_me^{im\cdot x}" />（<InlineMath math="c_m" /> は定数係数の形式）に対し、<InlineMath math="H\omega = c_0" />、<InlineMath math="\displaystyle G\omega = \displaystyle\sum_{m \ne 0}\frac{c_m}{|m|^2}e^{im\cdot x}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">グリーン作用素の基本性質を調べます。(1) は、<InlineMath math="G" /> が、<InlineMath math="d" />、<InlineMath math="\delta" /> のどちらとも可換であることを述べていて、これが後の応用で効きます。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (グリーン作用素の性質)">
                <p>閉じた向きづけられたリーマン多様体上で、次が成り立つ。</p>
                <p>(1) <InlineMath math="dG = Gd" />、<InlineMath math="\delta G = G\delta" /> である。</p>
                <p>(2) <InlineMath math="\mathrm{id} = H + \Delta_HG = H + G\Delta_H" /> である。</p>
                <p>(3) <InlineMath math="H" /> と <InlineMath math="G" /> は、<InlineMath math="L^2" /> 内積について対称である。<InlineMath math="(G\omega, \omega) \ge 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) 前半は <InlineMath math="G" /> の定義による。<InlineMath math="G\Delta_H\omega" /> について、<InlineMath math="\Delta_H\omega \perp \mathcal{H}" /> より <InlineMath math="H\Delta_H\omega = 0" /> で、<InlineMath math="\eta = \omega - H\omega" /> は <InlineMath math="\mathcal{H}^\perp" /> に属し、<InlineMath math="\Delta_H\eta = \Delta_H\omega" /> を満たすので、<InlineMath math="G\Delta_H\omega = \eta = \omega - H\omega" /> である。</p>
                <p>(1) <InlineMath math="\omega \in \Omega^k" /> とする。<InlineMath math="\Delta_H(dG\omega) = d\Delta_HG\omega = d(\omega - H\omega) = d\omega" />（<InlineMath math="dH\omega = 0" />）である。また、<InlineMath math="(dG\omega, h) = (G\omega, \delta h) = 0" />（<InlineMath math="h \in \mathcal{H}^{k+1}" />）なので、<InlineMath math="dG\omega \perp \mathcal{H}^{k+1}" /> である。一方、<InlineMath math="d\omega \perp \mathcal{H}^{k+1}" /> で <InlineMath math="Hd\omega = 0" /> なので、<InlineMath math="G(d\omega)" /> の定義により、<InlineMath math="dG\omega = Gd\omega" /> である。<InlineMath math="\delta" /> も同様である。</p>
                <p>(3) <InlineMath math="G\omega \perp \mathcal{H}" /> より、<InlineMath math="(G\omega, \omega') = (G\omega, H\omega' + \Delta_HG\omega') = (G\omega, \Delta_HG\omega') = (\Delta_HG\omega, G\omega') = (\omega - H\omega, G\omega') = (\omega, G\omega')" /> である。ここで、<InlineMath math="G\omega' \perp \mathcal{H}" /> を使った。<InlineMath math="H" /> は直交射影なので対称である。<InlineMath math="(G\omega, \omega) = (G\omega, \Delta_HG\omega + H\omega) = (G\omega, \Delta_HG\omega) = \|dG\omega\|^2 + \|\delta G\omega\|^2 \ge 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題から、ホッジ分解の各成分が、<InlineMath math="G" /> を使って明示的に書けます。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (ホッジ分解の明示的な表示)">
                <p>すべての <InlineMath math="\omega \in \Omega^k" /> に対し、次が成り立つ。</p>
                <BlockMath math="\omega = H\omega + d(\delta G\omega) + \delta(dG\omega)" />
                <p>右辺の 3 項が、Theorem 1.3-1 の分解の各成分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.3-1 (2) により、<InlineMath math="\omega = H\omega + \Delta_HG\omega = H\omega + d\delta G\omega + \delta dG\omega" /> である。<InlineMath math="H\omega \in \mathcal{H}^k" />、<InlineMath math="d\delta G\omega \in d\Omega^{k-1}" />、<InlineMath math="\delta dG\omega \in \delta\Omega^{k+1}" /> で、Theorem 1.3-1 により、この表示は分解の一意な表示である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">もう 1 つの例として、円周上の 1 形式を、この公式で分解します。</p>

            <ContentBox type="example" title="Example 1.3-3 (円周上の 1 形式の分解)">
                <p><InlineMath math="S^1" /> 上の 1 形式 <InlineMath math="\omega = (3 + \cos\theta)\,d\theta" /> を分解する。<InlineMath math="\mathcal{H}^1 = \mathbb{R}\,d\theta" />（Example 1.2-3 の <InlineMath math="n = 1" />）で、<InlineMath math="H\omega = 3\,d\theta" /> である。<InlineMath math="G\omega = \cos\theta\,d\theta" />（<InlineMath math="\Delta_H = -d^2/d\theta^2" /> で固有値 <InlineMath math="1" />）なので、<InlineMath math="\delta G\omega = -(\cos\theta)' = \sin\theta" /> で、<InlineMath math="d\delta G\omega = \cos\theta\,d\theta" />、<InlineMath math="\delta dG\omega = \delta 0 = 0" />（<InlineMath math="d\omega" /> は <InlineMath math="2" /> 形式で <InlineMath math="S^1" /> では <InlineMath math="0" />）である。したがって、<InlineMath math="\omega = 3\,d\theta + d(\sin\theta)" /> で、余完全の成分は <InlineMath math="0" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">方程式 <InlineMath math="d\beta = \alpha" /> の可解性</h2>

            <p className="leading-relaxed">ホッジ分解は、微分形式の方程式の可解性を、調和形式という有限次元の障害で判定する道具になります。次の定理は、閉形式が完全形式になるための条件を、<InlineMath math="\mathcal{H}^k" /> との直交性として述べ、解を明示的に与えます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (調和形式による可解性の判定)">
                <p>閉じた向きづけられたリーマン多様体上で、次が成り立つ。</p>
                <p>(1) <InlineMath math="\alpha \in \Omega^k" /> に対し、<InlineMath math="\Delta_H\eta = \alpha" /> が解をもつための必要十分条件は、<InlineMath math="\alpha \perp \mathcal{H}^k" /> である。このとき、解の全体は <InlineMath math="G\alpha + \mathcal{H}^k" /> である。</p>
                <p>(2) 閉形式 <InlineMath math="\alpha \in \Omega^k" /> が完全であるための必要十分条件は、<InlineMath math="H\alpha = 0" />（つまり <InlineMath math="\alpha \perp \mathcal{H}^k" />）である。このとき、<InlineMath math="\beta = \delta G\alpha" /> は <InlineMath math="d\beta = \alpha" /> を満たし、<InlineMath math="d\beta = \alpha" /> の解のうち <InlineMath math="L^2" /> ノルムが最小のものである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Delta_H\eta = \alpha" /> なら <InlineMath math="\alpha \in \Delta_H(\Omega^k) = \Omega^k \cap \mathcal{H}^\perp" />（Lemma 1.3-1）である。逆に、<InlineMath math="\alpha \perp \mathcal{H}" /> なら、<InlineMath math="H\alpha = 0" /> で、<InlineMath math="\Delta_HG\alpha = \alpha" /> である。2 つの解の差は <InlineMath math="\ker\Delta_H = \mathcal{H}^k" /> に属する。</p>
                <p>(2) <InlineMath math="d\alpha = 0" /> なら、Proposition 1.3-1 (1) により、<InlineMath math="dG\alpha = Gd\alpha = 0" /> で、Corollary 1.3-1 の第 3 項 <InlineMath math="\delta dG\alpha" /> は <InlineMath math="0" /> である。したがって、<InlineMath math="\alpha = H\alpha + d(\delta G\alpha)" /> で、<InlineMath math="H\alpha = 0" /> なら <InlineMath math="\alpha = d(\delta G\alpha)" /> は完全である。逆に、<InlineMath math="\alpha = d\beta'" /> が完全なら、<InlineMath math="(\alpha, h) = (\beta', \delta h) = 0" />（<InlineMath math="h \in \mathcal{H}^k" />）なので、<InlineMath math="H\alpha = 0" /> である。</p>
                <p>最小性: <InlineMath math="d\beta' = \alpha" /> の任意の解は、<InlineMath math="\beta' = \delta G\alpha + \gamma" />（<InlineMath math="d\gamma = 0" />）と書ける。<InlineMath math="(\delta G\alpha, \gamma) = (G\alpha, d\gamma) = 0" /> なので、<InlineMath math="\|\beta'\|^2 = \|\delta G\alpha\|^2 + \|\gamma\|^2 \ge \|\delta G\alpha\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">可解性の判定を、円周上で確かめます。調和形式が <InlineMath math="d\theta" /> の定数倍だけなので、判定は積分の値だけで決まります。</p>

            <ContentBox type="example" title="Example 1.3-4 (円周上の積分方程式)">
                <p><InlineMath math="S^1" /> 上で、<InlineMath math="\alpha = \cos2\theta\,d\theta" /> とする。<InlineMath math="H\alpha = 0" />（平均が <InlineMath math="0" />）なので、<InlineMath math="d\beta = \alpha" /> は可解である。Example 1.3-2 と同様に <InlineMath math="G\alpha = \tfrac14\cos2\theta\,d\theta" /> で、<InlineMath math="\beta = \delta G\alpha = -\tfrac14(\cos2\theta)' = \tfrac12\sin2\theta" /> である。<InlineMath math="d\beta = \cos2\theta\,d\theta = \alpha" /> で、すべての解は <InlineMath math="\beta + c" />（<InlineMath math="c" /> は定数）である。<InlineMath math="\beta" /> は平均が <InlineMath math="0" /> で、<InlineMath math="\|\beta + c\|^2 = \|\beta\|^2 + 2\pi c^2" /> なので、<InlineMath math="c = 0" /> が最小である。</p>
                <p>一方、<InlineMath math="\alpha' = (1 + \cos2\theta)\,d\theta" /> では、<InlineMath math="H\alpha' = d\theta \ne 0" /> なので、<InlineMath math="d\beta = \alpha'" /> は解をもたない。実際に、<InlineMath math="\displaystyle\int_{S^1}\alpha' = 2\pi \ne 0" /> で、完全形式の積分は <InlineMath math="0" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ双対性</h2>

            <p className="leading-relaxed"><InlineMath math="\star" /> は調和形式の空間を <InlineMath math="\mathcal{H}^k" /> から <InlineMath math="\mathcal{H}^{n-k}" /> へ同型に写すのでした（Proposition 1.2-3）。ホッジの定理（4-7 微分幾何II の Proposition 9.2-3: <InlineMath math="\mathcal{H}^k \cong H^k_{\mathrm{dR}}(M)" />）と合わせると、ド・ラームコホモロジーの次数 <InlineMath math="k" /> と <InlineMath math="n-k" /> の間に、対称性が得られます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-3 (ポアンカレ双対性)">
                <p>閉じた向きづけられた <InlineMath math="n" /> 次元リーマン多様体 <InlineMath math="M" /> 上で、次が成り立つ。</p>
                <p>(1) 双線形形式 <InlineMath math="H^k_{\mathrm{dR}}(M) \times H^{n-k}_{\mathrm{dR}}(M) \to \mathbb{R}" />、<InlineMath math="\displaystyle ([\alpha], [\beta]) \mapsto \displaystyle\int_M\alpha \wedge \beta" /> は、類の代表元のとり方によらず定まり、非退化である。</p>
                <p>(2) <InlineMath math="H^k_{\mathrm{dR}}(M) \cong H^{n-k}_{\mathrm{dR}}(M)^*" /> で、特にベッチ数について <InlineMath math="b_k = b_{n-k}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 閉形式 <InlineMath math="\alpha, \beta" /> に対し、<InlineMath math="\beta" /> を <InlineMath math="\beta + d\gamma" /> に変えても、<InlineMath math="\displaystyle\int\alpha \wedge d\gamma = (-1)^k\int d(\alpha \wedge \gamma) = 0" /> で（ストークスの定理）、値は変わらない。<InlineMath math="\alpha" /> の側も同様である。非退化性: <InlineMath math="[\alpha] \ne 0" /> とする。4-7 微分幾何II の Proposition 9.2-3 により、<InlineMath math="[\alpha]" /> の調和な代表元 <InlineMath math="h \in \mathcal{H}^k" /> があり、<InlineMath math="h \ne 0" /> である。Proposition 1.2-3 により、<InlineMath math="\star h \in \mathcal{H}^{n-k}" /> で、Theorem 1.2-1 により <InlineMath math="\star h" /> は閉である。<InlineMath math="\displaystyle\int h \wedge \star h = \|h\|^2 > 0" /> なので、<InlineMath math="([\alpha], [\star h]) \ne 0" /> である。<InlineMath math="k" /> と <InlineMath math="n-k" /> の役割を入れ替えても同じ議論ができるので、両方の変数について非退化である。</p>
                <p>(2) (1) より、<InlineMath math="H^k_{\mathrm{dR}} \to (H^{n-k}_{\mathrm{dR}})^*" /> は単射で、<InlineMath math="H^{n-k}_{\mathrm{dR}} \to (H^k_{\mathrm{dR}})^*" /> も単射である。次元は有限（Lemma 1.3-1）なので、<InlineMath math="b_k \le b_{n-k}" /> かつ <InlineMath math="b_{n-k} \le b_k" /> で、両者は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスでは、ベッチ数と対のとり方が、具体的に見えます。</p>

            <ContentBox type="example" title="Example 1.3-5 (トーラスの双対性)">
                <p><InlineMath math="T^n" /> では、<InlineMath math="H^k_{\mathrm{dR}}" /> の基底は <InlineMath math="[dx^I]" />（<InlineMath math="|I| = k" />）で（Example 1.2-3）、<InlineMath math="\displaystyle\int dx^I \wedge dx^J" /> は、<InlineMath math="J" /> が <InlineMath math="I" /> の補集合のとき <InlineMath math="\pm(2\pi)^n" />、それ以外のとき <InlineMath math="0" /> である。したがって、対応する行列は、符号つきの置換行列の <InlineMath math="(2\pi)^n" /> 倍で、非退化である。<InlineMath math="b_k = \binom{n}{k} = \binom{n}{n-k} = b_{n-k}" /> である。</p>
                <p>特に <InlineMath math="T^3" /> では、<InlineMath math="(b_0, b_1, b_2, b_3) = (1, 3, 3, 1)" /> で、<InlineMath math="1" /> 形式の基底 <InlineMath math="[dx], [dy], [dz]" /> と、<InlineMath math="2" /> 形式の基底 <InlineMath math="[dy \wedge dz], [dz \wedge dx], [dx \wedge dy]" /> が、それぞれ対をなす。</p>
            </ContentBox>

            <p className="leading-relaxed">ポアンカレ双対性の簡単な帰結として、奇数次元の閉多様体のオイラー数が <InlineMath math="0" /> であることがわかります。オイラー数は、ベッチ数の交代和 <InlineMath math="\displaystyle \chi(M) = \sum_k(-1)^kb_k" /> で定義します。ド・ラームの定理（4-6 多様体論 §8.5）により、これは位相幾何学で定義されるオイラー数に一致します。</p>

            <ContentBox type="corollary" title="Corollary 1.3-2 (奇数次元の閉多様体のオイラー数)">
                <p><InlineMath math="n" /> が奇数である、閉じた向きづけられた <InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> に対し、<InlineMath math="\chi(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 1.3-3 により、<InlineMath math="b_k = b_{n-k}" /> である。<InlineMath math="n" /> が奇数なので、<InlineMath math="(-1)^{n-k} = -(-1)^k" /> である。<InlineMath math="\displaystyle \chi(M) = \displaystyle\sum_{k=0}^n(-1)^kb_k = \sum_{k=0}^n(-1)^{n-k}b_{n-k} = -\sum_{k=0}^n(-1)^kb_k = -\chi(M)" /> なので、<InlineMath math="\chi(M) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">奇数次元の例で、オイラー数が <InlineMath math="0" /> になることを確かめます。</p>

            <ContentBox type="example" title="Example 1.3-6 (3 次元多様体)">
                <p><InlineMath math="S^3" /> では、<InlineMath math="(b_0, b_1, b_2, b_3) = (1, 0, 0, 1)" /> で、<InlineMath math="\chi = 1 - 0 + 0 - 1 = 0" /> である。<InlineMath math="T^3" /> では、Example 1.3-5 より <InlineMath math="\chi = 1 - 3 + 3 - 1 = 0" /> である。<InlineMath math="S^1 \times S^2" /> では、<InlineMath math="(1, 1, 1, 1)" /> で、<InlineMath math="\chi = 0" /> である。これらは、Corollary 1.3-2 の例である。</p>
            </ContentBox>

            <p className="leading-relaxed">閉多様体という仮定は、ここでは本質的です。最後に、非コンパクトな場合や境界のある場合に、何が起きるかを述べておきます。</p>

            <ContentBox type="remark" title="閉でない多様体でのホッジ分解">
                <p>コンパクトでない多様体では、<InlineMath math="\Delta_H" /> の像は閉でなく、Theorem 1.3-1 はそのままでは成り立ちません。完備なリーマン多様体では、<InlineMath math="L^2" /> 形式の空間に対して、調和形式の項に、<InlineMath math="L^2" /> の調和形式（<InlineMath math="L^2" /> ノルムが有限）を考え、完全形式と余完全形式は閉包をとる形で、ホッジ＝小平の分解が成り立ちます。このとき、<InlineMath math="L^2" /> 調和形式の空間は、一般に無限次元になりえます。</p>
                <p>境界のある多様体では、境界条件（相対型、絶対型）を課した上で、モレイ＝フリードリクスの分解が成り立ち、境界つきのポアンカレ＝レフシェッツ双対性が導かれます。これらは、より進んだ幾何解析で扱われます。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、この分解を使って、ド・ラームコホモロジーの類が、調和代表元によって最小エネルギーの代表元になることを示します。さらに、曲率が調和形式の次元をどう制限するかを調べます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉じた向きづけられたリーマン多様体上で、<InlineMath math="\mathcal{H}^k" /> は有限次元で、<InlineMath math="\Omega^k = \mathcal{H}^k \oplus d\Omega^{k-1} \oplus \delta\Omega^{k+1}" /> が <InlineMath math="L^2" /> 直交分解である（ホッジ分解定理）。</li>
                    <li>調和射影 <InlineMath math="H" /> とグリーン作用素 <InlineMath math="G" /> により、<InlineMath math="\omega = H\omega + d\delta G\omega + \delta dG\omega" /> と書ける。<InlineMath math="G" /> は、<InlineMath math="d" />、<InlineMath math="\delta" /> と可換である。</li>
                    <li>閉形式 <InlineMath math="\alpha" /> が完全であることは、<InlineMath math="\alpha \perp \mathcal{H}^k" /> と同値で、<InlineMath math="\delta G\alpha" /> が、<InlineMath math="d\beta = \alpha" /> の最小ノルムの解を与える。</li>
                    <li><InlineMath math="\star" /> により <InlineMath math="b_k = b_{n-k}" />（ポアンカレ双対性）で、奇数次元の閉多様体のオイラー数は <InlineMath math="0" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
