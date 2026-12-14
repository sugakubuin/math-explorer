import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JacobiAndWeierstrass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ワイエルシュトラスの <InlineMath math="\wp" /> とヤコビの <InlineMath math="\mathrm{sn}" /> は、1本の式で結ばれます。格子の側のパラメータと、母数の側のパラメータの対応を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの理論は、歴史的には別の道筋で作られました。<InlineMath math="\wp" /> は格子から直接定まり、<InlineMath math="\mathrm{sn}" /> は母数の積分から定まります。両者をつなぐ鍵は、3次式の3つの根 <InlineMath math="e_1, e_2, e_3" /> です。根の差の比が母数を与えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本の対応式</h2>

            <ContentBox type="theorem" title={<span>Theorem 7.3-1 (<InlineMath math="\wp" /> と sn の関係)</span>}>
                <p>格子 <InlineMath math="\Lambda" /> の基底を固定し、<InlineMath math="\tau = \omega_2/\omega_1" /> に対応する母数を <InlineMath math="k" /> とする。<InlineMath math="u = \sqrt{e_1 - e_2}\,z" /> とおくと、次が成り立つ。</p>
                <BlockMath math="\wp(z) = e_2 + \frac{e_1 - e_2}{\mathrm{sn}^2(u, k)}" />
                <p>ここで <InlineMath math="\sqrt{e_1 - e_2} = \pi\theta_3^2/\omega_1" /> とする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.5-2 より、平方根の選び方は確かに <InlineMath math="e_1 - e_2" /> の平方根である。<InlineMath math="u = \pi\theta_3^2v" />、<InlineMath math="v = z/\omega_1" /> となり、Definition 7.1-1 の変数と一致する。Theorem 6.5-2 の <InlineMath math="e_2" /> の式</p>
                <BlockMath math="\wp(z) - e_2 = \left(\frac{\pi\theta_2\theta_3\,\theta_4(v)} {\omega_1\,\theta_1(v)}\right)^2" />
                <p>に <InlineMath math="\theta_4(v)/\theta_1(v) = \theta_3/(\theta_2\,\mathrm{sn}\,u)" /> を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">相互関係式を使うと、他の2つの値についての式も得られます。</p>

            <ContentBox type="corollary" title="Corollary 7.3-1 (他の半周期の値)">
                <p>同じ記号で次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \wp(z) - e_1 &= (e_1 - e_2)\,\frac{\mathrm{cn}^2u}{\mathrm{sn}^2u} \\ \wp(z) - e_3 &= (e_1 - e_2)\,\frac{\mathrm{dn}^2u}{\mathrm{sn}^2u} \end{aligned}" />
                <p>また母数は次で与えられる。</p>
                <BlockMath math="k^2 = \frac{e_3 - e_2}{e_1 - e_2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>母数の式は Corollary 6.5-2 の比である。2つの式は、Theorem 7.3-1 から定数を引き、<InlineMath math="1 - \mathrm{sn}^2 = \mathrm{cn}^2" />、<InlineMath math="1 - k^2\mathrm{sn}^2 = \mathrm{dn}^2" /> を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">3つの半周期の値からの差は、それぞれ <InlineMath math="\mathrm{cn}" />、<InlineMath math="\mathrm{dn}" />、<InlineMath math="\mathrm{sn}" /> の簡単な比になります。どの差を使うかを選ぶことで、問題に適した表示に切り替えられます。</p>

            <p className="leading-relaxed">実の場合には、対応がとくに明快になります。</p>

            <ContentBox type="example" title="Example 7.3-1 (長方形の格子)">
                <p><InlineMath math="\omega_1 > 0" />、<InlineMath math="\omega_2 = i\omega_1t" /> のとき、テータ定数は正の実数で、<InlineMath math="e_1 > e_3 > e_2" /> となる。母数は <InlineMath math="(0, 1)" /> に入り、周期は次のように表せる。</p>
                <BlockMath math="\omega_1 = \frac{2K}{\sqrt{e_1 - e_2}}, \quad \omega_2 = \frac{2iK'}{\sqrt{e_1 - e_2}}" />
            </ContentBox>
            <p className="leading-relaxed">この周期の式により、3次式の根から周期を直接計算できます。</p>

            <ContentBox type="example" title="Example 7.3-2 (正方格子の周期)">
                <p><InlineMath math="y^2 = 4x^3 - 4x" /> では <InlineMath math="e_1 = 1" />、<InlineMath math="e_3 = 0" />、<InlineMath math="e_2 = -1" /> である。<InlineMath math="k^2 = 1/2" /> で、<InlineMath math="\omega_1 = 2K/\sqrt2 = \sqrt2\,K \approx 2.6221" /> となり、Example 5.2-2 の値と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">周期が根から計算できることは、応用の上でも重要です。方程式の係数だけが与えられた場合でも、3つの根を求め、母数を作り、完全楕円積分を計算すれば、周期が得られます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">母数の関数としての <InlineMath math="j" /></h2>
            <p className="leading-relaxed"><InlineMath math="k^2" /> を <InlineMath math="\tau" /> の関数とみたものを、<b>モジュラー・ラムダ関数</b>といい <InlineMath math="\lambda(\tau)" /> と書きます。<InlineMath math="j" /> との間には代数的な関係があります。</p>

            <ContentBox type="theorem" title={<span>Theorem 7.3-2 (<InlineMath math="j" /> とラムダ関数)</span>}>
                <p><InlineMath math="\lambda = k^2 = \theta_2^4/\theta_3^4" /> とすると、次が成り立つ。</p>
                <BlockMath math="j = 256\,\frac{(1 - \lambda + \lambda^2)^3}{\lambda^2(1 - \lambda)^2}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = e_1 - e_2" /> とおくと <InlineMath math="e_3 - e_2 = \lambda d" />、<InlineMath math="e_1 - e_3 = (1 - \lambda)d" /> である。<InlineMath math="e_1 + e_2 + e_3 = 0" /> より <InlineMath math="\displaystyle g_2 = 2\sum e_j^2" /> で、これは根の差の2乗の和の <InlineMath math="2/3" /> 倍だから</p>
                <BlockMath math="g_2 = \frac43d^2(1 - \lambda + \lambda^2)" />
                <p>である。Proposition 3.5-1 より <InlineMath math="\Delta = 16d^6\lambda^2(1 - \lambda)^2" /> となる。<InlineMath math="j = 1728g_2^3/\Delta" /> に代入する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺は <InlineMath math="\lambda" /> の6通りの値で同じになります。基底の取り替えで3つの根の順番が入れ替わるからです。</p>

            <ContentBox type="example" title="Example 7.3-3 (特別な値)">
                <p><InlineMath math="\lambda = 1/2" /> を代入すると <InlineMath math="j = 1728" /> となる。<InlineMath math="\lambda = e^{\pi i/3}" /> では <InlineMath math="1 - \lambda + \lambda^2 = 0" /> なので <InlineMath math="j = 0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">同じ楕円曲線でも、根の番号の付け方によって <InlineMath math="\lambda" /> の値は変わります。<InlineMath math="j" /> はその選び方によらないので、同型類を区別する量として使えます。<InlineMath math="\lambda" /> は細かい情報をもち、<InlineMath math="j" /> は対称化した情報をもちます。</p>
            <p className="leading-relaxed">実際、<InlineMath math="\lambda" /> を <InlineMath math="1 - \lambda" /> に取り替えても、<InlineMath math="j" /> の値は変わりません。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ルジャンドル形式">
                <p>曲線は <InlineMath math="y^2 = x(x - 1)(x - \lambda)" /> の形にも書けます。この形をルジャンドル形式といいます。ヤコビの流儀の母数は、この形の分岐点の位置 <InlineMath math="\lambda" /> の平方根です。ワイエルシュトラス形式との違いは、3つの根のうち2つを <InlineMath math="0" /> と <InlineMath math="1" /> に固定するという規格化の違いです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\wp(z) = e_2 + (e_1 - e_2)/\mathrm{sn}^2(u, k)" /> が2つの流儀を結ぶ（Theorem 7.3-1、Corollary 7.3-1）。</li>
                    <li>母数は <InlineMath math="k^2 = (e_3 - e_2)/(e_1 - e_2)" /> で、周期は <InlineMath math="K, K'" /> で書ける。</li>
                    <li><InlineMath math="j" /> は <InlineMath math="\lambda = k^2" /> の有理関数である（Theorem 7.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
