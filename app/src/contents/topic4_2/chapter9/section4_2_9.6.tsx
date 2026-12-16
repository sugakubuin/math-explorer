import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AbelTheoremAndJacobiInversion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">球面では次数 <InlineMath math="0" /> の除数はすべて主除数でしたが、トーラスではそうではありませんでした。一般の種数で、どの除数が主除数かを判定するのがアーベルの定理です。判定には、正則形式の積分を使います。</p>

            <p className="leading-relaxed">周期を使って受け皿となる空間を作り、写像を定め、その核と像を順に決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">除数が主除数になるには、次数が <InlineMath math="0" /> であるだけでは足りません。何がさらに必要かを、形式を積分した値で表します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">周期格子とヤコビ多様体</h2>
            <p className="leading-relaxed">種数 <InlineMath math="g \ge 1" /> とし、<InlineMath math="\Omega(X)" /> の基底 <InlineMath math="\omega_1, \ldots, \omega_g" /> と、可換化した基本群の生成元となる閉曲線 <InlineMath math="\gamma_1, \ldots, \gamma_{2g}" /> をとります。<InlineMath math="\omega = (\omega_1, \ldots, \omega_g)" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 9.6-1 (周期格子とヤコビ多様体)">
                <p><b>周期ベクトル</b> <InlineMath math="\displaystyle \pi_j = \int_{\gamma_j}\omega \in \mathbb{C}^g" /> が生成する部分群</p>
                <BlockMath math="\Lambda = \mathbb{Z}\pi_1 + \cdots + \mathbb{Z}\pi_{2g}" />
                <p>を<b>周期格子</b>といい、商 <InlineMath math="J(X) = \mathbb{C}^g/\Lambda" /> を<b>ヤコビ多様体（Jacobian）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.6-1 (トーラスの周期)">
                <p><InlineMath math="X = \mathbb{C}/(\mathbb{Z}\tau_1 + \mathbb{Z}\tau_2)" /> で <InlineMath math="\omega = dz" /> とすると、周期は <InlineMath math="\tau_1, \tau_2" /> で、<InlineMath math="\Lambda" /> は元の格子である。よって <InlineMath math="J(X) \cong X" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\Lambda" /> が本当に格子であることを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 9.6-1 (周期の独立性)">
                <p>周期ベクトル <InlineMath math="\pi_1, \ldots, \pi_{2g}" /> は実数上1次独立である。したがって <InlineMath math="J(X)" /> は実 <InlineMath math="2g" /> 次元のコンパクトなトーラスである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.3-4 の証明の写像 <InlineMath math="\Omega(X) \to \mathbb{R}^{2g}" /> は単射で、Theorem 9.4-2 より <InlineMath math="\dim_{\mathbb{R}}\Omega(X) = 2g" /> なので全単射である。実数 <InlineMath math="c_j" /> で <InlineMath math="\displaystyle \sum c_j\pi_j = 0" /> とすると、すべての <InlineMath math="\eta \in \Omega(X)" />（基底の1次結合）で <InlineMath math="\displaystyle \sum c_j\int_{\gamma_j}\eta = 0" /> となる。実部をとると <InlineMath math="\displaystyle \sum c_j\,\mathrm{Re}\int_{\gamma_j}\eta = 0" /> である。全射性より右の値は任意にとれるので <InlineMath math="c_j = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">積分の値は道の取り方に依存しますが、その違いは格子にまとまります。格子で割ることで、点から定まる値が一意になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">アーベル＝ヤコビ写像</h2>
            <p className="leading-relaxed">基点 <InlineMath math="p_0" /> からの積分は道に依存しますが、その違いは周期です。</p>

            <ContentBox type="definition" title="Definition 9.6-2 (アーベル＝ヤコビ写像)">
                <p>除数 <InlineMath math="\displaystyle D = \sum n_pp" /> に対し</p>
                <BlockMath math="u(D) = \sum_pn_p\int_{p_0}^p\omega \mod \Lambda" />
                <p>と定める。<InlineMath math="u : \mathrm{Div}(X) \to J(X)" /> を<b>アーベル＝ヤコビ写像</b>という。次数 <InlineMath math="0" /> の除数では基点によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.6-2 (トーラスの場合)">
                <p>Example 9.6-1 の <InlineMath math="X" /> では、<InlineMath math="\displaystyle u(D) = \sum n_pz_p \mod \Lambda" />（<InlineMath math="z_p" /> は <InlineMath math="p" /> の代表）である。<InlineMath math="u" /> は点の「和」を与える。</p>
            </ContentBox>
            <p className="leading-relaxed">主除数の像は <InlineMath math="0" /> になります。</p>

            <ContentBox type="theorem" title="Theorem 9.6-2 (アーベルの定理)">
                <p>次数 <InlineMath math="0" /> の除数 <InlineMath math="D" /> について、<InlineMath math="D" /> が主除数であることと</p>
                <BlockMath math="u(D) = 0" />
                <p>は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。<InlineMath math="D = (f)" />、<InlineMath math="f" /> は定数でないとする。<InlineMath math="t \in \hat{\mathbb{C}}" /> の逆像を重複を込めた除数 <InlineMath math="f^*t" /> とし、<InlineMath math="\Phi(t) = u(f^*t - f^*\infty)" /> と定める。分岐値でない <InlineMath math="t" /> の近くでは、逆像の点は <InlineMath math="t" /> に正則に依存するので <InlineMath math="\Phi" /> は正則である。分岐値でも <InlineMath math="\Phi" /> は連続だから、除去可能特異点定理より正則である。<InlineMath math="\hat{\mathbb{C}}" /> は単連結なので、<InlineMath math="\Phi" /> は <InlineMath math="\mathbb{C}^g" /> への正則写像に持ち上がり、Theorem 3.3-1 より定数である。<InlineMath math="\Phi(\infty) = 0" /> だから <InlineMath math="u(D) = \Phi(0) = 0" /> である。</p>
                <p>十分性の概略を述べる。<InlineMath math="u(D) = 0" /> ならば、<InlineMath math="D" /> の点に留数が整数の1位の極をもつ有理型1形式 <InlineMath math="\eta" /> を作り、正則形式を加えて、すべての周期が <InlineMath math="2\pi i" /> の整数倍となるように調整できる。この調整が可能であることは、周期の間の双線形関係と <InlineMath math="u(D) = 0" /> から従う。このとき <InlineMath math="\displaystyle f(p) = \exp\int_{p_0}^p\eta" /> は一価で <InlineMath math="(f) = D" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって <InlineMath math="u" /> は、次数 <InlineMath math="0" /> の除数類群から <InlineMath math="J(X)" /> への単射を定めます。全射性が次の問題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">アーベルの定理は、写像の核を決定しました。残るのは、すべての点が像として現れるかという全射性の問題です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ヤコビの逆問題</h2>

            <ContentBox type="theorem" title="Theorem 9.6-3 (ヤコビの逆定理)">
                <p>任意の <InlineMath math="\xi \in J(X)" /> に対し、<InlineMath math="g" /> 個の点 <InlineMath math="p_1, \ldots, p_g" /> があって次が成り立つ。</p>
                <BlockMath math="u(p_1 + \cdots + p_g - g\,p_0) = \xi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega_1, \ldots, \omega_g" /> は1次独立なので、点 <InlineMath math="a_1, \ldots, a_g" /> を順に選んで行列 <InlineMath math="(\omega_i(a_j))" /> を正則にできる（<InlineMath math="\omega_i(a_j)" /> は <InlineMath math="a_j" /> の局所座標での係数）。<InlineMath math="a_j" /> の近くの点 <InlineMath math="q_j" /> に対し</p>
                <BlockMath math="G(q_1, \ldots, q_g) = \sum_{j=1}^g\int_{a_j}^{q_j}\omega" />
                <p>と定める。<InlineMath math="G" /> の <InlineMath math="(a_j)" /> における微分は行列 <InlineMath math="(\omega_i(a_j))" /> だから、逆写像定理（2-2 微分積分学II の Theorem 9.2-2）より、<InlineMath math="G" /> の像は <InlineMath math="0" /> の近傍を含む。</p>
                <p><InlineMath math="\xi" /> の代表を <InlineMath math="v \in \mathbb{C}^g" /> とする。十分大きな整数 <InlineMath math="N" /> に対し、<InlineMath math="G(q) = v/N" /> となる <InlineMath math="q = (q_j)" /> がある。除数 <InlineMath math="\displaystyle D = N\sum_j(q_j - a_j) + g\,p_0" /> の次数は <InlineMath math="g" /> なので、Corollary 9.4-1 (3) より <InlineMath math="\ell(D) \ge 1" /> である。よって <InlineMath math="D" /> に線形同値な有効除数 <InlineMath math="p_1 + \cdots + p_g" /> がある。Theorem 9.6-2 の必要性より、<InlineMath math="J(X)" /> で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} u\Bigl(\sum p_j - g\,p_0\Bigr) &= u(D - g\,p_0) \\ &= N\,G(q) = v \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理と合わせると、同型 <InlineMath math="\mathrm{Pic}^0(X) \cong J(X)" /> が得られます。ここで <InlineMath math="\mathrm{Pic}^0" /> は次数 <InlineMath math="0" /> の除数類群です。種数 <InlineMath math="1" /> では、面自身がヤコビ多様体になります。</p>

            <ContentBox type="corollary" title="Corollary 9.6-1 (種数1の面)">
                <p><InlineMath math="g = 1" /> ならば、<InlineMath math="p \mapsto u(p - p_0)" /> は双正則写像</p>
                <BlockMath math="X \cong J(X)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この写像 <InlineMath math="\alpha" /> は正則である。<InlineMath math="\alpha(p) = \alpha(q)" />、<InlineMath math="p \ne q" /> ならば Theorem 9.6-2 より <InlineMath math="p - q = (f)" /> で、<InlineMath math="f" /> は次数 <InlineMath math="1" /> となり <InlineMath math="X \cong \hat{\mathbb{C}}" /> で種数に反する。よって単射である。定数でない正則写像はコンパクト面の間で全射なので、全単射であり、双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これにより、種数 <InlineMath math="1" /> のリーマン面はすべて <InlineMath math="\mathbb{C}/\Lambda" /> の形であることがわかります。</p>

            <ContentBox type="example" title="Example 9.6-3 (楕円曲線の群構造)">
                <p><InlineMath math="g = 1" /> では、<InlineMath math="p + q" /> を <InlineMath math="u(p - p_0) + u(q - p_0) = u(r - p_0)" /> となる点 <InlineMath math="r" /> と定めると、<InlineMath math="X" /> は群になる。3次曲線の表示で <InlineMath math="p_0" /> を無限遠点とする。直線 <InlineMath math="\alpha x + \beta y + \gamma = 0" />（<InlineMath math="\beta \ne 0" />）が曲線と3点 <InlineMath math="p, q, r" /> で交わると、関数 <InlineMath math="\alpha x + \beta y + \gamma" /> の主除数は <InlineMath math="p + q + r - 3p_0" /> である。よって Theorem 9.6-2 より、この3点の和は <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円積分からヤコビ多様体へ">
                <p>問題の起源は楕円積分の逆関数です。アーベルとヤコビは、積分そのものより逆関数の方が自然な性質をもつことを発見しました。種数が <InlineMath math="2" /> 以上では1つの積分の逆は定まらず、<InlineMath math="g" /> 個の点の組を考える必要があります。これがヤコビの逆問題で、その解はリーマンのテータ関数で表されます。</p>
            </ContentBox>
            <p className="leading-relaxed">主除数の判定と逆問題の解決により、次数 <InlineMath math="0" /> の除数の類全体は、複素トーラスと同一視できることがわかりました。解析と代数と位相が結び付く、本トピックの到達点です。</p>

            <ContentBox type="note" title="§9.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>周期は実1次独立で、<InlineMath math="J(X)" /> は複素 <InlineMath math="g" /> 次元のトーラスである（Theorem 9.6-1）。</li>
                    <li>次数 <InlineMath math="0" /> の除数が主除数であることは <InlineMath math="u(D) = 0" /> と同値である（Theorem 9.6-2）。</li>
                    <li><InlineMath math="J(X)" /> の点は <InlineMath math="g" /> 点の像として得られる（Theorem 9.6-3）。</li>
                    <li>種数 <InlineMath math="1" /> の面はそのヤコビ多様体と双正則である（Corollary 9.6-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
