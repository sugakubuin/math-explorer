import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfJacobiFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ヤコビの楕円関数は、三角関数とよく似た公式をもちます。本節では、周期性、加法公式、そして母数の両端での退化を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">三角関数は周期を1つもつ関数でした。ヤコビの楕円関数は、実軸方向と虚軸方向の2つの周期をもちます。実の周期は第一種完全楕円積分 <InlineMath math="K" /> で、虚の周期は補母数に対する <InlineMath math="K'" /> で表されます。</p>
            <p className="leading-relaxed">また、加法公式をもつことも三角関数と共通しています。周期、極、加法公式の3つを順に確かめていくと、三角関数との似ている点と異なる点がはっきりします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">周期と極</h2>

            <ContentBox type="theorem" title="Theorem 7.2-1 (周期性)">
                <p>次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{sn}(u + 2K) &= -\mathrm{sn}\,u, & \mathrm{sn}(u + 2iK') &= \mathrm{sn}\,u \\ \mathrm{cn}(u + 2K) &= -\mathrm{cn}\,u, & \mathrm{cn}(u + 2iK') &= -\mathrm{cn}\,u \\ \mathrm{dn}(u + 2K) &= \mathrm{dn}\,u, & \mathrm{dn}(u + 2iK') &= -\mathrm{dn}\,u \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u = 2Kv" /> より、<InlineMath math="u" /> に <InlineMath math="2K" /> を足すことは <InlineMath math="v" /> に <InlineMath math="1" /> を、<InlineMath math="2iK'" /> を足すことは <InlineMath math="v" /> に <InlineMath math="\tau" /> を足すことである。Theorem 6.2-1 の因子の比をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">周期の格子は関数ごとに少しずつ異なります。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (周期格子と極)">
                <p>周期格子は、<InlineMath math="\mathrm{sn}" /> が <InlineMath math="4K\mathbb{Z} + 2iK'\mathbb{Z}" />、<InlineMath math="\mathrm{dn}" /> が <InlineMath math="2K\mathbb{Z} + 4iK'\mathbb{Z}" /> である。<InlineMath math="\mathrm{cn}" /> は <InlineMath math="4K" /> と <InlineMath math="2K + 2iK'" /> で生成される格子をもつ。3つの関数の極は <InlineMath math="iK' + 2K\mathbb{Z} + 2iK'\mathbb{Z}" /> で、すべて1位である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>周期は Theorem 7.2-1 の符号の組み合わせから読み取れる。極は <InlineMath math="\theta_4(v)" /> の零点 <InlineMath math="v = \tau/2" /> とその平行移動で、<InlineMath math="u = iK'" /> に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathrm{sn}" /> について、位数と留数を確かめます。</p>

            <ContentBox type="example" title="Example 7.2-1 (位数)">
                <p><InlineMath math="\mathrm{sn}" /> の基本周期平行四辺形には、極 <InlineMath math="iK'" /> と <InlineMath math="2K + iK'" /> の2個がある。よって位数は <InlineMath math="2" /> で、留数はそれぞれ <InlineMath math="1/k" /> と <InlineMath math="-1/k" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">周期と極がわかれば、楕円関数の一般論がそのまま使えます。たとえば、基本周期平行四辺形の中の極の個数から位数が決まり、同じ値をとる点の個数もわかります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">加法公式</h2>

            <ContentBox type="theorem" title="Theorem 7.2-2 (加法公式)">
                <p><InlineMath math="s_j = \mathrm{sn}\,u_j" />、<InlineMath math="c_j = \mathrm{cn}\,u_j" />、<InlineMath math="d_j = \mathrm{dn}\,u_j" />、<InlineMath math="D = 1 - k^2s_1^2s_2^2" /> とすると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{sn}(u_1 + u_2) &= (s_1c_2d_2 + s_2c_1d_1)/D \\ \mathrm{cn}(u_1 + u_2) &= (c_1c_2 - s_1s_2d_1d_2)/D \\ \mathrm{dn}(u_1 + u_2) &= (d_1d_2 - k^2s_1s_2c_1c_2)/D \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第1式は実数の範囲で Theorem 1.5-1 であり、両辺は有理型なので複素数でも成り立つ。第2式を示す。<InlineMath math="D = c_1^2 + s_1^2d_2^2 = c_2^2 + s_2^2d_1^2" /> が確かめられる。恒等式 <InlineMath math="(a^2+b^2)(c^2+d^2) = (ad+bc)^2 + (ac-bd)^2" /> を使うと</p>
                <BlockMath math="D^2 = (s_1c_2d_2 + s_2c_1d_1)^2 + (c_1c_2 - s_1s_2d_1d_2)^2" />
                <p>となる。<InlineMath math="\mathrm{cn}^2 = 1 - \mathrm{sn}^2" /> より第2式は符号を除いて成り立ち、<InlineMath math="u_2 = 0" /> で符号が定まる。第3式も、<InlineMath math="D = d_1^2 + k^2s_1^2c_2^2" /> を使って同様に示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">加法公式の応用として、四半周期のずらしを計算します。</p>

            <ContentBox type="corollary" title="Corollary 7.2-2 (四半周期のずらし)">
                <p>次が成り立つ。</p>
                <BlockMath math="\mathrm{sn}(u + K) = \frac{\mathrm{cn}\,u}{\mathrm{dn}\,u}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{sn}\,K = 1" />、<InlineMath math="\mathrm{cn}\,K = 0" />、<InlineMath math="\mathrm{dn}\,K = k'" /> を Theorem 7.2-2 に代入する。分子は <InlineMath math="c_1d_1" />、分母は <InlineMath math="1 - k^2s_1^2 = d_1^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">三角関数の <InlineMath math="\sin(u + \pi/2) = \cos u" /> に対応する式です。</p>

            <ContentBox type="example" title="Example 7.2-2 (半分の値)">
                <p>Corollary 7.2-2 で <InlineMath math="u = -K/2" /> とすると <InlineMath math="\mathrm{sn}(K/2) = \mathrm{cn}(K/2)/\mathrm{dn}(K/2)" /> である。<InlineMath math="s = \mathrm{sn}(K/2)" /> について解くと <InlineMath math="s^2 = 1/(1 + k')" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">加法公式は、<InlineMath math="\sin" /> の加法定理を母数 <InlineMath math="k" /> について変形したものと見ることができます。分母の <InlineMath math="1 - k^2 s_1^2 s_2^2" /> は、<InlineMath math="k = 0" /> とすると <InlineMath math="1" /> になり、通常の三角関数の公式に戻ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">退化</h2>
            <p className="leading-relaxed">母数が両端に近づくと、2つの周期の一方が無限大になります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (母数の極限)">
                <p>実数 <InlineMath math="u" /> に対し、<InlineMath math="k \to 0" /> では <InlineMath math="\mathrm{sn}\,u \to \sin u" />、<InlineMath math="k \to 1" /> では次が成り立つ。</p>
                <BlockMath math="\mathrm{sn}\,u \to \tanh u, \quad \mathrm{cn}\,u,\ \mathrm{dn}\,u \to \frac{1}{\cosh u}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{am}\,u" /> は <InlineMath math="F(\varphi, k) = u" /> の解 <InlineMath math="\varphi" /> である。<InlineMath math="k \to 0" /> では、<InlineMath math="F(\varphi, k)" /> は <InlineMath math="\varphi" /> の有界な範囲で <InlineMath math="\varphi" /> に一様収束するので <InlineMath math="\mathrm{am}\,u \to u" /> となる。<InlineMath math="k \to 1" /> では、<InlineMath math="(-\pi/2, \pi/2)" /> に含まれる閉区間の上で <InlineMath math="F(\varphi, k)" /> が次の関数に一様収束する。</p>
                <BlockMath math="G(\varphi) = \int_0^\varphi\frac{d\theta}{\cos\theta}" />
                <p><InlineMath math="G" /> は <InlineMath math="(-\pi/2, \pi/2)" /> から実数全体への狭義単調増加な全単射である。<InlineMath math="\varphi_* = G^{-1}(u)" /> と <InlineMath math="\varepsilon > 0" /> をとると、<InlineMath math="k" /> が <InlineMath math="1" /> に近ければ <InlineMath math="F(\varphi_* - \varepsilon, k) < u < F(\varphi_* + \varepsilon, k)" /> となるので、<InlineMath math="\mathrm{am}\,u \to \varphi_*" /> である。<InlineMath math="G(\varphi) = u" /> は <InlineMath math="\sin\varphi = \tanh u" /> と同値だから、<InlineMath math="\mathrm{sn}\,u \to \tanh u" /> を得る。<InlineMath math="\mathrm{cn}, \mathrm{dn}" /> は関係式と正の値であることから <InlineMath math="1/\cosh u" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">退化の極限では、楕円関数は三角関数か双曲線関数になります。1つの周期が無限に長くなって、二重周期が単一の周期に変わるのです。楕円関数は、この2つの初等関数の世界を母数で連続的につないでいます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="12個の関数">
                <p><InlineMath math="\mathrm{sn}, \mathrm{cn}, \mathrm{dn}" /> とその逆数や比を合わせた12個の関数には、<InlineMath math="\mathrm{cd} = \mathrm{cn}/\mathrm{dn}" /> のように2文字の名前がついています（グレーシャーの記法）。これらは、4つのテータ関数から2つを選んで比を作る方法に対応しています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>3つの関数は <InlineMath math="2K, 2iK'" /> のずらしで符号が変わり、それぞれの周期格子をもつ（Theorem 7.2-1、Corollary 7.2-1）。</li>
                    <li>加法公式は <InlineMath math="u_1, u_2" /> での値の有理式である（Theorem 7.2-2、Corollary 7.2-2）。</li>
                    <li><InlineMath math="k \to 0" /> で三角関数、<InlineMath math="k \to 1" /> で双曲線関数になる（Proposition 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
