import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FrechetSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">セミノルムが可算個ならば、位相は距離で表せます。さらに完備であれば、ベールの範疇定理（はんちゅうていり）が使えるので、バナッハ空間の基本定理の多くが成り立ちます。このような空間がフレシェ空間です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離化</h2>
            <p className="leading-relaxed">セミノルムの列 <InlineMath math="(p_k)" /> から、1つの距離を作ります。1.2 節の <InlineMath math="d/(1+d)" /> の方法を使います。</p>

            <ContentBox type="theorem" title="Theorem 11.2-1 (可算なセミノルム族の距離化)">
                <p>分離的な可算族 <InlineMath math="(p_k)" /> が定める位相は、次の平行移動不変な距離の位相に一致する。</p>
                <BlockMath math="d(x,y) = \sum_{k=1}^\infty 2^{-k}\frac{p_k(x-y)}{1 + p_k(x-y)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t/(1+t)" /> は単調で劣加法的なので <InlineMath math="d" /> は三角不等式を満たし、分離性から <InlineMath math="d(x,y) = 0" /> は <InlineMath math="x = y" /> を意味する。<InlineMath math="\varepsilon > 0" /> に対し <InlineMath math="2^{-N} < \varepsilon/2" /> となる <InlineMath math="N" /> をとると、<InlineMath math="p_k(x) < \varepsilon/2" />（<InlineMath math="k \le N" />）ならば <InlineMath math="d(x,0) < \varepsilon" /> である。逆に <InlineMath math="k" /> と <InlineMath math="\delta < 1" /> に対し、<InlineMath math="d(x,0) < 2^{-k}\delta/(1+\delta)" /> ならば <InlineMath math="p_k(x) < \delta" /> である。よって <InlineMath math="0" /> の近傍の基が一致し、平行移動により各点でも一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この距離で完備な空間に名前をつけます。</p>

            <ContentBox type="definition" title="Definition 11.2-1 (フレシェ空間)">
                <p>可算個のセミノルムで位相が定まる局所凸空間で、距離 <InlineMath math="d" /> に関して完備なものを<b>フレシェ空間（Fréchet space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-1 (連続関数の空間)">
                <p><InlineMath math="C(\mathbb{R})" /> に <InlineMath math="\displaystyle p_k(f) = \max_{[-k,k]}|f|" /> を与える。収束は広義一様収束である。コーシー列は各区間で一様収束し、極限は連続なので完備である。</p>
            </ContentBox>
            <p className="leading-relaxed">完備性は、各セミノルムごとのコーシー条件で確かめられます。<InlineMath math="(x_n)" /> が <InlineMath math="d" /> のコーシー列であることは、各 <InlineMath math="k" /> で <InlineMath math="p_k(x_n - x_m) \to 0" /> となることと同値だからです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">滑らかな関数と急減少関数</h2>
            <p className="leading-relaxed">解析学で最も重要な2つの例を調べます。</p>

            <ContentBox type="theorem" title="Theorem 11.2-2 (滑らかな関数の空間)">
                <p><InlineMath math="C^\infty[0,1]" /> にセミノルム <InlineMath math="\displaystyle p_k(f) = \max_{j\le k}\sup|f^{(j)}|" />（<InlineMath math="k = 0,1,2,\ldots" />）を与えるとフレシェ空間になる。この空間はノルム化できない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(f_n)" /> をコーシー列とする。各 <InlineMath math="j" /> で <InlineMath math="f_n^{(j)}" /> は一様収束し、その極限を <InlineMath math="g_j" /> とする。一様収束と微分の順序交換により <InlineMath math="g_j' = g_{j+1}" /> なので、<InlineMath math="g_0 \in C^\infty" /> で <InlineMath math="f_n \to g_0" /> となる。</p>
                <p>ノルム化できないことを示す。有界な近傍があるとすると、ある <InlineMath math="k" /> と <InlineMath math="\varepsilon" /> について <InlineMath math="\{p_k < \varepsilon\}" /> が有界になる。<InlineMath math="f_m(t) = (\varepsilon/2)m^{-k}\sin(mt)" /> は <InlineMath math="m \ge 1" /> で <InlineMath math="p_k(f_m) \le \varepsilon/2" /> だが、<InlineMath math="p_{k+2}(f_m)" /> は <InlineMath math="m^2" /> のように増大して有界でない。Theorem 11.1-3 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">微分作用素 <InlineMath math="f \mapsto f'" /> は、<InlineMath math="p_k(f') \le p_{k+1}(f)" /> を満たすので、この空間では連続です。バナッハ空間では非有界だった作用素が、連続になります。</p>

            <ContentBox type="example" title="Example 11.2-2 (急減少関数の空間)">
                <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="C^\infty" /> 関数で、すべての <InlineMath math="m, k" /> について</p>
                <BlockMath math="p_{m,k}(f) = \sup_x |x^m f^{(k)}(x)|" />
                <p>が有限なもの全体を<b>急減少関数の空間（Schwartz space）</b> <InlineMath math="\mathcal{S}(\mathbb{R})" /> という。<InlineMath math="e^{-x^2}" /> は属し、<InlineMath math="1/(1+x^2)" /> は属さない。<InlineMath math="\mathcal{S}" /> はフレシェ空間である。</p>
            </ContentBox>
            <p className="leading-relaxed">急減少関数の空間では、微分と多項式の掛け算がともに連続です。完備性は、各 <InlineMath math="x^mf_n^{(k)}" /> の一様収束から Theorem 11.2-2 と同様に示せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレシェ空間の基本定理</h2>
            <p className="leading-relaxed">距離が完備なので、ベールの範疇定理（2-5 位相空間論 の Theorem 10.6-1）が使えます。</p>

            <ContentBox type="theorem" title="Theorem 11.2-3 (一様有界性原理)">
                <p><InlineMath math="X" /> をフレシェ空間、<InlineMath math="Y" /> をノルム空間、<InlineMath math="(T_\alpha)" /> を <InlineMath math="X" /> から <InlineMath math="Y" /> への連続線形写像の族とする。各 <InlineMath math="x" /> で <InlineMath math="\displaystyle \sup_\alpha\|T_\alpha x\| < \infty" /> ならば、<InlineMath math="C" /> と <InlineMath math="k_1, \ldots, k_n" /> があって、すべての <InlineMath math="\alpha" /> と <InlineMath math="x" /> で次が成り立つ。</p>
                <BlockMath math="\|T_\alpha x\| \le C\max_i p_{k_i}(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle F_N = \{x \mid \sup_\alpha\|T_\alpha x\| \le N\}" /> は閉集合で、合併は <InlineMath math="X" /> である。ベールの定理より、ある <InlineMath math="F_N" /> は内点をもつ。すなわち <InlineMath math="x_0" /> と <InlineMath math="\varepsilon" />、<InlineMath math="k_i" /> があって、<InlineMath math="\max p_{k_i}(x - x_0) < \varepsilon" /> ならば <InlineMath math="x \in F_N" /> である。<InlineMath math="\max p_{k_i}(z) < \varepsilon" /> のとき <InlineMath math="\|T_\alpha z\| \le \|T_\alpha(x_0+z)\| + \|T_\alpha x_0\| \le 2N" /> となる。斉次性により <InlineMath math="C = 4N/\varepsilon" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一様有界性原理は、汎関数の列を扱うときの基本になります。まず1つの汎関数の例を見ます。</p>

            <ContentBox type="example" title="Example 11.2-3 (超関数の位数)">
                <p><InlineMath math="C^\infty[0,1]" /> 上の連続な線形汎関数 <InlineMath math="u" /> は、Theorem 11.1-1 より <InlineMath math="|u(f)| \le Cp_k(f)" /> を満たす。最小の <InlineMath math="k" /> を <InlineMath math="u" /> の<b>位数</b>という。<InlineMath math="u(f) = f'(1/2)" /> の位数は <InlineMath math="1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">距離をもたない局所凸空間との違いも確認しておきます。</p>

            <ContentBox type="example" title="Example 11.2-4 (距離化できない空間)">
                <p>非可算集合 <InlineMath math="S" /> 上の関数全体の各点収束位相は、距離化できない。<InlineMath math="0" /> の可算個の近傍が基になるとすると、それらが制限する点は可算個で、残りの点 <InlineMath math="s" /> の近傍 <InlineMath math="\{|f(s)| < 1\}" /> を含むものがないからである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="核型空間">
                <p><InlineMath math="C^\infty[0,1]" /> や <InlineMath math="\mathcal{S}" /> では、有界な閉集合がコンパクトになります。無限次元のノルム空間では起こらない性質です。これらは<b>核型空間（nuclear space）</b>と呼ばれる族に属し、グロタンディークがテンソル積の理論の中で導入しました。また、開写像定理と閉グラフ定理もフレシェ空間で成り立ちます。<InlineMath math="\mathcal{S}" /> の上ではフーリエ変換（フーリエ解析）が連続な全単射になり、超関数の理論の土台になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§11.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>可算なセミノルム族の位相は、平行移動不変な距離で表せる（Theorem 11.2-1）。</li>
                    <li>完備なものがフレシェ空間で、<InlineMath math="C^\infty[0,1]" /> や <InlineMath math="\mathcal{S}" /> が例である（Definition 11.2-1、Theorem 11.2-2）。</li>
                    <li>ベールの定理により、一様有界性原理が成り立つ（Theorem 11.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
