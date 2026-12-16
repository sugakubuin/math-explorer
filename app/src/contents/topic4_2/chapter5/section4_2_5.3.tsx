import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PerronMethodAndGreenFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">一般の領域には、ポアソン積分のような公式はありません。ペロンは、境界値を超えない劣調和関数の上限をとるという簡潔な方法で解を構成しました。本節ではこの方法と、解が境界値をとる条件、そしてグリーン関数を扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">劣調和関数の上限をとるという発想は単純ですが、得られた関数が調和になること、そして境界値をもつことは、別々に証明しなければなりません。前者は常に成り立ち、後者は境界の形に依存します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ペロンの方法</h2>
            <p className="leading-relaxed"><InlineMath math="D" /> を有界領域、<InlineMath math="g" /> を境界 <InlineMath math="\partial D" /> 上の連続な実関数とします。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (ペロン族)">
                <p><InlineMath math="D" /> の実数値劣調和関数 <InlineMath math="v" /> で、すべての <InlineMath math="\zeta \in \partial D" /> において</p>
                <BlockMath math="\limsup_{z \to \zeta} v(z) \le g(\zeta)" />
                <p>を満たすものの全体 <InlineMath math="\mathcal{S}_g" /> を<b>ペロン族</b>という。<InlineMath math="\displaystyle u_g = \sup_{v \in \mathcal{S}_g} v" /> を<b>ペロン解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (族の元と上界)">
                <p><InlineMath math="m = \min g" />、<InlineMath math="M = \max g" /> とする。定数 <InlineMath math="m" /> は <InlineMath math="\mathcal{S}_g" /> に属する。最大値原理より、すべての <InlineMath math="v \in \mathcal{S}_g" /> は <InlineMath math="v \le M" /> なので、<InlineMath math="m \le u_g \le M" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">族の中で、関数をより大きなものに取り替える操作を用意します。閉円板 <InlineMath math="\overline{B} \subset D" /> に対し、<InlineMath math="v" /> を <InlineMath math="B" /> の中だけ境界値 <InlineMath math="v|_{\partial B}" /> のポアソン積分に置き換えた関数を <InlineMath math="v_B" /> とします。Theorem 5.2-2 より <InlineMath math="v \le v_B" /> で、<InlineMath math="v_B" /> も <InlineMath math="\mathcal{S}_g" /> に属します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ペロン解の調和性)">
                <p>ペロン解 <InlineMath math="u_g" /> は <InlineMath math="D" /> で調和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉円板 <InlineMath math="\overline{B} \subset D" /> と点 <InlineMath math="a \in B" /> をとり、<InlineMath math="v_n(a) \to u_g(a)" /> となる <InlineMath math="v_n \in \mathcal{S}_g" /> を選ぶ。<InlineMath math="w_n = (\max(v_1, \ldots, v_n))_B" /> とすると、<InlineMath math="w_n \in \mathcal{S}_g" /> は単調増加で <InlineMath math="B" /> で調和、<InlineMath math="u_g" /> 以下である。ハルナックの原理（Theorem 5.1-4）より <InlineMath math="w_n" /> は調和な <InlineMath math="w" /> に収束し、<InlineMath math="w \le u_g" />、<InlineMath math="w(a) = u_g(a)" /> である。</p>
                <p>任意の <InlineMath math="b \in B" /> をとる。<InlineMath math="y_n(b) \to u_g(b)" /> となる列を加えて、<InlineMath math="(\max(w_n, y_1, \ldots, y_n))_B" /> を同様に作ると、極限 <InlineMath math="y" /> は調和で <InlineMath math="w \le y \le u_g" />、<InlineMath math="y(b) = u_g(b)" /> である。<InlineMath math="y - w \ge 0" /> は <InlineMath math="a" /> で <InlineMath math="0" /> をとるので、最小値原理より <InlineMath math="y = w" /> となる。よって <InlineMath math="u_g(b) = w(b)" /> で、<InlineMath math="u_g" /> は <InlineMath math="B" /> で調和である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">障壁と正則な境界点</h2>
            <p className="leading-relaxed">構成した <InlineMath math="u_g" /> が境界で <InlineMath math="g" /> に一致するかは、境界の形によります。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (障壁と正則点)">
                <p><InlineMath math="\zeta \in \partial D" /> に対し、<InlineMath math="D" /> の劣調和関数 <InlineMath math="\beta < 0" /> で、<InlineMath math="z \to \zeta" /> のとき <InlineMath math="\beta(z) \to 0" /> となり、他の境界点 <InlineMath math="\eta" /> では <InlineMath math="\displaystyle \limsup_{z \to \eta}\beta(z) < 0" /> となるものを <InlineMath math="\zeta" /> の<b>障壁（barrier）</b>という。障壁をもつ境界点を<b>正則点（regular point）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-2 (外側の線分による障壁)">
                <p>線分 <InlineMath math="[\zeta, \eta]" /> が <InlineMath math="\overline{D}" /> と <InlineMath math="\zeta" /> のみで交わるとする。<InlineMath math="(z - \zeta)/(z - \eta)" /> は <InlineMath math="D" /> の閉包で <InlineMath math="\zeta" /> 以外では <InlineMath math="0" /> 以下の実数にならないので、主値の平方根を使って</p>
                <BlockMath math="\beta(z) = -\mathrm{Re}\,\sqrt{\frac{z - \zeta}{z - \eta}}" />
                <p>と定めると、<InlineMath math="\beta" /> は調和で負、<InlineMath math="\zeta" /> で <InlineMath math="0" /> に近づく。よって <InlineMath math="\zeta" /> は正則点である。</p>
            </ContentBox>
            <p className="leading-relaxed">滑らかな境界や多角形の境界の点は、この判定法で正則です。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (正則点での境界値)">
                <p><InlineMath math="\zeta" /> が正則点ならば、次が成り立つ。</p>
                <BlockMath math="\lim_{z \to \zeta} u_g(z) = g(\zeta)" />
                <p>とくにすべての境界点が正則なら、<InlineMath math="u_g" /> はディリクレ問題の解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="\zeta" /> の近くの境界点で <InlineMath math="|g - g(\zeta)| < \varepsilon" /> とする。それ以外の部分では、障壁の性質とコンパクト性から <InlineMath math="\beta \le -\delta < 0" /> としてよい。<InlineMath math="M = \max|g|" />、<InlineMath math="k = 2M/\delta" /> とおくと、<InlineMath math="g(\zeta) - \varepsilon + k\beta" /> は <InlineMath math="\mathcal{S}_g" /> に属するので <InlineMath math="u_g \ge g(\zeta) - \varepsilon + k\beta" /> である。また任意の <InlineMath math="v \in \mathcal{S}_g" /> に対し <InlineMath math="v + k\beta" /> の境界での上極限は <InlineMath math="g(\zeta) + \varepsilon" /> 以下だから、最大値原理より <InlineMath math="u_g \le g(\zeta) + \varepsilon - k\beta" /> である。<InlineMath math="z \to \zeta" /> で <InlineMath math="\beta \to 0" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">例を述べる前に、調和関数の孤立特異点についての事実を用意します。正則関数の除去可能特異点定理の、調和関数版です。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (有界な調和関数の孤立特異点)">
                <p><InlineMath math="u" /> が <InlineMath math="0 < |z| < R" /> で調和かつ有界ならば、<InlineMath math="u" /> は <InlineMath math="|z| < R" /> の調和関数に延長できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 < r < R" /> をとり、円周 <InlineMath math="|z| = r" /> 上の値 <InlineMath math="u" /> をもつポアソン積分を <InlineMath math="v" /> とする。<InlineMath math="w = u - v" /> は <InlineMath math="0 < |z| < r" /> で調和かつ有界で、<InlineMath math="|z| = r" /> で <InlineMath math="0" /> に近づく。<InlineMath math="\varepsilon > 0" /> に対し</p>
                <BlockMath math="h(z) = \varepsilon\,\log\frac{r}{|z|}" />
                <p>は調和で非負であり、<InlineMath math="z \to 0" /> で <InlineMath math="\infty" /> に発散する。よって十分小さい円周の上と <InlineMath math="|z| = r" /> への極限で <InlineMath math="w \le h" /> となり、最大値原理より円環全体で <InlineMath math="w \le h" /> である。<InlineMath math="\varepsilon \to 0" /> として <InlineMath math="w \le 0" /> を得る。<InlineMath math="-w" /> にも同じ議論をして <InlineMath math="w = 0" /> となり、<InlineMath math="v" /> が求める延長である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">境界点が孤立していると、境界値を指定できません。</p>

            <ContentBox type="example" title="Example 5.3-3 (解けないディリクレ問題)">
                <p><InlineMath math="D = \mathbb{D} \setminus \{0\}" /> で、円周上 <InlineMath math="0" />、原点で <InlineMath math="1" /> とする。解 <InlineMath math="u" /> は有界な調和関数で、孤立特異点は除去できる（Lemma 5.3-1）。除去した関数は <InlineMath math="\mathbb{D}" /> で調和かつ境界値 <InlineMath math="0" /> なので恒等的に <InlineMath math="0" /> となり、原点で <InlineMath math="1" /> に近づけない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">境界の形の条件がわかったので、解を使って領域に固有の量を作ります。1点に集中した源がつくるポテンシャルにあたるものです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーン関数</h2>
            <p className="leading-relaxed">ディリクレ問題の解を使って、領域に固有の関数を定義します。</p>

            <ContentBox type="definition" title="Definition 5.3-3 (グリーン関数)">
                <p>すべての境界点が正則な有界領域 <InlineMath math="D" /> と <InlineMath math="a \in D" /> に対し、<InlineMath math="h" /> を境界値 <InlineMath math="\log|\zeta - a|" /> の調和関数とする。</p>
                <BlockMath math="g(z, a) = h(z) - \log|z - a|" />
                <p>を <InlineMath math="a" /> に極をもつ<b>グリーン関数（Green function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (円板のグリーン関数)">
                <p><InlineMath math="\mathbb{D}" /> では</p>
                <BlockMath math="g(z, a) = \log\left|\frac{1 - \overline{a}z}{z - a}\right|" />
                <p>である。実際 <InlineMath math="|z| = 1" /> で値は <InlineMath math="0" /> で、<InlineMath math="g + \log|z - a| = \log|1 - \overline{a}z|" /> は調和である。</p>
            </ContentBox>
            <p className="leading-relaxed">単連結領域では、グリーン関数とリーマン写像が直接結びつきます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (グリーン関数とリーマン写像)">
                <p><InlineMath math="D" /> をすべての境界点が正則な有界単連結領域とする。<InlineMath math="h^*" /> を <InlineMath math="h" /> の共役調和関数とすると</p>
                <BlockMath math="f(z) = (z - a)\,e^{-(h(z) + ih^*(z))}" />
                <p>は <InlineMath math="D" /> から <InlineMath math="\mathbb{D}" /> への双正則写像で、</p>
                <BlockMath math="|f(z)| = e^{-g(z,a)}" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D" /> は単連結なので、正則関数 <InlineMath math="h_x - ih_y" /> は原始関数 <InlineMath math="F" /> をもつ（3-2 複素解析I の Corollary 4.4-1）。定数を調整すると <InlineMath math="\mathrm{Re}\,F = h" /> となり、<InlineMath math="h^* = \mathrm{Im}\,F" /> が共役調和関数である。よって <InlineMath math="f" /> は正則で <InlineMath math="|f| = e^{-g}" /> を満たす。境界で <InlineMath math="g \to 0" /> だから <InlineMath math="|f| \to 1" /> で、最大値原理より <InlineMath math="|f| < 1" /> である。</p>
                <p>次に <InlineMath math="w \in \mathbb{D}" /> に対し、<InlineMath math="f(z) = w" /> の解の個数（重複度を込める）を <InlineMath math="N(w)" /> とする。<InlineMath math="|f| \to 1" /> より、<InlineMath math="w" /> の近くの値をとる点は <InlineMath math="D" /> の1つのコンパクト集合に含まれるので、<InlineMath math="N(w)" /> は有限である。<InlineMath math="w" /> の各解を囲む小円板の中では、ルーシェの定理より、近くの値 <InlineMath math="w'" /> が同じ個数だけとられる。また <InlineMath math="w'" /> が <InlineMath math="w" /> に十分近ければ、小円板の外に解はない。もし解の列があれば、コンパクト性より <InlineMath math="w" /> の解に収束するからである。したがって <InlineMath math="N" /> は局所定数で、<InlineMath math="\mathbb{D}" /> の連結性より定数である。</p>
                <p><InlineMath math="f" /> の零点は <InlineMath math="a" /> だけで1位だから <InlineMath math="N(0) = 1" /> である。よって <InlineMath math="f" /> は <InlineMath math="D" /> から <InlineMath math="\mathbb{D}" /> への全単射で、双正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、境界が正則な場合のリーマンの写像定理を、ディリクレ問題の解から再び証明しています。第6章の一様化定理の証明も、同じ考え方をリーマン面の上で実行します。</p>

            <ContentBox type="remark" title="電磁気学での意味">
                <p>2次元の静電気学では、<InlineMath math="g(z,a)" /> は接地した導体の容器 <InlineMath math="D" /> の中の点 <InlineMath math="a" /> に置いた線電荷がつくる電位です。境界で電位が <InlineMath math="0" />、電荷の近くで対数的に発散します。グリーン関数に境界値を掛けて積分すれば、一般の境界値問題の解が得られます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ペロン解は常に調和である（Theorem 5.3-1）。</li>
                    <li>障壁をもつ正則な境界点では、指定した境界値をとる（Theorem 5.3-2）。</li>
                    <li>単連結領域では、グリーン関数からリーマン写像が得られる（Theorem 5.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
