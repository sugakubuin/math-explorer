import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function DefinitionOfSingularHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">単体ホモロジーは、空間が単体的複体として与えられていることを前提にしています。しかし、空間の三角形分割が存在するとは限らず、存在しても、複数の分割で同じ結果になるかは自明ではありません。そこで、分割を使わずに、空間の中の「単体のかたち」をすべて集めて、ホモロジー群を定義します。これが特異ホモロジーです。本節では、特異ホモロジーを定義し、連続写像に対する関手性と、基本的な性質を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特異単体と特異チェイン群</h2>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> の中の単体を、標準的な単体からの連続写像として定義します。写像は、単射である必要も、なめらかである必要もありません。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (標準単体と面写像)">
                <p>次の集合を、<b>標準 <InlineMath math="n" /> 単体（standard <InlineMath math="n" />-simplex）</b>という。</p>
                <BlockMath math="\Delta^n = \Bigl\{ (t_0, \ldots, t_n) \in \mathbb{R}^{n+1} : t_i \ge 0,\ \sum_{i=0}^n t_i = 1 \Bigr\}" />
                <p>頂点 <InlineMath math="e_0, \ldots, e_n" /> の順序を込めて <InlineMath math="\Delta^n = [e_0, \ldots, e_n]" /> と書く。<InlineMath math="i" /> 番目の頂点 <InlineMath math="e_i" /> の向かいの面への写像 <InlineMath math="\delta^i : \Delta^{n-1} \to \Delta^n" /> を、<InlineMath math="i" /> 番目の座標に <InlineMath math="0" /> を挿入する写像として定め、<b>面写像（face map）</b>という。</p>
                <BlockMath math="\delta^i(t_0, \ldots, t_{n-1}) = (t_0, \ldots, t_{i-1}, 0, t_i, \ldots, t_{n-1})" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (低次元の標準単体)">
                <p><InlineMath math="\Delta^0" /> は1点、<InlineMath math="\Delta^1" /> は線分で、<InlineMath math="t \mapsto (1-t, t)" /> により、閉区間 <InlineMath math="[0,1]" /> と同一視される。<InlineMath math="\delta^0 : \Delta^0 \to \Delta^1" /> は終点 <InlineMath math="e_1" /> へ、<InlineMath math="\delta^1" /> は始点 <InlineMath math="e_0" /> への写像である。<InlineMath math="\Delta^2" /> は三角形で、面写像 <InlineMath math="\delta^0, \delta^1, \delta^2" /> は、それぞれ辺 <InlineMath math="[e_1, e_2]" />、<InlineMath math="[e_0, e_2]" />、<InlineMath math="[e_0, e_1]" /> への写像である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>標準単体と面写像。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">空間 <InlineMath math="X" /> の特異単体を基底とする自由アーベル群を作り、面写像を使って、境界作用素を定めます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (特異単体・特異チェイン群)">
                <p>連続写像 <InlineMath math="\sigma : \Delta^n \to X" /> を、<b>特異 <InlineMath math="n" /> 単体（singular <InlineMath math="n" />-simplex）</b>という。<InlineMath math="X" /> の特異 <InlineMath math="n" /> 単体全体を基底とする自由アーベル群を、<b>特異 <InlineMath math="n" /> チェイン群</b>といい、<InlineMath math="C_n(X)" /> と書く。<InlineMath math="n \ge 1" /> について、境界作用素 <InlineMath math="\partial : C_n(X) \to C_{n-1}(X)" /> を、次で定める。</p>
                <BlockMath math="\partial \sigma = \sum_{i=0}^n (-1)^i\, \sigma \circ \delta^i" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (特異単体の例)">
                <p>特異0単体は、<InlineMath math="X" /> の点と同じである。特異1単体は、<InlineMath math="[0,1]" /> から <InlineMath math="X" /> への連続写像（道）で、境界は <InlineMath math="\partial \sigma = \sigma(1) - \sigma(0)" />（終点から始点を引く）である。特異2単体 <InlineMath math="\sigma" /> の境界は、<InlineMath math="\partial \sigma = \sigma|_{[e_1, e_2]} - \sigma|_{[e_0, e_2]} + \sigma|_{[e_0, e_1]}" /> で、三角形の3辺の道の和である。1点だけの空間でも、特異単体は各次元に1個ずつ存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">単体ホモロジーと同じく、境界の境界は0になります。証明の鍵は、面写像の合成の関係式です。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (特異チェイン複体)">
                <p><InlineMath math="\partial \circ \partial = 0" /> が成り立つ。したがって、<InlineMath math="(C_*(X), \partial)" /> はチェイン複体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>面写像は、<InlineMath math="i < j" /> のとき、次の関係を満たす。</p>
                <BlockMath math="\delta^j \circ \delta^i = \delta^i \circ \delta^{j-1}" />
                <p>これは、2つの座標に <InlineMath math="0" /> を挿入する操作の順序の入れ替えを表す。特異単体 <InlineMath math="\sigma" /> について、次の式が成り立つ。</p>
                <BlockMath math="\partial \partial \sigma = \sum_{j} \sum_{i} (-1)^{i+j}\, \sigma \circ \delta^j \circ \delta^i" />
                <p><InlineMath math="i < j" /> の項 <InlineMath math="(-1)^{i+j} \sigma \delta^i \delta^{j-1}" /> は、<InlineMath math="(i', j') = (j-1, i)" />（<InlineMath math="i' \ge j'" />）の項 <InlineMath math="(-1)^{i'+j'} \sigma \delta^{j'} \delta^{i'} = (-1)^{i+j-1} \sigma \delta^i \delta^{j-1}" /> と、符号が逆で打ち消し合う。したがって、全体は0である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">以上で、チェイン複体が得られたので、そのホモロジー群を定義します。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (特異ホモロジー群)">
                <p>特異チェイン複体 <InlineMath math="(C_*(X), \partial)" /> のホモロジー群を、<b>特異ホモロジー群（singular homology group）</b>といい、<InlineMath math="H_n(X)" /> と書く。</p>
                <BlockMath math="H_n(X) = \ker \partial_n / \mathrm{im}\, \partial_{n+1}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (1点のホモロジー群)">
                <p>1点 <InlineMath math="X = \{*\}" /> では、各 <InlineMath math="n" /> に特異単体 <InlineMath math="\sigma_n" /> がただ1つあり、<InlineMath math="\displaystyle \partial \sigma_n = \sum_{i=0}^n (-1)^i \sigma_{n-1}" /> である。この和は、<InlineMath math="n" /> が偶数（<InlineMath math="n \ge 2" />）のとき <InlineMath math="\sigma_{n-1}" />、奇数のとき 0 である。したがって、チェイン複体は、次の形になる。</p>
                <BlockMath math="\cdots \xrightarrow{0} \mathbb{Z} \xrightarrow{1} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \xrightarrow{1} \mathbb{Z} \xrightarrow{0} \mathbb{Z} \to 0" />
                <p>ホモロジー群は、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_n = 0" />（<InlineMath math="n \ge 1" />）である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">連続写像の誘導する準同型</h2>

            <p className="leading-relaxed">連続写像は、特異単体の合成によって、特異チェイン複体の間の鎖写像を定めます。これにより、特異ホモロジーは、空間と連続写像の関手になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (連続写像が導く準同型)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> に対し、<InlineMath math="f_\#(\sigma) = f \circ \sigma" /> で定まる準同型 <InlineMath math="f_\# : C_n(X) \to C_n(Y)" /> は、鎖写像で、ホモロジー群の準同型 <InlineMath math="f_* : H_n(X) \to H_n(Y)" /> を導く。<InlineMath math="(g \circ f)_* = g_* \circ f_*" />、<InlineMath math="(\mathrm{id}_X)_* = \mathrm{id}" /> が成り立つ。特に、同相写像は同型 <InlineMath math="f_*" /> を導く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial f_\# \sigma = \sum (-1)^i f \circ \sigma \circ \delta^i = f_\# \partial \sigma" /> より、<InlineMath math="f_\#" /> は鎖写像である。Proposition 2.3-1 と同様に、ホモロジー群の準同型が導かれる。<InlineMath math="(g f)_\# = g_\# f_\#" /> と <InlineMath math="(\mathrm{id})_\# = \mathrm{id}" /> は、合成の定義から従う。同相写像 <InlineMath math="f" /> では、<InlineMath math="(f^{-1})_* f_* = \mathrm{id}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特異ホモロジーの最初の性質として、空間が連結成分ごとに分解されることと、0次ホモロジー群が連結成分を数えることを示します。特異単体の像は、連結だからです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-3 (弧状連結成分とホモロジー)">
                <p><InlineMath math="X" /> の弧状連結成分を <InlineMath math="X_\alpha" /> とすると、次が成り立つ。</p>
                <BlockMath math="H_n(X) \cong \bigoplus_\alpha H_n(X_\alpha)" />
                <p>特に、<InlineMath math="H_0(X)" /> は、弧状連結成分全体を基底とする自由アーベル群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異単体 <InlineMath math="\sigma : \Delta^n \to X" /> の像は、<InlineMath math="\Delta^n" /> が弧状連結なので、弧状連結で、ある <InlineMath math="X_\alpha" /> に含まれる。したがって、<InlineMath math="\displaystyle C_n(X) = \bigoplus_\alpha C_n(X_\alpha)" /> で、境界作用素もこの分解と整合する。ホモロジー群は、直和を保つので、第1の主張を得る。</p>
                <p><InlineMath math="H_0" /> について、<InlineMath math="X" /> が弧状連結のとき、<InlineMath math="C_0(X)" /> の元の係数和 <InlineMath math="\varepsilon : C_0(X) \to \mathbb{Z}" /> は、<InlineMath math="H_0(X) \to \mathbb{Z}" /> を導く。<InlineMath math="\varepsilon(x) = 0" /> ならば、基点 <InlineMath math="x_0" /> を選んで、<InlineMath math="x = \sum n_p (p - x_0)" /> と書け、<InlineMath math="p" /> から <InlineMath math="x_0" /> への道 <InlineMath math="\gamma" /> について、<InlineMath math="x_0 - p = \partial \gamma" /> である。よって <InlineMath math="x \in B_0" /> で、<InlineMath math="H_0(X) \cong \mathbb{Z}" /> である。一般の場合は、直和分解から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第5章の基本群との関係で使うために、特異1単体（道）と、境界の関係を整理しておきます。道を <InlineMath math="[0,1] \cong \Delta^1" /> と同一視して、1チェインと見ます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-4 (道とチェインの関係)">
                <p>道 <InlineMath math="f, g : [0,1] \to X" /> を、特異1単体とみなす。<InlineMath math="f \cdot g" /> は道の結合（<InlineMath math="f(1) = g(0)" /> のとき）、<InlineMath math="\bar{f}" /> は逆道とする。次が成り立つ。</p>
                <p>(1) 定値の道 <InlineMath math="c" /> は、境界 <InlineMath math="c = \partial \tau" />（<InlineMath math="\tau" /> は定値の特異2単体）である。</p>
                <p>(2) <InlineMath math="f" /> と <InlineMath math="g" /> が、端点を止めたホモトピー（道ホモトピー）で結べるならば、<InlineMath math="f - g" /> は境界である。</p>
                <p>(3) <InlineMath math="f \cdot g - f - g" /> は境界である。</p>
                <p>(4) <InlineMath math="\bar{f} + f" /> は境界である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 定値の特異2単体 <InlineMath math="\tau" /> について、<InlineMath math="\partial \tau = c - c + c = c" /> である。</p>
                <p>(2) 道ホモトピーを <InlineMath math="F : [0,1]^2 \to X" />（<InlineMath math="F(s, 0) = f(s)" />、<InlineMath math="F(s, 1) = g(s)" />、<InlineMath math="F(0, u) = x_0" />、<InlineMath math="F(1, u) = x_1" />）とする。正方形を、対角線で2つの三角形に分け、<InlineMath math="\sigma_1 = F|_{[(0,0), (1,0), (1,1)]}" />、<InlineMath math="\sigma_2 = F|_{[(0,0), (0,1), (1,1)]}" /> とおく。<InlineMath math="d = F|_{[(0,0), (1,1)]}" /> として、次を得る。</p>
                <BlockMath math="\begin{aligned} \partial \sigma_1 &= c_{x_1} - d + f \\ \partial \sigma_2 &= g - d + c_{x_0} \end{aligned}" />
                <p>よって <InlineMath math="f - g = \partial(\sigma_1 - \sigma_2) - c_{x_1} + c_{x_0}" /> で、(1) より、右辺は境界である。</p>
                <p>(3) アフィン写像 <InlineMath math="\pi : \Delta^2 \to [0,1]" />、<InlineMath math="\pi(t_0, t_1, t_2) = t_1/2 + t_2" /> を使って、<InlineMath math="\sigma = (f \cdot g) \circ \pi" /> とおくと、辺 <InlineMath math="[e_0, e_1]" /> 上で <InlineMath math="f" />、辺 <InlineMath math="[e_1, e_2]" /> 上で <InlineMath math="g" />、辺 <InlineMath math="[e_0, e_2]" /> 上で <InlineMath math="f \cdot g" /> になる。したがって、<InlineMath math="\partial \sigma = g - f \cdot g + f" /> である。</p>
                <p>(4) <InlineMath math="f \cdot \bar{f}" /> は定値の道と道ホモトピックなので、(2), (1) より、<InlineMath math="f \cdot \bar{f}" /> は境界で、(3) より <InlineMath math="f + \bar{f}" /> は境界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被約ホモロジーと単体ホモロジーとの比較</h2>

            <p className="leading-relaxed">単体ホモロジーと同様に、空でない空間に対し、被約ホモロジーを定義します。</p>

            <ContentBox type="definition" title="Definition 3.1-4 (被約特異ホモロジー)">
                <p>空でない空間 <InlineMath math="X" /> に対し、<InlineMath math="\varepsilon : C_0(X) \to \mathbb{Z}" /> を、各点を <InlineMath math="1" /> に写す準同型とする。<InlineMath math="\varepsilon \partial_1 = 0" /> なので、<InlineMath math="C_{-1} = \mathbb{Z}" />、<InlineMath math="\partial_0 = \varepsilon" /> とした複体のホモロジー群を、<b>被約ホモロジー群</b>といい、<InlineMath math="\tilde{H}_n(X)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-4 (被約ホモロジー群の例)">
                <p><InlineMath math="n \ge 1" /> では <InlineMath math="\tilde{H}_n(X) = H_n(X)" /> で、<InlineMath math="H_0(X) \cong \tilde{H}_0(X) \oplus \mathbb{Z}" /> である。1点では、すべての <InlineMath math="n" /> で <InlineMath math="\tilde{H}_n = 0" /> である。<InlineMath math="X" /> が弧状連結ならば、<InlineMath math="\tilde{H}_0(X) = 0" /> である（Proposition 3.1-3）。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、単体ホモロジーと特異ホモロジーの関係を調べます。単体的複体の頂点に全順序を1つ固定すると、各単体を、頂点が増える順に並べた向き付き単体 <InlineMath math="[v_0, \ldots, v_n]" /> がとれます。</p>

            <ContentBox type="proposition" title="Proposition 3.1-5 (単体チェインから特異チェインへ)">
                <p>単体的複体 <InlineMath math="K" /> の頂点に全順序を与え、<InlineMath math="\varphi[v_0, \ldots, v_n]" /> を、アフィン写像 <InlineMath math="\Delta^n \to |K|" />（<InlineMath math="e_i \mapsto v_i" />、<InlineMath math="v_0 < \cdots < v_n" />）とすると、<InlineMath math="\varphi : C_n(K) \to C_n(|K|)" /> は鎖写像で、準同型 <InlineMath math="\varphi_* : H_n(K) \to H_n(|K|)" /> を導く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>アフィン単体 <InlineMath math="\hat{\sigma} = \varphi[v_0, \ldots, v_n]" /> に面写像を合成すると、<InlineMath math="\hat{\sigma} \circ \delta^i" /> は、頂点 <InlineMath math="v_i" /> を除いた、増える順の頂点の列のアフィン単体である。したがって、次が成り立つ。</p>
                <BlockMath math="\partial \hat{\sigma} = \sum_i (-1)^i\, \varphi[v_0, \ldots, \hat{v}_i, \ldots, v_n] = \varphi(\partial [v_0, \ldots, v_n])" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特異ホモロジーの位置づけについて、補足します。</p>

            <ContentBox type="remark" title="特異ホモロジーの利点と代償">
                <p>特異チェイン群は、一般に無限生成で、極めて巨大なアーベル群になります。1点の空間でも、各次元に基底があり、実際の計算には使えません。しかし、定義が空間の三角形分割によらず、連続写像に対して関手的であることが、大きな利点です。そのため、ホモトピー不変性（§3.2）のような一般的な性質を証明できます。計算は、完全系列（§3.3、§3.4）、切除定理（§3.5）、マイヤー＝ビートリス完全系列（§4.1）などの道具で、有限な情報に帰着させます。Proposition 3.1-5 の鎖写像 <InlineMath math="\varphi" /> が、ホモロジー群の同型を導くこと（§4.2）で、単体ホモロジーの計算が、特異ホモロジーの計算になります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>特異単体は、標準単体から空間への連続写像で、境界作用素は、面写像の交代和である（Definition 3.1-2）。</li>
                    <li><InlineMath math="\partial \partial = 0" /> は、面写像の関係式 <InlineMath math="\delta^j \delta^i = \delta^i \delta^{j-1}" /> から従う（Proposition 3.1-1）。</li>
                    <li>連続写像は、ホモロジー群の準同型を導き、関手性をもつ（Proposition 3.1-2）。</li>
                    <li><InlineMath math="H_0" /> は、弧状連結成分の個数を数える（Proposition 3.1-3）。</li>
                    <li>道の結合や逆道は、1チェインとして、和や符号反転に対応する（Proposition 3.1-4）。</li>
                    <li>単体チェインは、アフィン単体として、特異チェインに写される（Proposition 3.1-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
